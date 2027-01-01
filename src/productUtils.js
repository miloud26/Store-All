// Small helpers shared by the store pages. Purely derived from data.js — no
// product data is duplicated and nothing assumes a category that is not there.

export const UNCATEGORISED = "منتجات أخرى";

export const categoryOf = (product) => product.category || UNCATEGORISED;

export const getCategories = (products) => {
  const counts = new Map();

  products.forEach((product) => {
    const name = categoryOf(product);

    counts.set(name, (counts.get(name) || 0) + 1);
  });

  return [...counts.entries()].map(([name, count]) => ({ name, count }));
};

// Order math shared by the product page and the order form, so the total
// shown to the customer is always the total sent to the sheet ("prix").
// Default offer (every product): price x quantity, delivery free from
// 2 pieces. A product may declare `twoPrice` (l-4 only: 2 pieces for
// 3200 DZD, delivery free) — then each pair is billed at twoPrice and a
// leftover single piece at the unit price, delivery still free from 2.
export const orderTotals = (product, quantity) => {
  const qty = Math.max(1, Number(quantity) || 1);
  const unitPrice = Number(product?.price) || 0;
  const baseDelivery = Number(product?.delevery) || 0;
  const twoPrice = Number(product?.twoPrice) || 0;

  const productsPrice =
    twoPrice > 0
      ? Math.floor(qty / 2) * twoPrice + (qty % 2) * unitPrice
      : unitPrice * qty;
  const deliveryPrice = qty >= 2 ? 0 : baseDelivery;

  return {
    quantity: qty,
    productsPrice,
    deliveryPrice,
    total: productsPrice + deliveryPrice,
  };
};
