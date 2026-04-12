import axios from "axios";
import { Header } from "../../components/Header";
import "./HomePage.css";
// import { products } from "../../starting-pages/data/products";
import { useEffect, useState } from "react";
// import { formatMoney } from "../../utils/money";
import { ProductsGrid } from "./ProductsGrid";

export function HomePage({ cart, loadCart }) {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    // fetch("http://localhost:3000/api/products")
    //   .then((response) => response.json())
    //   .then((data) => setProducts(data));

    // axios
    //   .get("/api/products")
    //   .then((response) => setProducts(response.data))
    //   .catch((error) => console.error("Error fetching products:", error));
    async function fetchProducts() {
      try {
        const response = await axios.get("/api/products");
        setProducts(response.data);
      } catch (error) {
        console.error("Error fetching products:", error);
      }
    }
    fetchProducts();
  }, []);

  return (
    <>
      <Header cart={cart} />
      <div className="home-page">
        <ProductsGrid products={products} loadCart={loadCart} />
      </div>
    </>
  );
}
