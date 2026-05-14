import { useDispatch } from "react-redux";
import { addToCart } from "../features/cart/cartSlice";
import {Link} from "react-router-dom"

function ProductCard({ product }) {
  const dispatch = useDispatch();
  return (
    <div className="bg-white rounded-2xl shadow-lg p-5 flex flex-col div-hover">
      <Link to={`/product/ ${product.id}`}>
        <img
          src={product.image}
          alt={product.title}
          className="h-48 w-full object-contain "
        />
        <h2 className="font-bold text-lg mt-4 min-h-[80px]">{product.title}</h2>
      </Link>

      <p className="text-2xl font-bold text-blue-600 mt-3">${product.price}</p>
      <button
        onClick={() => dispatch(addToCart(product))}
        className="bg-black text-white  text-2xl w-full py-3 rounded-xl mt-auto test-hover"
      >
        {" "}
        Add to Cart
      </button>
    </div>
  );
}

export default ProductCard;
