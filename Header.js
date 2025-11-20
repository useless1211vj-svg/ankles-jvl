import Search from "./Search";
import { Link } from "react-router-dom";

export default function Header({cartItems}) {
    return <nav className="navbar row">
        <div className="col-12 col-md-3">
          <div className="navbar-brand">
            <Link to="/">
            <img width="150px" src="/image/logo.png" alt="JVL Cart Logo" /></Link>
          </div>
        </div>

        <div className="col-12 col-md-6 mt-2 mt-md-0"><Search/></div>

        <div className="col-12 col-md-3 mt-4 mt-md-0 text-center">
          <Link to="/cart">
            <i className="fa fa-shopping-cart " id="cart_icon">
              <span id="cart" className="ml-3">Cart</span>
          <span className="ml-1" id="cart_count">{cartItems.length}</span>
          </i>
          </Link>
          
        </div>
      </nav>
}