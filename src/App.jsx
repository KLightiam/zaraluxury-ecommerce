import { useCallback, useEffect, useState } from "react";
import { Routes, Route, Link } from "react-router";
import axios from "axios";
import { HomePage } from "./pages/home/HomePage";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { TrackingPage } from "./pages/tracking/TrackingPage";
import { Header } from "./components/Header";

const fetchCart = () => axios.get("/api/cart-items?expand=product").then((r) => r.data);

function NotFound({ cart }) {
  return (
    <>
      <title>Page not found | Zara Luxury</title>
      <Header cart={cart} />
      <main className="shell state">
        <h2>We couldn’t find that page</h2>
        <p>The link may be out of date. Everything we sell is on the shop page.</p>
        <Link to="/" className="button-primary">
          Go to the shop
        </Link>
      </main>
    </>
  );
}

function App() {
  const [cartItems, setCartItems] = useState([]);

  const loadCart = useCallback(async () => {
    try {
      setCartItems(await fetchCart());
    } catch (error) {
      console.error("Error fetching cart items:", error);
    }
  }, []);

  useEffect(() => {
    let ignore = false;
    fetchCart()
      .then((data) => !ignore && setCartItems(data))
      .catch((error) => console.error("Error fetching cart items:", error));
    return () => {
      ignore = true;
    };
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cartItems} loadCart={loadCart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cartItems} loadCart={loadCart} />} />
      <Route path="/orders" element={<OrdersPage cart={cartItems} loadCart={loadCart} />} />
      <Route path="/tracking/:orderId/:productId" element={<TrackingPage cart={cartItems} />} />
      <Route path="*" element={<NotFound cart={cartItems} />} />
    </Routes>
  );
}

export default App;
