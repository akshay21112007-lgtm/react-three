
import { useState, useEffect, useMemo } from "react";

function ProductList() {
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("All");

  const products = [
    {
      name: "laptop",
      category: "electronics",
      price: 50000,
    },
    {
      name: "phone",
      category: "tech",
      price: 20000,
    },
    {
      name: "headphone",
      category: "wireless headphones",
      price: 5000,
    },
    {
      name: "keyboard",
      category: "typing",
      price: 2000,
    },
    {
      name: "TV",
      category: "entertainment",
      price: 5000,
    }
  ];

  useEffect(() => {
    console.log("Search or category changed");
  }, [search, category]);

  const filteredProducts = useMemo(() => {
    return products.filter((product) => {
      const matchesSearch =
        product.name
          .toLowerCase()
          .includes(search.toLowerCase());

      const matchesCategory =
        category === "All" ||
        product.category === category;

      return matchesSearch && matchesCategory;
    });
  }, [search, category]);

  return (
    <div className="container">

      <input
        type="text"
        placeholder="Search products..."
        value={search}
        onChange={(e) => setSearch(e.target.value)}
      />

      <select
        value={category}
        onChange={(e) => setCategory(e.target.value)}
      >
        <option value="All">All</option>
        <option value="electronics">Electronics</option>
        <option value="tech">Tech</option>
        <option value="wireless headphones">Wireless Headphones</option>
        <option value="typing">Typing</option>
        <option value="entertainment">Entertainment</option>
      </select>

      <h3>Results: {filteredProducts.length}</h3>

      {filteredProducts.map((product) => (
        <div className="card" key={product.name}>
          <h2>{product.name}</h2>
          <p>Price: ₹{product.price}</p>
          <p>Category: {product.category}</p>
        </div>
      ))}

    </div>
  );
}

export default ProductList;

