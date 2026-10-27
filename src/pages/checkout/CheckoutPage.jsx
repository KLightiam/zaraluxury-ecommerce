import axios from "axios";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Wordmark } from "../../components/Header";
import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";
import "./checkout-header.css";
import "./CheckoutPage.css";

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let ignore = false;
    Promise.all([
      axios.get("/api/delivery-options?expand=estimatedDeliveryTime"),
      axios.get("/api/payment-summary"),
    ])
      .then(([options, summary]) => {
        if (ignore) return;
        setDeliveryOptions(options.data);
        setPaymentSummary(summary.data);
        setFailed(false);
      })
      .catch((error) => {
        console.error("Error fetching checkout data:", error);
        if (!ignore) setFailed(true);
      });
    return () => {
      ignore = true;
    };
  }, [cart]);

  const itemCount = cart.reduce((sum, item) => sum + item.quantity, 0);

  return (
    <>
      <title>Checkout | Zara Luxury</title>
      <header className="checkout-header">
        <div className="shell checkout-header-inner">
          <Wordmark />
          <p className="checkout-steps">
            Checkout <span className="tabular">({itemCount} {itemCount === 1 ? "item" : "items"})</span>
          </p>
          <p className="secure-note">
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <rect x="5" y="11" width="14" height="10" rx="2" fill="none" stroke="currentColor" strokeWidth="1.8" />
              <path d="M8 11V8a4 4 0 0 1 8 0v3" fill="none" stroke="currentColor" strokeWidth="1.8" />
            </svg>
            Secure checkout
          </p>
        </div>
      </header>

      <main className="checkout-page shell">
        <div className="checkout-title-row">
          <h1 className="page-title">Review your bag</h1>
          <Link to="/" className="link-button">
            Continue shopping
          </Link>
        </div>

        {failed && (
          <p className="inline-error" role="alert">
            Delivery dates and totals couldn’t load. Check that the store server is running, then reload the page.
          </p>
        )}

        {cart.length === 0 ? (
          <div className="state">
            <h2>Your bag is empty</h2>
            <p>Items you add from the shop will appear here.</p>
            <Link to="/" className="button-primary">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="checkout-grid">
            <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />
            <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} disabled={cart.length === 0} />
          </div>
        )}
      </main>
    </>
  );
}
