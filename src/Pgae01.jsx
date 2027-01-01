import { Box, Button, Chip, Typography } from "@mui/material";
import { ShoppingCart } from "@mui/icons-material";
import { useParams } from "react-router-dom";
import Form from "./components/Form";
import { data } from "./data";
import { orderTotals } from "./productUtils";
import { useEffect, useState } from "react";

const MEATBALL_IDS = ["l-4", "l-4tiktok"];

const ANGLES = [
  {
    title: "حجم واحد، شكل واحد",
    text: "كل كويرة تخرج مدوّرة ومتقاربة في الحجم، فينضج اللحم بالتساوي ويبان الصحن مرتبًا كما تحبينه.",
    crop: "kw-crop-result",
  },
  {
    title: "يداك تبقيان نظيفتين",
    text: "تشكّلين اللحم المفروم بالغراف مباشرة، بلا عجن باليد وبلا التصاق وبلا غسل متكرر بين كل كويرة وأخرى.",
    crop: "kw-crop-hand",
  },
  {
    title: "سرعة في التحضير",
    text: "اغرفي، سوّي، أفرغي… وكرّري. كمية كاملة للكفتة أو الشوربة في وقت أقصر وبمجهود أقل.",
    crop: "kw-crop-bowl",
  },
];

const ANGLES_L4 = [
  {
    title: "تحضيرات رمضان بلا تعب",
    text: "الشوربة والكفتة يتكرران كل يوم في رمضان. حضّري كمية كاملة من الكويرات مرة واحدة، ووفّري وقتك لباقي الطاولة.",
    crop: "kw-crop-bowl",
  },
  {
    title: "كويرة كبيرة وواضحة",
    text: "كل كويرة تخرج بحجم الغراف، مدوّرة ومتقاربة، تنضج بالتساوي وتبان في الصحن كما تحبينها.",
    crop: "kw-crop-result",
  },
  {
    title: "يداك تبقيان نظيفتين",
    text: "تشكّلين اللحم المفروم بالغراف مباشرة، بلا عجن باليد وبلا التصاق وبلا غسل متكرر بين كل كويرة وأخرى.",
    crop: "kw-crop-hand",
  },
];

