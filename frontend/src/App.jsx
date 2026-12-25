
import { useState } from "react";
import { BrowserRouter, Routes, Route, Navigate } from "react-router-dom";
import Sidebar from "./components/Sidebar";
import Dashboard from "./pages/Dashboard";
import Products from "./pages/Products";
import "./App.css";

export default function App() {
  const [products, setProducts] = useState([
    { id: 1, name: "Wedding Lehenga", price: 4999, category: "Wedding Outfits" },
    { id: 2, name: "Casual Dress", price: 1499, category: "Casual Outfits" },
    { id: 3, name: "White Sneakers", price: 2499, category: "Footwear" },
  ]);

  return (
    <BrowserRouter>
      <div className="app">
        <Sidebar />

        <div className="main">
          <Routes>
            <Route path="/" element={<Navigate to="/dashboard" />} />

            <Route
              path="/dashboard"
              element={<Dashboard products={products} />}
            />

            <Route
              path="/products"
              element={
                <Products
                  products={products}
                  setProducts={setProducts}
                />
              }
            />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
