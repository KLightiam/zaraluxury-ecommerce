import axios from "axios";
import { useEffect, useMemo, useState } from "react";
import { Link, useSearchParams } from "react-router";
import { Header } from "../../components/Header";
import { ProductsGrid } from "./ProductsGrid";
import "./HomePage.css";

// Departments shown as filters, matched against each product's keywords.
const DEPARTMENTS = [
  { key: "apparel", label: "Clothing" },
  { key: "footwear", label: "Shoes" },
  { key: "accessories", label: "Accessories" },
  { key: "kitchen", label: "Kitchen" },
  { key: "home", label: "Home" },
  { key: "bathroom", label: "Bath" },
];

const SORTS = {
  featured: { label: "Featured", fn: null },
  "price-asc": { label: "Price: low to high", fn: (a, b) => a.priceCents - b.priceCents },
  "price-desc": { label: "Price: high to low", fn: (a, b) => b.priceCents - a.priceCents },
  rating: { label: "Top rated", fn: (a, b) => b.rating.stars - a.rating.stars || b.rating.count - a.rating.count },
};

const matchesSearch = (product, q) => {
  const terms = q.toLowerCase().split(/\s+/).filter(Boolean);
  const haystack = `${product.name} ${product.keywords.join(" ")}`.toLowerCase();
  return terms.every((t) => haystack.includes(t));
};

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState(null);
  const [failed, setFailed] = useState(false);
  const [params, setParams] = useSearchParams();
  const search = params.get("search") ?? "";
  const dept = params.get("dept") ?? "";
  const sort = SORTS[params.get("sort")] ? params.get("sort") : "featured";

  useEffect(() => {
    let ignore = false;
    axios
      .get("/api/products")
      .then((response) => !ignore && setProducts(response.data))
      .catch((error) => {
        console.error("Error fetching products:", error);
        if (!ignore) setFailed(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  const visible = useMemo(() => {
    if (!products) return [];
    let list = products;
    if (search) list = list.filter((p) => matchesSearch(p, search));
    if (dept) list = list.filter((p) => p.keywords.includes(dept));
    if (SORTS[sort].fn) list = [...list].sort(SORTS[sort].fn);
    return list;
  }, [products, search, dept, sort]);

  const setParam = (key, value) => {
    const next = new URLSearchParams(params);
    if (value) next.set(key, value);
    else next.delete(key);
    setParams(next, { replace: true });
  };

  const deptLabel = DEPARTMENTS.find((d) => d.key === dept)?.label;
  const title = search ? `Results for “${search}”` : deptLabel ?? "Shop all";

  return (
    <>
      <title>{search ? `${search} | Zara Luxury` : "Zara Luxury"}</title>
      <Header cart={cart} />
      <main className="home-page shell">
        <div className="shop-head">
          <div>
            <h1 className="page-title">{title}</h1>
            {products && (
              <p className="shop-count tabular">
                {visible.length} {visible.length === 1 ? "product" : "products"}
                {search && (
                  <>
                    {" · "}
                    <Link to="/" className="link-button">
                      Clear search
                    </Link>
                  </>
                )}
              </p>
            )}
          </div>
          <label className="sort">
            <span>Sort by</span>
            <select value={sort} onChange={(e) => setParam("sort", e.target.value === "featured" ? "" : e.target.value)}>
              {Object.entries(SORTS).map(([key, s]) => (
                <option key={key} value={key}>
                  {s.label}
                </option>
              ))}
            </select>
          </label>
        </div>

        <ul className="dept-filters" aria-label="Departments">
          <li>
            <button type="button" aria-pressed={!dept} onClick={() => setParam("dept", "")}>
              All
            </button>
          </li>
          {DEPARTMENTS.map((d) => (
            <li key={d.key}>
              <button type="button" aria-pressed={dept === d.key} onClick={() => setParam("dept", d.key)}>
                {d.label}
              </button>
            </li>
          ))}
        </ul>

        {failed ? (
          <div className="state">
            <h2>The shop couldn’t load</h2>
            <p>We couldn’t reach the product catalogue. Check that the store server is running, then reload the page.</p>
          </div>
        ) : !products ? (
          <div className="products-grid" aria-busy="true" aria-label="Loading products">
            {Array.from({ length: 8 }, (_, i) => (
              <div key={i} className="product-skeleton">
                <div className="skeleton" style={{ aspectRatio: "1" }} />
                <div className="skeleton" style={{ height: 14, width: "80%" }} />
                <div className="skeleton" style={{ height: 14, width: "40%" }} />
              </div>
            ))}
          </div>
        ) : visible.length === 0 ? (
          <div className="state">
            <h2>Nothing matches yet</h2>
            <p>Try a different word, or browse every department.</p>
            <Link to="/" className="button-secondary">
              Show all products
            </Link>
          </div>
        ) : (
          <ProductsGrid products={visible} loadCart={loadCart} />
        )}
      </main>
    </>
  );
}
