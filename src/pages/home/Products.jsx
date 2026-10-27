import axios from "axios";
import { useEffect, useRef, useState } from "react";
import { formatMoney } from "../../utils/money";
import "./HomePage.css";

export function Stars({ stars, count }) {
  return (
    <div className="product-rating">
      <span
        className="stars"
        style={{ "--pct": `${(stars / 5) * 100}%` }}
        role="img"
        aria-label={`Rated ${stars} out of 5`}
        data-testid="product-rating-stars"
      />
      <span className="product-rating-count tabular" aria-label={`${count} reviews`}>
        {count}
      </span>
    </div>
  );
}

export function Product({ product, loadCart }) {
  const [quantity, setQuantity] = useState(1);
  const [status, setStatus] = useState("idle"); // idle | adding | added | error
  const timer = useRef(null);

  useEffect(() => () => clearTimeout(timer.current), []);

  const addToCart = async () => {
    setStatus("adding");
    try {
      await axios.post("/api/cart-items", {
        productId: product.id,
        quantity: quantity,
      });
      await loadCart();
      setStatus("added");
    } catch (error) {
      console.error("Error adding to bag:", error);
      setStatus("error");
    }
    clearTimeout(timer.current);
    timer.current = setTimeout(() => setStatus("idle"), 2200);
  };

  const label = {
    idle: "Add to bag",
    adding: "Adding…",
    added: "Added to bag",
    error: "Couldn’t add. Try again",
  }[status];

  return (
    <article className="product-card" data-testid="product-container">
      <div className="product-tile">
        <img
          className="product-image"
          src={product.image}
          alt={product.name}
          loading="lazy"
          data-testid="product-image"
        />
      </div>

      <h2 className="product-name">{product.name}</h2>
      <Stars stars={product.rating.stars} count={product.rating.count} />
      <p className="product-price tabular">{formatMoney(product.priceCents)}</p>

      <div className="product-actions">
        <label className="sr-only" htmlFor={`qty-${product.id}`}>
          Quantity
        </label>
        <select
          id={`qty-${product.id}`}
          className="qty-select"
          value={quantity}
          onChange={(e) => setQuantity(parseInt(e.target.value))}
        >
          {Array.from({ length: 10 }, (_, i) => (
            <option key={i + 1} value={i + 1}>
              {i + 1}
            </option>
          ))}
        </select>
        <button
          type="button"
          className={`button-primary add-button ${status === "added" ? "is-added" : ""}`}
          onClick={addToCart}
          disabled={status === "adding"}
          data-testid="add-to-cart-button"
        >
          {status === "added" && (
            <svg viewBox="0 0 24 24" width="16" height="16" aria-hidden="true">
              <path d="m5 12 5 5 9-10" fill="none" stroke="currentColor" strokeWidth="2.4" strokeLinecap="round" strokeLinejoin="round" />
            </svg>
          )}
          {label}
        </button>
        <span className="sr-only" aria-live="polite">
          {status === "added" ? `${product.name} added to bag` : ""}
        </span>
      </div>
    </article>
  );
}
