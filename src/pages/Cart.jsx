import {useSelector, useDispatch} from "react-redux";
import { increaseQuantity, decreaseQuantity, removeFromCart, clearCart } from "../features/cart/cartSlice";
import {useEffect} from "react";
function Cart() {
    const cartItems = useSelector((state) => state.cart.cartItems);
    const totalPrice = cartItems.reduce((total, item) => total + item.price *item.quantity, 0);
    useEffect(()=> {
        localStorage.setItem("cartItems", JSON.stringify(cartItems));
    }, [cartItems]);
     const dispatch = useDispatch();
  return (
    <div className="p-10">
      <h1 className="text-4xl font-bold mb-10">Cart</h1>
      {cartItems.length === 0 ? (
        <p> Your cart is empty</p>
      ) : (
        <>
          {cartItems.map((item) => (
           
            <div
              key={item.id}
              className="flex items-center gap-5 border-b py-5"
            >
              <img
                src={item.image}
                alt={item.title}
                className="w-24 h-24 object-contain"
              />

              <div>
                <h2 className="font-bold"> {item.title}</h2>
                <p>${item.price}</p>
               <div className="flex items-center gap-3 mt-3">
  <button
    onClick={() => dispatch(decreaseQuantity(item.id))}
    className="bg-red-500 text-white px-3 py-1 rounded"
  >
    -
  </button>

  <span className="font-bold">
    {item.quantity}
  </span>

  <button
    onClick={() => dispatch(increaseQuantity(item.id))}
    className="bg-green-500 text-white px-3 py-1 rounded"
  >
    +
  </button>

  <button className ="bg-black text-white px-4 py-1 rounded" onClick= {()=> dispatch(removeFromCart(item.id))}>Remove</button>
</div>
              </div>
            </div>
          ))}
          <h2 className="text-2xl font-bold mt-10">Total: ${totalPrice.toFixed(2)}</h2>
          <button onClick={()=> dispatch(clearCart())} className="bg-red-600 text-white px-6 py-3 rounded-xl mt-6"> Clear Cart</button>
        </>
      )}
    </div>
  );
}

export default Cart
