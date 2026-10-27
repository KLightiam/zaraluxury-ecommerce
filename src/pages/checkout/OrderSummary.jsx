import dayjs from "dayjs";
import axios from "axios";
import { useState } from "react";
import { formatMoney } from "../../utils/money";
import { DeliveryOptions } from "./DeliveryOptions";

function CartItem({ cartItem, deliveryOptions, loadCart }) {
  const [busy, setBusy] = useState(false);
  const selected = deliveryOptions.find((option) => option.id === cartItem.deliveryOptionId);

  const run = async (request) => {
    setBusy(true);
    try {
      await request();
      await loadCart();
    } catch (error) {
      console.error("Error updating bag:", error);
    } finally {
      setBusy(false);
    }
  };

  const updateQuantity = (quantity) => run(() => axios.put(`/api/cart-items/${cartItem.productId}`, { quantity }));
  const deleteCartItem = () => run(() => axios.delete(`/api/cart-items/${cartItem.productId}`));

  return (
    <article className="cart-item" aria-busy={busy}>
      <p className="delivery-date">
        {selected ? (
          <>
            Arrives <strong>{dayjs(selected.estimatedDeliveryTimeMs).format("dddd, MMMM D")}</strong>
          </>
        ) : (
          "Loading delivery date…"
        )}
      </p>

      <div className="cart-item-grid">
        <div className="cart-item-tile">
          <img src={cartItem.product.image} alt="" />
        </div>

        <div className="cart-item-details">
          <h2 className="cart-item-name">{cartItem.product.name}</h2>
          <p className="cart-item-price tabular">{formatMoney(cartItem.product.priceCents)}</p>
          <div className="cart-item-qty">
            <label htmlFor={`bag-qty-${cartItem.productId}`}>Quantity</label>
            <select
              id={`bag-qty-${cartItem.productId}`}
              value={cartItem.quantity}
              disabled={busy}
              onChange={(e) => updateQuantity(parseInt(e.target.value))}
            >
              {Array.from({ length: Math.max(10, cartItem.quantity) }, (_, i) => (
                <option key={i + 1} value={i + 1}>
                  {i + 1}
                </option>
              ))}
            </select>
            <button type="button" className="link-button danger" onClick={deleteCartItem} disabled={busy}>
              Remove
            </button>
          </div>
        </div>

        <DeliveryOptions deliveryOptions={deliveryOptions} cartItem={cartItem} loadCart={loadCart} />
      </div>
    </article>
  );
}

export function OrderSummary({ cart, deliveryOptions, loadCart }) {
  return (
    <div className="order-summary">
      {cart.map((cartItem) => (
        <CartItem key={cartItem.productId} cartItem={cartItem} deliveryOptions={deliveryOptions} loadCart={loadCart} />
      ))}
    </div>
  );
}
