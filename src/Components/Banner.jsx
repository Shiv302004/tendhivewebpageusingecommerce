import React from "react";
import Carousel from "react-bootstrap/Carousel";
import Cards from "./Cards";
import image from "../assets/image.png";
import About from "./About";

const Banner = () => {
  return (
    <>
      {/* Push content below fixed navbar */}
      <div style={{ paddingTop: "100px" }}>
        <Carousel style={{ width: "70%", margin: "0 auto" }}>
          <Carousel.Item>
            <img
              src={image}
              alt=""
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <img
              src="https://images-eu.ssl-images-amazon.com/images/G/31/INSLGW/af_pc_1x._CB792409181_.jpg"
              alt=""
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <img
              src="https://images-eu.ssl-images-amazon.com/images/G/31/img21/MA2025/GW/BAU/Unrec/PC/934044814._CB551384116_.jpg"
              alt=""
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>

          <Carousel.Item>
            <img
              src="https://images-eu.ssl-images-amazon.com/images/G/31/CookwareDining/tdhruvko/GW/BAU/Feb26/1_GW-Hero-Pc-HDFC-KOTAK-ONE-YES-Bank._CB787666247_.jpg"
              alt=""
              className="d-block w-100"
              style={{ height: "400px", objectFit: "cover" }}
            />
          </Carousel.Item>
        </Carousel>
      </div>

      <Cards />
      <About />
    </>
  );
};

export default Banner;
