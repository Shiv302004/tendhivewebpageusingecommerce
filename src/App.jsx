
import "bootstrap/dist/css/bootstrap.min.css";
import { BrowserRouter, Routes, Route } from "react-router-dom";

import NavBar from "./Components/NavBar";
import Banner from "./Components/Banner";
import About from "./Components/About";
import ProductDetails from "./Pages/ProductDetails";
import Register from "./Pages/Register";
import Login from "./Pages/Login";
import MainLayout from "./Layout/MainLayout"
import WishList from "./Pages/WishList";
import Cart from "./Pages/Cart";

const App = () => {
  // const [search, setSearch] = useState("");
  return (
    // // <BrowserRouter>
    // //   <NavBar search={search} setSearch={setSearch}/>

    //   {/* <Routes> 
    //     <Route path="/" element={<Banner search={search} />} />
    //     <Route path="/about" element={<About />} />
    //     <Route path="/details" element={<ProductDetails />} />
    //     <Route path="/register" element={<Register />} />
    //     <Route path="/login" element={<Login />} />
    //   </Routes>
    // </BrowserRouter> */}
    <BrowserRouter>
      <Routes>

        {/* Layout Wrapper */}
        <Route element={<MainLayout />}>
          <Route path="/" element={<Banner />} />
          <Route path="/details" element={<ProductDetails/>}/>
          <Route path="/wishlist" element={<WishList/>}/>
          <Route path="/cartlist" element={<Cart/>}/>
        </Route>

        {/* Other Pages */}
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} /> {/* ✅ Fixed */}

      </Routes>
    </BrowserRouter>
  
  );
};

export default App;
