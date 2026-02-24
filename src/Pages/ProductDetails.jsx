import { useLocation, useNavigate } from "react-router-dom";
import Button from "react-bootstrap/Button";

const ProductDetails = () => {

  // Get product data passed from Cards page
  const { state: product } = useLocation();

  const navigate = useNavigate();

  // If no product is passed
  if (!product) return <h2>Product not found</h2>;

  // Check stock using rating count
  const inStock = (product.rating?.count || 0) > 0;

  //  Add product to cart
  const handleAddToCart = () => {

    let cart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const existing = cart.find(
      (item) => item.id === product.id
    );

    if (existing) {
      // Increase quantity
      existing.quantity += 1;
    } else {
      // Add new product
      cart.push({
        ...product,
        price: product.price * 83, // Convert to INR
        quantity: 1,
      });
    }

    localStorage.setItem("cartItems", JSON.stringify(cart));
    alert("Added to cart 🛒");
  };

  //  Buy Now → Add + Redirect to cart
  const handleBuyNow = () => {
    handleAddToCart();
    navigate("/cart");
  };

  return (
    <div className="product-details-container">
      <div className="product-details-card">

        {/* Product Image */}
        <div className="image-wrapper">
          <img
            src={product.image}
            alt={product.title}
            className="product-image"
          />

          {/* Stock Badge */}
          <span className={`stock-badge ${inStock ? "in" : "out"}`}>
            {inStock ? "In Stock" : "Out of Stock"}
          </span>
        </div>

        <div className="product-info">

          {/* Product Title */}
          <h2>{product.title}</h2>

          {/* Rating */}
          <p>
            ⭐ {product.rating?.rate || 0} (
            {product.rating?.count || 0} reviews)
          </p>

          {/* Description */}
          <p>{product.description}</p>

          {/* Category */}
          <p>
            Category: <b>{product.category}</b>
          </p>

          {/* Price */}
          <h3>₹ {(product.price * 83).toFixed(2)}</h3>

          {/* Buttons */}
          <div className="d-flex gap-3 mt-3">

            <Button
              variant="warning"
              disabled={!inStock}
              onClick={handleAddToCart}
            >
              Add to Cart
            </Button>

            <Button
              variant="success"
              disabled={!inStock}
              onClick={handleBuyNow}
            >
              Buy Now
            </Button>

            <Button
              variant="secondary"
              onClick={() => navigate("/")}
            >
              Back
            </Button>

          </div>
        </div>
      </div>
    </div>
  );
};

export default ProductDetails;
