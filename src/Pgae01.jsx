import { Box, Button, Chip, Typography } from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";
import { useParams } from "react-router-dom";
import Form from "./components/Form";
import { data } from "./data";
import { useEffect, useState } from "react";

const MEATBALL_IDS = ["l-4", "l-4tiktok"];

const BENEFITS = [
  "كويرات دائرية متناسقة وبحجم واحد، بلا تعب وبلا وقت ضائع",
  "يداك نظيفتان: تشكّلين اللحم بالغراف دون لمسه",
  "مثالية للكفتة والشوربة ووصفات رمضان والعائلة",
];

export default function Page01() {
  const { id } = useParams();
  const product = data.find((item) => item.id === (id || "l-1")) || data[0];
  const isMeatball = MEATBALL_IDS.includes(product.id);
  const [showBtn, setShowBtn] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      const nextShowBtn = window.scrollY > 500;
      setShowBtn((prev) => (prev === nextShowBtn ? prev : nextShowBtn));
    };
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const goToForm = () =>
    document
      .getElementById("order-form")
      ?.scrollIntoView({ behavior: "smooth", block: "center" });

  const totalOne = Number(product.price) + Number(product.delevery || 0);

  return (
    <Box className="store" dir="rtl">
      <Box className="topbar">
        الدفع عند الاستلام متوفر • توصيل سريع إلى 46 ولاية
      </Box>

      <Box className="hero">
        <Box className="visual">
          {!isMeatball && product.badge ? (
            <Chip label={product.badge} className="badge" />
          ) : null}
          <img
            src={product.themImg}
            alt={product.name}
            width="1000"
            height="1000"
            loading="eager"
            fetchPriority="high"
            decoding="async"
            style={{ display: "block", width: "100%", height: "auto" }}
          />
          {isMeatball ? (
            <Box className="single-piece-note">
              قطعة واحدة: الغراف فقط دون ملعقة
            </Box>
          ) : null}
        </Box>

        <Box className="details">
          <Typography component="h1">{product.name}</Typography>
          {product.slug ? (
            <Typography
              component="h2"
              sx={{
                fontSize: { xs: "1.3rem", md: "2.2rem" },
                fontWeight: 800,
                display: "inline-block",
              }}
            >
              {product.slug}
            </Typography>
          ) : null}

          <Box className="price">
            <span className="old">{product.hashprice} دج</span>
            <strong>
              {product.price} <small>دج</small>
            </strong>
          </Box>

          {isMeatball ? (
            <>
              <Box className="total-at-door">
                المجموع عند الاستلام لقطعة واحدة: {product.price} +{" "}
                {product.delevery} توصيل = <strong>{totalOne} دج</strong>{" "}
                تدفعينها فقط عندما يصلك الطلب
                <br />
                قطعتان = التوصيل مجاني
              </Box>
              <Box component="ul" className="benefits">
                {BENEFITS.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
              </Box>
              <Box className="cod-line">
                الدفع عند الاستلام • الاستبدال في حال وجود عيب في المنتج
              </Box>
              <Button onClick={goToForm} className="primary hero-cta">
                اطلبي الآن • {product.price} دج
              </Button>
            </>
          ) : null}
        </Box>
      </Box>

      <Box className="content">
        <Box className="order-column" id="order-form">
          <Form id={product.id} />
        </Box>

        {isMeatball ? (
          <Box className="description meatball-sections">
            <section>
              <h2>لماذا ستحبينها؟</h2>
              <ul>
                {BENEFITS.map((b) => (
                  <li key={b}>✓ {b}</li>
                ))}
                <li>✓ نتيجة مرتبة في الصحن كما في المطاعم، في دقائق</li>
              </ul>
            </section>
            <section>
              <h2>ماذا ستحصلين عليه؟</h2>
              <ul>
                <li>✓ قطعة واحدة: غراف تشكيل كويرات اللحم</li>
                <li>✓ تغليف آمن يحمي المنتج أثناء التوصيل</li>
                <li>✓ الدفع عند الاستلام، ادفعي فقط عندما يصلك الطلب</li>
                <li>✓ الاستبدال في حال وجود عيب في المنتج</li>
              </ul>
            </section>
            <section>
              <h2>طريقة الاستعمال</h2>
              <ol>
                <li>اغرفي اللحم المفروم بالغراف واضغطيه جيدًا</li>
                <li>مرّري الغراف على حافة الوعاء لتسوية السطح</li>
                <li>أفرغي الكويرة مباشرة في الصحن أو القدر، وكرّري</li>
              </ol>
            </section>
            <Button onClick={goToForm} className="primary hero-cta">
              اطلبي الآن • الدفع عند الاستلام
            </Button>
          </Box>
        ) : (
          <Box className="description">
            <img
              src={product.descImag1}
              alt="تفاصيل المنتج"
              width="1080"
              height="9720"
              loading="lazy"
              fetchPriority="low"
              decoding="async"
              style={{ display: "block", width: "100%", height: "auto" }}
            />
          </Box>
        )}
      </Box>

      <Button
        onClick={goToForm}
        className={`mobile-cta ${showBtn ? "visible" : ""}`}
        startIcon={<ShoppingCart />}
      >
        اطلب الآن • {product.price} دج • الدفع عند الاستلام
      </Button>
    </Box>
  );
}
