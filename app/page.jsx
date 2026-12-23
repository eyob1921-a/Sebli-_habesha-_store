import { createClient } from "@supabase/supabase-js";

export const dynamic = "force-dynamic";

const STORE_PHONE = "+251985375662";
const WA_NUMBER = "251985375662";

export default async function HomePage() {
  const supabaseUrl = process.env.NEXT_PUBLIC_SUPABASE_URL;
  const supabaseKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  const messengerUrl =
    process.env.NEXT_PUBLIC_SEBLI_MESSENGER_URL || "https://m.me";

  const supabase = createClient(supabaseUrl, supabaseKey);

  const { data: store } = await supabase
    .from("stores")
    .select("*")
    .eq("slug", "sebli-habesha")
    .single();

  const { data: products } = await supabase
    .from("products")
    .select("*")
    .eq("store_id", store?.id)
    .eq("is_active", true)
    .order("created_at", { ascending: true });

  const tgBase = ["https://t.me", STORE_PHONE].join("/");
  const waBase = ["https://wa.me", WA_NUMBER].join("/");

  const btnStyle = (bg) => ({
    backgroundColor: bg,
    color: "#ffffff",
    textDecoration: "none",
    padding: "9px 10px",
    borderRadius: "8px",
    fontSize: "13px",
    fontWeight: 600,
    textAlign: "center",
    display: "block"
  });

  const defaultMsg = encodeURIComponent(
    "ሰላም ሰብሊ ሀበሻ፣ ልብስ ማዘዝ እፈልጋለሁ።"
  );

  return (
    <main style={{ maxWidth: "1040px", margin: "0 auto", padding: "16px" }}>
      <header
        style={{
          backgroundColor: "#451a03",
          color: "#ffffff",
          borderRadius: "14px",
          padding: "20px",
          marginBottom: "20px"
        }}
      >
        <h1 style={{ margin: 0, fontSize: "24px" }}>ሰብሊ ሀበሻ (sebli habesha)</h1>
        <p style={{ margin: "6px 0 0", fontSize: "14px", color: "#fde68a" }}>
          ስልክ / WhatsApp: 0985375662 • TikTok: sebli habesha
        </p>
        <div
          style={{
            display: "grid",
            gridTemplateColumns: "repeat(auto-fit, minmax(110px, 1fr))",
            gap: "8px",
            marginTop: "14px"
          }}
        >
          <a href={`tel:${STORE_PHONE}`} style={btnStyle("#059669")}>
            ደውል (Call)
          </a>
          <a
            href={`sms:${STORE_PHONE}?body=${defaultMsg}`}
            style={btnStyle("#0284c7")}
          >
            SMS ላክ
          </a>
          <a
            href={`${tgBase}?text=${defaultMsg}`}
            target="_blank"
            rel="noreferrer"
            style={btnStyle("#2563eb")}
          >
            Telegram
          </a>
          <a
            href={messengerUrl}
            target="_blank"
            rel="noreferrer"
            style={btnStyle("#4f46e5")}
          >
            Messenger
          </a>
          <a
            href={`${waBase}?text=${defaultMsg}`}
            target="_blank"
            rel="noreferrer"
            style={btnStyle("#16a34a")}
          >
            WhatsApp
          </a>
        </div>
      </header>

      <section
        style={{
          display: "grid",
          gridTemplateColumns: "repeat(auto-fill, minmax(250px, 1fr))",
          gap: "14px"
        }}
      >
        {(products ?? []).map((item) => {
          const encodedPath = String(item.image_key || "")
            .split("/")
            .map((part) => encodeURIComponent(part))
            .join("/");
          const imgUrl = [
            supabaseUrl,
            "storage/v1/object/public/Product",
            encodedPath
          ].join("/");
          const orderText = encodeURIComponent(
            `ሰላም ሰብሊ ሀበሻ፣ "${item.name}" ማዘዝ እፈልጋለሁ። ዋጋ እና መጠን ይንገሩኝ።`
          );

          return (
            <article
              key={item.id}
              style={{
                backgroundColor: "#ffffff",
                borderRadius: "12px",
                overflow: "hidden",
                border: "1px solid #e7e5e4"
              }}
            >
              <img
                src={imgUrl}
                alt={item.name}
                style={{
                  width: "100%",
                  height: "280px",
                  objectFit: "cover",
                  display: "block"
                }}
              />
              <div style={{ padding: "12px" }}>
                <div style={{ fontSize: "12px", color: "#92400e" }}>
                  {item.category}
                </div>
                <h2 style={{ margin: "4px 0", fontSize: "16px" }}>
                  {item.name}
                </h2>
                <p style={{ margin: "4px 0 10px", fontSize: "14px" }}>
                  {Number(item.price_etb) > 0
                    ? `${item.price_etb} ብር`
                    : "ዋጋ በመልዕክት ይጠይቁ"}
                </p>
                <div
                  style={{
                    display: "grid",
                    gridTemplateColumns: "1fr 1fr",
                    gap: "6px"
                  }}
                >
                  <a href={`tel:${STORE_PHONE}`} style={btnStyle("#059669")}>
                    Call
                  </a>
                  <a
                    href={`sms:${STORE_PHONE}?body=${orderText}`}
                    style={btnStyle("#0284c7")}
                  >
                    SMS
                  </a>
                  <a
                    href={`${tgBase}?text=${orderText}`}
                    target="_blank"
                    rel="noreferrer"
                    style={btnStyle("#2563eb")}
                  >
                    Telegram
                  </a>
                  <a
                    href={`${messengerUrl}?text=${orderText}`}
                    target="_blank"
                    rel="noreferrer"
                    style={btnStyle("#4f46e5")}
                  >
                    Messenger
                  </a>
                  <a
                    href={`${waBase}?text=${orderText}`}
                    target="_blank"
                    rel="noreferrer"
                    style={{ ...btnStyle("#16a34a"), gridColumn: "1 / -1" }}
                  >
                    WhatsApp
                  </a>
                </div>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
