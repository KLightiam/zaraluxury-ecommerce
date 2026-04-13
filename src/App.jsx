import "./App.css";
import { HomePage } from "./pages/home/HomePage";
import { Routes, Route } from "react-router";
import { CheckoutPage } from "./pages/checkout/CheckoutPage";
import { OrdersPage } from "./pages/orders/OrdersPage";
import { TrackingPage } from "./pages/tracking/TrackingPage";
import { useEffect } from "react";
import axios from "axios";
import { useState } from "react";

function App() {
  const [cartItems, setCartItems] = useState([]);

     async function loadCart() {
      try {
        const response = await axios.get("/api/cart-items?expand=product");
        setCartItems(response.data);
      } catch (error) {
        console.error("Error fetching cart items:", error);
      }
    }

  useEffect(() => {
    // axios
    //   .get("/api/cart-items?expand=product")
    //   .then((response) => setCartItems(response.data))
    //   .catch((error) => console.error("Error fetching cart items:", error));

 
    loadCart();
  }, []);

  return (
    <Routes>
      <Route index element={<HomePage cart={cartItems} loadCart={loadCart} />} />
      <Route path="/checkout" element={<CheckoutPage cart={cartItems} loadCart={loadCart} />} />
      <Route path="/orders" element={<OrdersPage cart={cartItems} />} />
      <Route path="/tracking" element={<TrackingPage />} />
    </Routes>
  );
}

export default App;
