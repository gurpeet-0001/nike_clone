//? Libraries and hooks imports
import { useContext, useEffect } from "react";
import "animate.css";
import AOS from "aos";
import "aos/dist/aos.css";
AOS.init({
  duration: 1000,
  once: false,
});

//? Local imports
import { Nav } from "./components";

import { Home } from "./sections/Home";
import { Route, Routes } from "react-router-dom";
import About from "./sections/aboutUs";

import Footer from "./sections/Footer";
import SignIn from "./components/SignIn/signin";
import SignUp from "./components/signup/signup";
import Contact from "./components/Contact";
import Product from "./components/Product";
import { authContext } from "./context/authContext";
import AdminNavbar from "./components/AdminNav";
import AddCategory from "./components/admin/category/addCategory";
import EditCategory from "./components/admin/category/editCategory";
import AddProduct from "./components/admin/product/addProduct";
import EditProducts from "./components/admin/product/editProduct";
import UsersTable from "./components/admin/Users";
import Cart from "./components/Cart";
import Profile from "./components/profile";
import Checkout from "./components/order";
import MyOrders from "./components/myOrders";
import AdminPay from "./components/adminPayment";
import AdminOrder from "./components/adminOrder";

// import Profile from "./components/profile";

const App = () => {
  const {type} = useContext(authContext)

  return (
    <>
    {
      type ? type === "admin" ? <AdminNavbar/> : <Nav /> : <Nav />
    }
    
    <Routes>
      <Route path="/" element={<Home/>}/>
      <Route path="/profile" element={<Profile/>}/>
      <Route path="/order" element={<Checkout/>}/>
      <Route path="/about" element={<About/>}/>
      <Route path="/signin" element={<SignIn/>}/>
      <Route path="/signup" element={<SignUp/>}/>
      <Route path='/contact' element={<Contact/>}/>
      <Route path="/Product" element={<Product/>}/>
      <Route path="/Cart" element={<Cart/>}/>
      <Route path="/AddCategory" element={<AddCategory/>}/>
      <Route path="/EditCategory" element={<EditCategory/>}/>
      <Route path="/AddProduct" element={<AddProduct/>}/>
      <Route path="/EditProduct" element={<EditProducts/>}/>
      <Route path="/Users" element={<UsersTable/>}/>
      <Route path="/EditProducts" element={<EditProducts/>}/>
      <Route path="/MyOrders" element={<MyOrders/>}/>
      <Route path="/AdminPay" element={<AdminPay/>}/>
      <Route path="/AdminOrder" element={<AdminOrder/>}/>
     
    </Routes>
    <section className="bg-black padding-x padding-t pb-8">
        <Footer />
      </section>
    
    
    </>
  );
};

export default App;
