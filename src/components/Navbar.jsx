import { NavLink } from "react-router-dom";
import { useSelector } from "react-redux";

function Navbar() {
  const cartItems = useSelector((state) => state.cart.cartItems);

  const cartCount = cartItems.reduce((total, item) => total + item.quantity, 0);

  return (
    <nav className="sticky top-0 z-50 bg-black text-white px-10 py-5 flex justify-between items-center shadow-lg">
      <NavLink to="/" className="text-3xl font-bold">
        E-Commerce
      </NavLink>

      <div className="flex gap-6 items-center">
        <NavLink
          to="/"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
          }
        >
          Home
        </NavLink>

        <NavLink
          to="/cart"
          className={({ isActive }) =>
            isActive ? "text-blue-400 font-bold" : "hover:text-blue-300"
          }
        >
          Cart
          <span className="ml-2 bg-red-500 text-white px-2 py-1 rounded-full text-sm">
            {cartCount}
          </span>
        </NavLink>
      </div>
    </nav>
  );
}

export default Navbar;
