import axios from "axios";
// import { formatMoney } from "../../utils/money";
import "./checkout-header.css";
import "./CheckoutPage.css";
import { useEffect, useState } from "react";

import { OrderSummary } from "./OrderSummary";
import { PaymentSummary } from "./PaymentSummary";

export function CheckoutPage({ cart, loadCart }) {
  const [deliveryOptions, setDeliveryOptions] = useState([]);
  const [paymentSummary, setPaymentSummary] = useState(null);

  useEffect(() => {
    // axios
    //   .get("/api/delivery-options?expand=estimatedDeliveryTime")
    //   .then((response) => setDeliveryOptions(response.data))
    //   .catch((error) =>
    //     console.error("Error fetching delivery options:", error),
    //   );

    // axios
    //   .get("/api/payment-summary")
    //   .then((response) => setPaymentSummary(response.data))
    //   .catch((error) =>
    //     console.error("Error fetching payment summary:", error),
    //   );
    async function fetchCheckoutData() {
      try {
        const [deliveryOptionsResponse, paymentSummaryResponse] =
          await Promise.all([
            axios.get("/api/delivery-options?expand=estimatedDeliveryTime"),
            axios.get("/api/payment-summary"),
          ]);

        setDeliveryOptions(deliveryOptionsResponse.data);
        setPaymentSummary(paymentSummaryResponse.data);
      } catch (error) {
        console.error("Error fetching checkout data:", error);
      }
    }
    fetchCheckoutData();
  }, [cart]);

  return (
    <div>
      <title>Checkout</title>
      <div className="checkout-header">
        <div className="header-content">
          <div className="checkout-header-left-section">
            <a href="/">
              <img className="logo" src="images/logo.png" />
              <img className="mobile-logo" src="images/mobile-logo.png" />
            </a>
          </div>

          <div className="checkout-header-middle-section">
            Checkout (
            <a className="return-to-home-link" href="/">
              3 items
            </a>
            )
          </div>

          <div className="checkout-header-right-section">
            <img src="images/icons/checkout-lock-icon.png" />
          </div>
        </div>
      </div>

      <div className="checkout-page">
        <div className="page-title">Review your order</div>

        <div className="checkout-grid">
          <OrderSummary cart={cart} deliveryOptions={deliveryOptions} loadCart={loadCart} />

          <PaymentSummary paymentSummary={paymentSummary} loadCart={loadCart} />
        </div>
      </div>
    </div>
  );
}
