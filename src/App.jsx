


import { Routes, Route, Link } from "react-router-dom"
import Products from "./Products";
import Contactus from "./Contactus";
import Onsales from "./Onsales";
import Orders from "./Orders";
import Home from "./Home";
import Navbar from "./Navbar";
import Footer from "./Footer";
import Login from "./Login";
import Pagenotfound from "./Pagenotfound";
import Signup from "./Signup"
// 
function App() {
    return (
        <>


            <Routes>
                <Route element={<Navbar />}>
                    <Route path="/" element={<Home />} />
                    <Route path="/on-sales" element={<Onsales />} />
                    <Route path="/products" element={<Products />} />
                    <Route path="/orders" element={<Orders />} />
                    <Route path="/contactus" element={<Contactus />} />
                    
                </Route>

                <Route path="/login" element={<Login />} />
                <Route path="/signup" element={<Signup />} />
                <Route path="/*" element={<Pagenotfound />} />

            </Routes>
        </>
    )


}

export default App;