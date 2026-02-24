import React, { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Card from "react-bootstrap/Card";
import cartempty from "../assets/cartempty.jpg";

const Cart = () => {
  const [cart, setCart] = useState([]);

  useEffect(() => {
    const data = JSON.parse(localStorage.getItem("cartItems")) || [];
    const updatedData = data.map((item) => ({
      ...item,
      quantity: item.quantity || 1,
    }));
    setCart(updatedData);
    localStorage.setItem("cartItems", JSON.stringify(updatedData));
  }, []);

  const removeFromCart = (id) => {
    const newCart = cart.filter((item) => item.id !== id);
    setCart(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage"));
  };

  const increaseQty = (id) => {
    const newCart = cart.map((item) =>
      item.id === id
        ? { ...item, quantity: item.quantity + 1 }
        : item
    );
    setCart(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage"));
  };

  const decreaseQty = (id) => {
    const newCart = cart.map((item) =>
      item.id === id && item.quantity > 1
        ? { ...item, quantity: item.quantity - 1 }
        : item
    );
    setCart(newCart);
    localStorage.setItem("cartItems", JSON.stringify(newCart));
    window.dispatchEvent(new Event("storage"));
  };

  const totalPrice = cart.reduce(
    (total, item) => total + item.price * item.quantity,
    0
  );

  const deliveryCharge = totalPrice > 1000 ? 0 : 50;
  const gst = totalPrice * 0.18;
  const finalAmount = totalPrice + gst + deliveryCharge;

  return (
    <div className="container mt-4">
      <br /><br /><br />
      <h2 className="text-center mb-4">🛒 Your Cart</h2>

      {cart.length === 0 ? (
        <div className="text-center">
          <img src={cartempty} alt="Empty Cart" width="250" />
        </div>
      ) : (
        <>
          <div className="row">
            {cart.map((item) => (
              <div key={item.id} className="col-md-4 mb-4">
                <Card className="h-100 position-relative">
                  <Button
                    variant="danger"
                    size="sm"
                    className="position-absolute top-0 end-0 m-2"
                    onClick={() => removeFromCart(item.id)}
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

                    <div className="d-flex justify-content-center gap-2 mb-2">
                      <Button size="sm" onClick={() => decreaseQty(item.id)}>
                        −
                      </Button>
                      <span>{item.quantity}</span>
                      <Button size="sm" onClick={() => increaseQty(item.id)}>
                        +
                      </Button>
                    </div>
                  </Card.Body>
                </Card>
              </div>
            ))}
          </div>

          <div className="text-end mt-4">
            <p>Subtotal: ₹ {totalPrice.toFixed(2)}</p>
            <p>GST (18%): ₹ {gst.toFixed(2)}</p>
            <p>Delivery: ₹ {deliveryCharge}</p>
            <hr />
            <h4>Final Amount: ₹ {finalAmount.toFixed(2)}</h4>
          </div>
        </>
      )}
    </div>
  );
};

export default Cart;
