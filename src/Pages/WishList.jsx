import React, { useEffect, useState } from "react";
import Card from "react-bootstrap/Card";
import Button from "react-bootstrap/Button";
import cartempty from "../assets/cartempty.jpg";

const WishList = () => {
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    const existed =
      JSON.parse(localStorage.getItem("wishlistItems")) || [];
    setWishlist(existed);
  }, []);

  const removeFromWishlist = (id) => {
    const updated = wishlist.filter((item) => item.id !== id);
    setWishlist(updated);
    localStorage.setItem("wishlistItems", JSON.stringify(updated));
    window.dispatchEvent(new Event("storage"));
  };

  const addToCart = (item) => {
    const existingCart =
      JSON.parse(localStorage.getItem("cartItems")) || [];

    const alreadyExists = existingCart.find(
      (cartItem) => cartItem.id === item.id
    );

    if (!alreadyExists) {
      const updatedCart = [
        ...existingCart,
        { ...item, quantity: 1 },
      ];

      localStorage.setItem("cartItems", JSON.stringify(updatedCart));

      const updatedWishlist = wishlist.filter(
        (w) => w.id !== item.id
      );

      setWishlist(updatedWishlist);
      localStorage.setItem(
        "wishlistItems",
        JSON.stringify(updatedWishlist)
      );

      window.dispatchEvent(new Event("storage"));
    }
  };

  return (
    <div className="container pt-5">
      <br /><br /><br />
      <h1 className="text-center mb-4">
        ❤️ Your Wishlist
      </h1>

      {wishlist.length === 0 ? (
        <div className="text-center">
          <img src={cartempty} alt="Empty" width="250" />
        </div>
      ) : (
        <div className="row">
          {wishlist.map((item) => (
            <div key={item.id} className="col-md-4 mb-4">
              <Card className="h-100 position-relative">
                <Button
                  variant="danger"
                  size="sm"
                  className="position-absolute top-0 end-0 m-2"
                  onClick={() => removeFromWishlist(item.id)}
                >
                  ✖
                </Button>

                <Card.Img
                  variant="top"
                  src={item.image}
                  style={{ height: "200px", objectFit: "contain" }}
                />

                <Card.Body className="text-center">
                  <Card.Title>{item.title}</Card.Title>
                  <h5>₹ {item.price}</h5>

                  <Button
                    variant="warning"
                    onClick={() => addToCart(item)}
                  >
                    🛒 Add to Cart
                  </Button>
                </Card.Body>
              </Card>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};

export default WishList;
