import { fireEvent, render, screen, waitFor } from "@testing-library/react";
import { MemoryRouter, Route, Routes } from "react-router-dom";

import Form from "../components/Form";
import Page01 from "../Pgae01";
import { data } from "../data";
import { orderTotals } from "../productUtils";

const l4 = data.find((item) => item.id === "l-4");
const other = data.find((item) => item.id === "l-5");

const okResponse = () => ({
  ok: true,
  status: 200,
  text: async () => JSON.stringify({ success: true }),
});

const renderForm = () =>
  render(
    <MemoryRouter initialEntries={["/product/l-4"]}>
      <Routes>
        <Route path="/product/l-4" element={<Form id="l-4" />} />
        <Route path="/thank-you" element={<div>THANK_YOU_PAGE</div>} />
      </Routes>
    </MemoryRouter>,
  );

const fillValidForm = async () => {
  fireEvent.change(screen.getByLabelText("الاسم الأول"), {
    target: { value: "أحمد" },
  });
  fireEvent.change(screen.getByLabelText("رقم الهاتف"), {
    target: { value: "0555123456" },
  });
  const wilaya = screen.getByLabelText("الولاية");
  await waitFor(() =>
    expect(wilaya.querySelectorAll("option").length).toBeGreaterThan(1),
  );
  fireEvent.change(wilaya, { target: { value: "Chlef" } });
  const commune = screen.getByLabelText("البلدية");
  await waitFor(() =>
    expect(commune.querySelectorAll("option").length).toBeGreaterThan(1),
  );
  fireEvent.change(commune, { target: { value: "Chlef" } });
};

beforeEach(() => {
  localStorage.clear();
  sessionStorage.clear();
  global.fetch = jest.fn().mockResolvedValue(okResponse());
  jest.spyOn(console, "error").mockImplementation(() => {});
});

afterEach(() => {
  jest.restoreAllMocks();
});

describe("l-4 offer math (displayed == sent to sheet)", () => {
  it("prices l-4 at 1900 + 500 = 2400 for 1 and 3200 free delivery for 2", () => {
    expect(l4.price).toBe("1900");
    expect(l4.delevery).toBe("500");
    expect(l4.twoPrice).toBe("3200");
    expect(l4.badge).toBe("");
    expect(orderTotals(l4, 1)).toEqual({
      quantity: 1,
      productsPrice: 1900,
      deliveryPrice: 500,
      total: 2400,
    });
    expect(orderTotals(l4, 2)).toEqual({
      quantity: 2,
      productsPrice: 3200,
      deliveryPrice: 0,
      total: 3200,
    });
  });

  it("leaves other products on the old math", () => {
    expect(other.twoPrice).toBeUndefined();
    expect(orderTotals(other, 1).total).toBe(2500);
    expect(orderTotals(other, 2).total).toBe(3800);
    const tiktok = data.find((item) => item.id === "l-4tiktok");
    expect(orderTotals(tiktok, 1).total).toBe(2100);
    expect(orderTotals(tiktok, 2).total).toBe(3200);
  });

  it("form defaults to the 2-piece offer and sends prix 3200", async () => {
    renderForm();
    expect(screen.getAllByText("3200 دج").length).toBeGreaterThan(0);
    await fillValidForm();
    fireEvent.submit(document.querySelector("form"));
    await waitFor(() =>
      expect(screen.getByText("THANK_YOU_PAGE")).toBeTruthy(),
    );
    const body = global.fetch.mock.calls[0][1].body;
    expect(body.get("quantity")).toBe("2");
    expect(body.get("prix")).toBe("3200");
  });

  it("dropping to 1 piece shows and sends 2400", async () => {
    renderForm();
    fireEvent.click(screen.getByText("−"));
    expect(screen.getAllByText("2400 دج").length).toBeGreaterThan(0);
    await fillValidForm();
    fireEvent.submit(document.querySelector("form"));
    await waitFor(() =>
      expect(screen.getByText("THANK_YOU_PAGE")).toBeTruthy(),
    );
    const body = global.fetch.mock.calls[0][1].body;
    expect(body.get("quantity")).toBe("1");
    expect(body.get("prix")).toBe("2400");
  });

  it("page leads with Ramadan + 2-piece offer, honest press comparison", () => {
    const { container } = render(
      <MemoryRouter initialEntries={["/product/l-4"]}>
        <Routes>
          <Route path="/product/:id" element={<Page01 />} />
        </Routes>
      </MemoryRouter>,
    );
    const text = container.textContent;
    expect(text).toContain("رمضان");
    expect(text).toContain("3200");
    expect(text).toContain("2400");
    expect(text).toContain("69 ولاية");
    expect(text).toContain("أكل قطط");
    expect(text).toContain("الغراف فقط، دون ملعقة");
    expect(text).toContain("الدفع عند الاستلام");
    expect(text).not.toContain("الأكثر طلب");
    expect(text).not.toContain("الاستبدال");
    expect(text).not.toContain("1600");
    expect(text).not.toContain("2100");
  });
});
