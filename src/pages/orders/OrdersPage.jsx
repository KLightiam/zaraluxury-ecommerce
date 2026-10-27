import axios from "axios";
import dayjs from "dayjs";
import { useEffect, useState } from "react";
import { Link } from "react-router";
import { Header } from "../../components/Header";
import { formatMoney } from "../../utils/money";
import "./OrdersPage.css";

function BuyAgain({ productId, loadCart }) {
  const [added, setAdded] = useState(false);
  const buy = async () => {
    try {
      await axios.post("/api/cart-items", { productId, quantity: 1 });
      await loadCart?.();
      setAdded(true);
      setTimeout(() => setAdded(false), 2200);
    } catch (error) {
      console.error("Error adding to bag:", error);
    }
  };
  return (
    <button type="button" className={`button-secondary ${added ? "is-added" : ""}`} onClick={buy}>
      {added ? "Added to bag" : "Buy again"}
    </button>
  );
}

export function OrdersPage({ cart, loadCart }) {
  const [orders, setOrders] = useState(null);
  const [failed, setFailed] = useState(false);

  useEffect(() => {
    let ignore = false;
    axios
      .get("/api/orders?expand=products")
      .then((response) => !ignore && setOrders(response.data))
      .catch((error) => {
        console.error("Error fetching orders:", error);
        if (!ignore) setFailed(true);
      });
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <>
      <title>Your orders | Zara Luxury</title>
      <Header cart={cart} />
      <main className="orders-page shell">
        <h1 className="page-title">Your orders</h1>

        {failed ? (
          <div className="state">
            <h2>Your orders couldn’t load</h2>
            <p>Check that the store server is running, then reload the page.</p>
          </div>
        ) : !orders ? (
          <div className="orders-list" aria-busy="true">
            <div className="skeleton" style={{ height: 180 }} />
            <div className="skeleton" style={{ height: 180 }} />
          </div>
        ) : orders.length === 0 ? (
          <div className="state">
            <h2>No orders yet</h2>
            <p>When you place an order, you can follow its delivery here.</p>
            <Link to="/" className="button-primary">
              Start shopping
            </Link>
          </div>
        ) : (
          <div className="orders-list">
            {orders.map((order) => (
              <article key={order.id} className="order" aria-label={`Order placed ${dayjs(order.orderTimeMs).format("MMMM D, YYYY")}`}>
                <dl className="order-meta">
                  <div>
                    <dt>Placed</dt>
                    <dd>{dayjs(order.orderTimeMs).format("MMMM D, YYYY")}</dd>
                  </div>
                  <div>
                    <dt>Total</dt>
                    <dd className="tabular">{formatMoney(order.totalCostCents)}</dd>
                  </div>
                  <div className="order-id">
                    <dt>Order number</dt>
                    <dd className="tabular" title={order.id}>
                      {order.id.slice(0, 8).toUpperCase()}
                    </dd>
                  </div>
                </dl>

                <ul className="order-items">
                  {order.products.map((item) => {
                    const delivered = item.estimatedDeliveryTimeMs <= Date.now();
                    return (
                      <li key={item.product.id} className="order-item">
                        <div className="order-item-tile">
                          <img src={item.product.image} alt="" />
                        </div>
                        <div className="order-item-details">
                          <h2 className="order-item-name">{item.product.name}</h2>
                          <p className={`order-item-eta ${delivered ? "is-delivered" : ""}`}>
                            {delivered ? "Delivered " : "Arriving "}
                            {dayjs(item.estimatedDeliveryTimeMs).format("dddd, MMMM D")}
                          </p>
                          <p className="order-item-meta tabular">
                            {formatMoney(item.product.priceCents)} · Qty {item.quantity}
                          </p>
                        </div>
                        <div className="order-item-actions">
                          <Link to={`/tracking/${order.id}/${item.product.id}`} className="button-primary">
                            Track package
                          </Link>
                          <BuyAgain productId={item.product.id} loadCart={loadCart} />
                        </div>
                      </li>
                    );
                  })}
                </ul>
              </article>
            ))}
          </div>
        )}
      </main>
    </>
  );
}
