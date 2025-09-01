import {Link, Outlet} from "react-router-dom"
import MyButton from "./Mybutton";

function Navbar() {
  return (
    <>
     <nav className="navbar navbar-expand-lg navbar-dark bg-dark ">
      <div className="container-fluid">
   {/* navbar brand */}
        <a className="navbar-brand" href="/">MyShop</a>

        
        <ul className="navbar-nav">
          <li className="nav-item">
            <Link to="/" className="nav-link active" >Home</Link>
          </li>
          <li className="nav-item">
            <Link to="/on-sales" className="nav-link " >On Sales</Link>
          </li>
          <li className="nav-item">
           <Link to="/products" className="nav-link ">Products</Link>
          </li>
          {/* <li className="nav-item">
           <Link to="/orders" className="nav-link ">Orders</Link>
          </li> */}
          <li className="nav-item">
            <Link to="/contactus" className="nav-link ">Contact US</Link>
          </li>
         <li className="nav-item">
          <Link to="/login" className=" btn btn-primary px-4 text-white">Login</Link>
         </li>
        </ul>
      </div>
    </nav>

     <Outlet></Outlet>
   </>
  );
}

export default Navbar;