const FAQ = [
  {
    q: "ماذا سيصلني بالضبط؟",
    a: "قطعة واحدة: غراف تشكيل كويرات اللحم فقط، دون ملعقة. هذا مكتوب بوضوح حتى لا يصلك شيء مختلف عما طلبتِه.",
  },
  {
    q: "كيف أدفع؟",
    a: "الدفع عند الاستلام. تملئين النموذج، ونتصل بك للتأكيد، وتدفعين المجموع الظاهر في الصفحة فقط عندما يصلك الطلب.",
  },
  {
    q: "كم المجموع الذي سأدفعه؟",
    a: null, // filled with live prices below
  },
  {
    q: "إلى أين يصل التوصيل؟",
    a: "التوصيل متوفر إلى 69 ولاية، واختاري ولايتك وبلديتك في النموذج. إن لم تجدي ولايتك في القائمة فهي غير مخدومة حاليًا.",
  },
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

  const price = Number(product.price);
  const delivery = Number(product.delevery || 0);
  const isL4 = product.id === "l-4";
  // Same math as the form and the sheet: l-4 = 2400 for 1 piece,
  // 3200 with free delivery for 2 pieces.
  const totalOne = orderTotals(product, 1).total;
  const totalTwo = orderTotals(product, 2).total;
  const separateTwo = price * 2 + delivery;
  const saveTwo = separateTwo - totalTwo;
  const secondAdds = totalTwo - totalOne;

  if (!isMeatball) {
    return (
      <Box className="store" dir="rtl">
        <Box className="topbar">
          الدفع عند الاستلام متوفر • توصيل سريع إلى 46 ولاية
        </Box>
        <Box className="hero">
          <Box className="visual">
            {product.badge ? (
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
          </Box>
        </Box>
        <Box className="content">
          <Box className="order-column" id="order-form">
            <Form id={product.id} />
          </Box>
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

  const cropStyle = {
    backgroundImage: `url(${product.descImag1})`,
  };

  return (
    <Box className="store kw" dir="rtl">
      <Box className="topbar kw-topbar">
        {isL4
          ? `قطعتان ${totalTwo} دج والتوصيل مجاني • الدفع عند الاستلام • توصيل إلى 69 ولاية`
          : "الدفع عند الاستلام • توصيل إلى 69 ولاية • قطعتان = توصيل مجاني"}
      </Box>

      {/* HERO: result first, price in full, one action */}
      <header className="kw-hero">
        <p className="kw-eyebrow">
          {isL4 ? "قبل رمضان… حضّري مطبخك" : "أداة كويرات اللحم"}
        </p>
        <h1>
          {isL4
            ? "كويرات لحم كبيرة ومتساوية لطاولة رمضان…"
            : "كويرات لحم متساوية ومدوّرة…"}
          <span>بلا ما توسّخي يديك</span>
        </h1>
        <p className="kw-sub">
          {isL4
            ? "غراف واحد يشكّل اللحم المفروم بسرعة وبحجم متقارب، للشوربة والكفتة ووصفات العائلة كل يوم، ونتيجة مرتبة في الصحن من أول مرة."
            : "غراف واحد يشكّل اللحم المفروم بسرعة وبحجم متقارب، للكفتة والشوربة ووصفات العائلة، ونتيجة مرتبة في الصحن من أول مرة."}
        </p>

        <Box className="kw-hero-img">
          <img
            src={product.themImg}
            alt="غراف تشكيل كويرات اللحم، قطعة واحدة دون ملعقة"
            width="1254"
            height="1254"
            loading="eager"
            fetchPriority="high"
            decoding="async"
          />
          <Box className="kw-single">قطعة واحدة: الغراف فقط، دون ملعقة</Box>
        </Box>

        <Box className={`kw-price-card ${isL4 ? "kw-price-card-l4" : ""}`}>
          {isL4 ? (
            <>
              <p className="kw-main-tag">عرض القطعتين — التوصيل مجاني</p>
              <Box className="kw-price-row">
                <strong>
                  {totalTwo} <small>دج</small>
                </strong>
              </Box>
              <p className="kw-total">
                قطعتان بـ <strong>{totalTwo} دج</strong> فقط، والتوصيل{" "}
                <s>{delivery} دج</s> <em>مجاني</em> — المجموع عند الاستلام{" "}
                <strong>{totalTwo} دج</strong>
              </p>
              <p className="kw-offer-line">
                قطعة واحدة: {price} + {delivery} توصيل = {totalOne} دج،
                يعني الثانية تزيدك <strong>{secondAdds} دج فقط</strong>{" "}
                وتوفّرين {saveTwo} دج
              </p>
            </>
          ) : (
            <>
              <Box className="kw-price-row">
                <span className="old">{product.hashprice} دج</span>
                <strong>
                  {price} <small>دج</small>
                </strong>
              </Box>
              <p className="kw-total">
                قطعة واحدة: {price} + {delivery} توصيل ={" "}
                <strong>{totalOne} دج</strong> تدفعينها عند الاستلام
              </p>
              <p className="kw-offer-line">
                قطعتان: {price} × 2 = <strong>{totalTwo} دج</strong>{" "}
                والتوصيل <s>{delivery} دج</s> <em>مجاني</em>
              </p>
            </>
          )}
          <Button onClick={goToForm} className="primary kw-cta">
            {isL4
              ? `اطلبي قطعتين بـ ${totalTwo} دج • الدفع عند الاستلام`
              : "اطلبي الآن • الدفع عند الاستلام"}
          </Button>
          <Box className="kw-chips">
            <span>✓ الدفع عند الاستلام</span>
            <span>✓ توصيل 69 ولاية</span>
            <span>✓ تأكيد بالهاتف قبل الإرسال</span>
          </Box>
        </Box>
      </header>

      {/* PAIN -> SOLUTION */}
      <section className="kw-section kw-compare">
        <h2>
          {isL4
            ? "الغراف ولا مكبس الكرات الصغيرة؟"
            : "تعبتِ من تشكيل الكويرات باليد؟"}
        </h2>
        <Box className="kw-compare-grid">
          <Box className="kw-card kw-card-bad">
            <h3>{isL4 ? "المكبس" : "باليد"}</h3>
            <ul>
              {isL4 ? (
                <>
                  <li>
                    كرات صغيرة جدًا، لدرجة أن بعض الناس يسألون: هذي كويرات
                    لحم ولا أكل قطط؟
                  </li>
                  <li>ضغط قوي ومتعب في كل مرة</li>
                  <li>كمية صغيرة في كل ضغطة، ووقت أطول</li>
                </>
              ) : (
                <>
                  <li>أحجام مختلفة، نضج غير متساوٍ</li>
                  <li>لحم يلتصق باليدين ويتعبك</li>
                  <li>وقت طويل في كل تحضير</li>
                </>
              )}
            </ul>
          </Box>
          <Box className="kw-card kw-card-good">
            <h3>بالغراف</h3>
            <ul>
              {isL4 ? (
                <>
                  <li>كويرة واحدة كبيرة وواضحة، تليق بالشوربة والكفتة</li>
                  <li>اغرفي وسوّي وأفرغي، بلا ضغط وبلا تعب</li>
                  <li>حجم متقارب، نضج متساوٍ، ويداك نظيفتان</li>
                </>
              ) : (
                <>
                  <li>حجم متقارب وشكل مدوّر متناسق</li>
                  <li>يداك نظيفتان من البداية للنهاية</li>
                  <li>كمية كاملة في دقائق</li>
                </>
              )}
            </ul>
          </Box>
        </Box>
      </section>

      {/* THREE WINNING ANGLES */}
      <section className="kw-section">
        <h2>لماذا ستحبينها في مطبخك؟</h2>
        <Box className="kw-angles">
          {(isL4 ? ANGLES_L4 : ANGLES).map((a) => (
            <article key={a.title} className="kw-angle">
              <Box
                className={`kw-crop ${a.crop}`}
                style={cropStyle}
                role="img"
                aria-label={a.title}
              />
              <Box className="kw-angle-body">
                <h3>{a.title}</h3>
                <p>{a.text}</p>
              </Box>
            </article>
          ))}
        </Box>
      </section>

      {/* HOW IT WORKS */}
      <section className="kw-section kw-how">
        <h2>ثلاث خطوات فقط</h2>
        <ol className="kw-steps">
          <li>
            <strong>اغرفي</strong>
            <span>املئي الغراف باللحم المفروم واضغطيه جيدًا</span>
          </li>
          <li>
            <strong>سوّي</strong>
            <span>مرّري الغراف على حافة الوعاء لتسوية السطح</span>
          </li>
          <li>
            <strong>أفرغي</strong>
            <span>ضعي الكويرة مباشرة في الصحن أو القدر، وكرّري</span>
          </li>
        </ol>
        <Button onClick={goToForm} className="primary kw-cta">
          {isL4
            ? `جرّبيها في رمضان • قطعتان ${totalTwo} دج`
            : `جرّبيها في مطبخك • ${price} دج`}
        </Button>
      </section>

      {/* OFFER */}
      <section className="kw-section kw-offer">
        <h2>اختاري عرضك</h2>
        <Box className={`kw-offer-grid ${isL4 ? "kw-offer-grid-l4" : ""}`}>
          <Box className="kw-card">
            <h3>قطعة واحدة</h3>
            <p className="kw-offer-price">{price} دج</p>
            <p>
              + {delivery} دج توصيل
              <br />
              المجموع عند الاستلام: <strong>{totalOne} دج</strong>
            </p>
          </Box>
          <Box className="kw-card kw-card-best">
            <span className="kw-best-tag">التوصيل مجاني</span>
            <h3>قطعتان</h3>
            <p className="kw-offer-price">{totalTwo} دج</p>
            <p>
              {isL4 ? (
                <>
                  بدل {price} × 2 + {delivery} توصيل = {separateTwo} دج
                  <br />
                  توفّرين <strong>{saveTwo} دج</strong>، والثانية تزيدك{" "}
                  {secondAdds} دج فقط فوق مجموع القطعة الواحدة
                </>
              ) : (
                <>
                  {price} × 2، والتوصيل <s>{delivery} دج</s> مجاني
                </>
              )}
              <br />
              المجموع عند الاستلام: <strong>{totalTwo} دج</strong>
              <br />
              واحدة لك وواحدة هدية لأمك أو أختك
            </p>
          </Box>
        </Box>
        <p className="kw-honest">
          ما سيصلك: غراف تشكيل كويرات اللحم فقط، دون ملعقة، بتغليف آمن.
          الدفع عند الاستلام بعد تأكيد الطلب بالهاتف.
        </p>
      </section>

      {/* ORDER FORM */}
      <Box className="content kw-content">
        <Box className="order-column" id="order-form">
          <Form id={product.id} />
        </Box>
      </Box>

      {/* FAQ */}
      <section className="kw-section kw-faq">
        <h2>أسئلة قبل الطلب</h2>
        {(isL4
          ? [
              ...FAQ,
              {
                q: "ما الفرق بين الغراف والمكبس؟",
                a: "المكبس يخرج كرات صغيرة جدًا في كل ضغطة. الغراف يشكّل كويرة واحدة كبيرة بحجم الغراف، مناسبة للشوربة والكفتة، وتتحكمين في الكمية بلا ضغط قوي.",
              },
            ]
          : FAQ
        ).map((f) => (
          <details key={f.q} className="kw-faq-item">
            <summary>{f.q}</summary>
            <p>
              {f.a ||
                `قطعة واحدة مجموعها ${totalOne} دج مع التوصيل، وقطعتان مجموعهما ${totalTwo} دج والتوصيل مجاني. المجموع الذي ترينه في النموذج هو نفسه الذي تدفعينه عند الاستلام.`}
            </p>
          </details>
        ))}
        <Button onClick={goToForm} className="primary kw-cta">
          {isL4
            ? `اطلبي قطعتين بـ ${totalTwo} دج • الدفع عند الاستلام`
            : `اطلبي الآن • ${price} دج • الدفع عند الاستلام`}
        </Button>
      </section>

      <Button
        onClick={goToForm}
        className={`mobile-cta kw-sticky ${showBtn ? "visible" : ""}`}
        startIcon={<ShoppingCart />}
      >
        {isL4
          ? `قطعتان ${totalTwo} دج • توصيل مجاني • الدفع عند الاستلام`
          : `اطلبي الآن • ${price} دج • الدفع عند الاستلام`}
      </Button>
    </Box>
  );
}
