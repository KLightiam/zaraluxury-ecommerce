import dayjs from "dayjs";
import axios from "axios";
import { formatMoney } from "../../utils/money";

export function DeliveryOptions({ deliveryOptions, cartItem, loadCart }) {
  const choose = async (optionId) => {
    if (optionId === cartItem.deliveryOptionId) return;
    try {
      await axios.put(`/api/cart-items/${cartItem.productId}`, { deliveryOptionId: optionId });
      await loadCart();
    } catch (error) {
      console.error("Error updating delivery option:", error);
    }
  };

  return (
    <fieldset className="delivery-options">
      <legend>Delivery</legend>
      {deliveryOptions.map((option) => {
        const id = `delivery-${cartItem.productId}-${option.id}`;
        return (
          <label key={option.id} htmlFor={id} className="delivery-option">
            <input
              type="radio"
              id={id}
              name={`delivery-option-${cartItem.productId}`}
              checked={cartItem.deliveryOptionId === option.id}
              onChange={() => choose(option.id)}
            />
            <span className="delivery-option-text">
              <span className="delivery-option-date">{dayjs(option.estimatedDeliveryTimeMs).format("ddd, MMM D")}</span>
              <span className="delivery-option-price tabular">
                {option.priceCents === 0 ? "Free" : formatMoney(option.priceCents)}
              </span>
            </span>
          </label>
        );
      })}
    </fieldset>
  );
}
