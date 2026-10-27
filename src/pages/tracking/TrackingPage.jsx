import axios from "axios";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Link, useParams } from "react-router";
import { Header } from "../../components/Header";
import "./TrackingPage.css";

const STEPS = ["Preparing", "Shipped", "Delivered"];

// Share of the journey completed, from order time to estimated delivery.
function progressOf(orderTimeMs, deliveryMs, now = Date.now()) {
  if (deliveryMs <= orderTimeMs) return 1;
  return Math.min(1, Math.max(0, (now - orderTimeMs) / (deliveryMs - orderTimeMs)));
}

export function TrackingPage({ cart }) {
  const { orderId, productId } = useParams();
  const [result, setResult] = useState(null); // { order, item } | "missing" | "failed"

  useEffect(() => {
    let ignore = false;
    axios
      .get("/api/orders?expand=products")
      .then((response) => {
        if (ignore) return;
        const order = response.data.find((o) => o.id === orderId);
        const item = order?.products.find((p) => p.product.id === productId);
        setResult(item ? { order, item } : "missing");
      })
      .catch((error) => {
        console.error("Error fetching order:", error);
        if (!ignore) setResult("failed");
      });
    return () => {
      ignore = true;
    };
  }, [orderId, productId]);

  let body;
  if (result === null) {
    body = <div className="skeleton" style={{ height: 320 }} aria-busy="true" />;
  } else if (result === "missing" || result === "failed") {
    body = (
      <div className="state">
        <h2>{result === "missing" ? "We couldn’t find that parcel" : "Tracking couldn’t load"}</h2>
        <p>
          {result === "missing"
            ? "The order may have been removed. Your orders page lists everything you’ve bought."
            : "Check that the store server is running, then reload the page."}
        </p>
        <Link to="/orders" className="button-primary">
          Go to your orders
        </Link>
      </div>
    );
  } else {
    const { order, item } = result;
    const progress = progressOf(order.orderTimeMs, item.estimatedDeliveryTimeMs);
    const step = progress >= 1 ? 2 : progress >= 0.33 ? 1 : 0;
    const eta = dayjs(item.estimatedDeliveryTimeMs).format("dddd, MMMM D");

    body = (
      <article className="tracking-card">
        <div className="tracking-head">
          <div className="tracking-tile">
            <img src={item.product.image} alt="" />
          </div>
          <div className="tracking-info">
            <p className="tracking-status">{step === 2 ? `Delivered ${eta}` : `Arriving ${eta}`}</p>
            <h2 className="tracking-name">{item.product.name}</h2>
            <p className="tracking-meta tabular">
              Qty {item.quantity} · Order {order.id.slice(0, 8).toUpperCase()}
            </p>
          </div>
        </div>

        <div className="tracking-progress">
          <ol className="progress-steps">
            {STEPS.map((label, i) => (
              <li key={label} className={i < step ? "done" : i === step ? "current" : ""} aria-current={i === step ? "step" : undefined}>
                {label}
              </li>
            ))}
          </ol>
          <div
            className="progress-track"
            role="progressbar"
            aria-label="Delivery progress"
            aria-valuemin={0}
            aria-valuemax={100}
            aria-valuenow={Math.round(progress * 100)}
            aria-valuetext={STEPS[step]}
          >
            <div className="progress-fill" style={{ width: `${Math.max(4, progress * 100)}%` }} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <>
      <title>Track your package | Zara Luxury</title>
      <Header cart={cart} />
      <main className="tracking-page shell">
        <Link to="/orders" className="link-button back-link">
          ← All orders
        </Link>
        <h1 className="page-title">Track your package</h1>
        {body}
      </main>
    </>
  );
}
