import axios from "axios";
import { useState } from "react";
import { useNavigate } from "react-router";
import { formatMoney } from "../../utils/money";

export function PaymentSummary({ paymentSummary, loadCart, disabled }) {
  const navigate = useNavigate();
  const [placing, setPlacing] = useState(false);
  const [error, setError] = useState(false);

  const createOrder = async () => {
    setPlacing(true);
    setError(false);
    try {
      await axios.post("/api/orders");
      await loadCart();
      navigate("/orders");
    } catch (e) {
      console.error("Error placing order:", e);
      setError(true);
      setPlacing(false);
    }
  };

  const rows = paymentSummary && [
    [`Items (${paymentSummary.totalItems})`, paymentSummary.productCostCents],
    ["Shipping", paymentSummary.shippingCostCents],
    ["Subtotal before tax", paymentSummary.totalCostBeforeTaxCents, "subtotal"],
    ["Estimated tax (10%)", paymentSummary.taxCents],
  ];

  return (
    <aside className="payment-summary" aria-labelledby="payment-summary-title">
      <h2 id="payment-summary-title" className="payment-summary-title">
        Order summary
      </h2>

      {paymentSummary ? (
        <>
          <dl className="payment-rows tabular">
            {rows.map(([label, cents, kind]) => (
              <div key={label} className={`payment-row ${kind ?? ""}`}>
                <dt>{label}</dt>
                <dd>{formatMoney(cents)}</dd>
              </div>
            ))}
            <div className="payment-row total">
              <dt>Total</dt>
              <dd>{formatMoney(paymentSummary.totalCostCents)}</dd>
            </div>
          </dl>

          <button
            type="button"
            className="button-primary place-order-button"
            onClick={createOrder}
            disabled={disabled || placing}
          >
            {placing ? "Placing order…" : "Place order"}
          </button>
          {error && (
            <p className="inline-error" role="alert">
              Your order didn’t go through. Nothing was charged. Try again in a moment.
            </p>
          )}
        </>
      ) : (
        <div className="payment-loading" aria-busy="true">
          <div className="skeleton" style={{ height: 14 }} />
          <div className="skeleton" style={{ height: 14 }} />
          <div className="skeleton" style={{ height: 14, width: "60%" }} />
        </div>
      )}
    </aside>
  );
}
