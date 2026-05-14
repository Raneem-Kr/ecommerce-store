import { useParams } from "react-router-dom";
import { useEffect, useState } from "react";
import {useDispatch} from "react-redux";
import {addToCart} from "../features/cart/cartSlice";
import Loading from "../components/Loading";

function ProductDetails() {
  const { id } = useParams();
  const [product, setProduct] = useState(null);
  const dispatch = useDispatch();
  useEffect(() => {
    fetch(`https://fakestoreapi.com/products/${id}`)
      .then((res) => res.json())
      .then((data) => setProduct(data));
  }, [id]);
  if (!product) {
    return <Loading/>;
  }

  return (
    <div className="p-10 grid md:grid-cols-2 gap-10">
      <div className="bg-white p-10 rounded-2xl">
        <img
          src={product.image}
          alt={product.titel}
          className="h-96 mx-auto object-contain "
        />
      </div>
      <div className="mt-10 pt-5 ">
        <h1 className="text-4xl font-bold my-10">{product.title}</h1>
        <p className="text-2xl text-blue-600 font-bold mb-5">
          ${product.price}
        </p>
        <p>{product.description}</p>
        <button onClick = {()=> dispatch(addToCart(product))} className="bg-black text-white px-8 py-4 rounded-xl test-hover mt-10"> Add to Cart</button>
      </div>
    </div>
  );
}

export default ProductDetails;
