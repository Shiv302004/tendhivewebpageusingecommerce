import { useEffect, useState } from "react";
import Button from "react-bootstrap/Button";
import Container from "react-bootstrap/Container";
import Nav from "react-bootstrap/Nav";
import Navbar from "react-bootstrap/Navbar";
import { Link } from "react-router-dom";
import Dropdown from "react-bootstrap/Dropdown";
import DropdownButton from "react-bootstrap/DropdownButton";
import logo from "../assets/logo.png";

const NavBar = () => {
  const [user, setUser] = useState(null);
  const [wishlistCount, setWishlistCount] = useState(0);
  const [cartCount, setCartCount] = useState(0);

  useEffect(() => {
    const updateCounts = () => {
      setWishlistCount(
        (JSON.parse(localStorage.getItem("wishlistItems")) || []).length
      );
      setCartCount(
        (JSON.parse(localStorage.getItem("cartItems")) || []).length
      );
    };

    const userData = JSON.parse(localStorage.getItem("user"));
    setUser(userData);

    updateCounts();

    window.addEventListener("storage", updateCounts);
    return () =>
      window.removeEventListener("storage", updateCounts);
  }, []);

  const logout = () => {
    localStorage.clear();
    window.location.reload();
  };

  return (
    <Navbar expand="lg" className="bg-body-tertiary shadow-sm position-fixed top-0 w-100 z-2">
      <Container fluid>
        <Link to="/">
          <img src={logo} alt="Logo" style={{ height: "50px" }} />
        </Link>

        <Navbar.Toggle />
        <Navbar.Collapse>
          <Nav className="me-auto"></Nav>

          {user ? (
            <>
            <br /><br />
              <Nav.Link as={Link} to="/wishlist" className="position-relative">
                <bold>❤️</bold>
                {wishlistCount > 0 && (
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                    {wishlistCount}
                  </span>
                )}
              </Nav.Link>
              <br /><br />

              <Nav.Link as={Link} to="/cartlist" className="position-relative">
                🛒
                {cartCount > 0 && (
                  <span className="badge bg-danger position-absolute top-0 start-100 translate-middle">
                    {cartCount}
                  </span>
                )}
              </Nav.Link>

              <Dropdown align="end">
  <Dropdown.Toggle
    variant="light"
    id="dropdown-profile"
    className="d-flex align-items-center gap-2 rounded-pill px-3 shadow-sm border-0"
  >
    {/* Avatar Circle */}
    <div
      style={{
        width: "32px",
        height: "32px",
        borderRadius: "50%",
        background: "#764ba2",
        color: "white",
        display: "flex",
        alignItems: "center",
        justifyContent: "center",
        fontSize: "14px",
        fontWeight: "bold",
      }}
    >
      {user?.name?.charAt(0).toUpperCase()}
    </div>

    {/* Username */}
    <span className="fw-semibold text-dark">
      <h6>Profile</h6>
    </span>
  </Dropdown.Toggle>

  <Dropdown.Menu className="shadow-lg border-0 rounded-3 mt-2">
    <Dropdown.Header className="fw-bold">
      {user?.name}
    </Dropdown.Header>

    <Dropdown.Item className="text-muted">
      {user?.email}
    </Dropdown.Item>

    <Dropdown.Divider />

    <Dropdown.Item
      onClick={logout}
      className="text-danger fw-semibold"
    >
      🚪 Logout
    </Dropdown.Item>
  </Dropdown.Menu>
</Dropdown>

            </>
          ) : (
            <>
              <Button as={Link} to="/login" variant="info" className="me-2">
                Login
              </Button>
              <Button as={Link} to="/register" variant="info">
                Register
              </Button>
            </>
          )}
        </Navbar.Collapse>
      </Container>
    </Navbar>
  );
};

export default NavBar;
