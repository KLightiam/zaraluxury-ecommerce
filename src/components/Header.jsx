import { Link, NavLink, useNavigate, useSearchParams } from "react-router";
import { useState } from "react";
import "./header.css";

export function Wordmark() {
  return (
    <Link to="/" className="wordmark" aria-label="Zara Luxury home">
      Zara Luxury
    </Link>
  );
}

export function Header({ cart = [] }) {
  const navigate = useNavigate();
  const [params] = useSearchParams();
  const current = params.get("search") ?? "";
  const [draft, setDraft] = useState(current);
  const [lastCurrent, setLastCurrent] = useState(current);

  // Keep the box in step when the URL changes (back button, clearing a search).
  if (current !== lastCurrent) {
    setLastCurrent(current);
    setDraft(current);
  }

  const totalQuantity = cart.reduce((sum, item) => sum + item.quantity, 0);

  const submit = (e) => {
    e.preventDefault();
    const q = draft.trim();
    navigate(q ? `/?search=${encodeURIComponent(q)}` : "/");
  };

  return (
    <header className="site-header">
      <div className="shell site-header-inner">
        <Wordmark />

        <form className="search" role="search" onSubmit={submit}>
          <label htmlFor="site-search" className="sr-only">
            Search products
          </label>
          <svg className="search-icon" viewBox="0 0 24 24" aria-hidden="true">
            <circle cx="11" cy="11" r="7" />
            <path d="m20 20-3.5-3.5" />
          </svg>
          <input
            id="site-search"
            type="search"
            placeholder="Search products"
            value={draft}
            onChange={(e) => setDraft(e.target.value)}
          />
        </form>

        <nav className="header-nav" aria-label="Account">
          <NavLink to="/orders" className="header-link">
            Orders
          </NavLink>
          <NavLink to="/checkout" className="header-link bag-link">
            <svg className="bag-icon" viewBox="0 0 24 24" aria-hidden="true">
              <path d="M5 8h14l-1 12H6L5 8Z" />
              <path d="M9 8V6a3 3 0 0 1 6 0v2" />
            </svg>
            <span className="bag-text">Bag</span>
            <span className="bag-count tabular" aria-label={`${totalQuantity} items in bag`}>
              {totalQuantity}
            </span>
          </NavLink>
        </nav>
      </div>
    </header>
  );
}
