import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import Form from "react-bootstrap/Form";
import { useNavigate } from "react-router-dom";
import ShimmerEffectCards from "./ShimmerEffectCards";
import pagenotfound from "../assets/pagenotfound.jpeg";

const Cards = () => {
const [products, setProducts] = useState([]);
const [category, setCategory] = useState("all");
const [search, setSearch] = useState("");
const [wishlist, setWishlist] = useState([]);
const navigate = useNavigate();

  
  useEffect(() => {
    fetch("https://fakestoreapi.com/products")
      .then((res) => res.json())
      .then((result) => setProducts(result))
      .catch((err) => console.error(err));
  }, []);

  // Load wishlist from localStorage
  useEffect(() => {
    const existed =
      JSON.parse(localStorage.getItem("wishlistItems")) || [];
    setWishlist(existed);
  }, []);

  // Add or Remove product from wishlist
  const toggleWishlist = (product) => {
    let existed = [...wishlist];

    const alreadyExists = existed.some(
      (item) => item.id === product.id
    );

    if (alreadyExists) {
      // Remove from wishlist
      existed = existed.filter(
        (item) => item.id !== product.id
      );
    } else {
      // Add to wishlist
      existed.push(product);
    }

    setWishlist(existed);
    localStorage.setItem("wishlistItems", JSON.stringify(existed));
  };

  // Add product to cart
  const addToCart = (product) => {
    let cart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      // Increase quantity if already in cart
      existing.quantity += 1;
    } else {
      // Add new product with quantity 1
      cart.push({
        ...product,
        price: product.price * 83, // Convert USD to INR
        quantity: 1,
      });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  // Get unique categories
  const filteredCategory = [...new Set(products.map((p) => p.category))];

  // Filter products based on search + category
  const filteredData = products.filter((product) => {
    const searchText = search.trim().toLowerCase();

    const matchesSearch =
      product.title.toLowerCase().includes(searchText) ||
      product.category.toLowerCase().includes(searchText) ||
      product.description.toLowerCase().includes(searchText);

    const matchesCategory =
      category === "all" || product.category === category;

    return matchesSearch && matchesCategory;
  });

  return (
    <div className="container mt-5">

      {/* Show shimmer effect while loading */}
      {products.length === 0 ? (
        <ShimmerEffectCards />
      ) : (
        <>
          {/*  Search + Filter Section */}
          <div className="search-filter-bar mb-4 d-flex gap-3">

            {/* Category Dropdown */}
            <select
              className="form-select w-25"
              value={category}
              onChange={(e) => setCategory(e.target.value)}
            >
              <option value="all">All categories</option>
              {filteredCategory.map((cat) => (
                <option key={cat} value={cat}>
                  {cat}
                </option>
              ))}
            </select>

            {/* Search Input */}
            <Form className="flex-grow-1">
              <Form.Control
                type="search"
                placeholder="Search products..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
              />
            </Form>
          </div>

          {/* Product Cards */}
          {filteredData.length > 0 ? (
            <div className="d-flex flex-wrap gap-4 justify-content-center">
              {filteredData.map((product) => (
                <Card
                  key={product.id}
                  style={{ width: "20rem", position: "relative" }}
                >

                  {/* Wishlist Heart Icon */}
                  <span
                    onClick={() => toggleWishlist(product)}
                    style={{
                      position: "absolute",
                      top: 10,
                      right: 10,
                      cursor: "pointer",
                      fontSize: "24px",
                      color: wishlist.some(
                        (item) => item.id === product.id
                      )
                        ? "red"
                        : "grey",
                    }}
                  >
                    {wishlist.some(
                      (item) => item.id === product.id
                    )
                      ? "❤️"
                      : "🤍"}
                  </span>

                  {/* Product Image */}
                  <Card.Img
                    variant="top"
                    src={product.image}
                    className="w-50 h-50 object-fit-contain d-block mx-auto mt-3"
                  />

                  <Card.Body>
                    <Card.Title className="text-truncate">
                      {product.title}
                    </Card.Title>

                    <Card.Text>
                      {product.description.slice(0, 60)}...
                    </Card.Text>

                    {/* Buttons Section */}
                    <div className="d-flex gap-2">

                      {/* Add to Cart Button */}
                      <Button
                        variant="warning"
                        onClick={() => addToCart(product)}
                      >
                        Add to Cart
                      </Button>

                      {/* Navigate to Details Page */}
                      <Button
                        variant="success"
                        onClick={() =>
                          navigate("/details", { state: product })
                        }
                      >
                        More Details
                      </Button>

                    </div>
                  </Card.Body>
                </Card>
              ))}
            </div>
          ) : (
            // Show image if no products found
            <img
              src={pagenotfound}
              alt="No Products Found"
              className="d-block m-auto"
              style={{ width: "250px", height: "250px" }}
            />
          )}
        </>
      )}
    </div>
  );
};

export default Cards;
