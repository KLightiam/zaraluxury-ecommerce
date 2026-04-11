import "./App.css";
import { HomePage } from "./pages/HomePage";
import { Routes, Route } from "react-router";
import { CheckoutPage } from "./pages/CheckoutPage";
import { OrdersPage } from "./pages/OrdersPage";
import { TrackingPage } from "./pages/TrackingPage";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

function App() {
  const [cartItems, setCartItems] = useState([]);

  useEffect(() => {
    axios
      .get("/api/cart-items?expand=product")
      .then((response) => setCartItems(response.data))
      .catch((error) => console.error("Error fetching cart items:", error));
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cartItems} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cartItems} />} />
      <Route path="/orders" element={<OrdersPage cart={cartItems} />} />
      <Route path="/tracking" element={<TrackingPage />} />
    </Routes>
  );
}

export default App;
