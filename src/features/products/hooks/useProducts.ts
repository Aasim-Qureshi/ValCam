import { useEffect, useState } from "react";
import { getProducts } from "../services/products.api";

export function useProducts() {
  const [products, setProducts] = useState([]);

  useEffect(() => {
    getProducts().then(setProducts);
  }, []);

  return { products };
}
