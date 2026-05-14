import { useEffect, useState } from "react";
import ProductCard from "../components/ProductCard";
function Home() {
  const [products, setProducts] = useState([]);
  const [search, setSearch] = useState("");
  const [category, setCategory] = useState("all");
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
 useEffect(() => {
   fetch("https://fakestoreapi.com/products")
     .then((res) => {
       if (!res.ok) {
         throw new Error("Failed to fetch products");
       }

       return res.json();
     })

     .then((data) => {
       setProducts(data);
       setLoading(false);
     })

     .catch((error) => {
       setError(error.message);
       setLoading(false);
     });
 }, []);
  const categories = [
    "all",
    "men's clothing",
    " women's clothing",
    "jewelery",
    "electronics",
  ];

if (loading) {
  return <h1 className="text-4xl p-10">Loading...</h1>;
}

if (error) {
  return <h1 className="text-4xl p-10 text-red-500">{error}</h1>;
}

  return (
    <div className="min-h-screen bg-gray-100 p-10">
      <h1 className="font-bold text-5xl my-5 text-center">Our Products </h1>
      <input
        type="text"
        value={search}
        onChange={(e) => setSearch(e.target.value)}
        placeholder="Search a product "
        className="w-full p-4 rounded-xl mb-10 border bg-white"
      />
      <div className="flex gap-3 mb-10 flex-wrap">
        {categories.map((cat) => (
          <button
            key={cat}
            onClick={() => setCategory(cat)}
            className={`
        px-5 py-2 rounded-xl border
        ${category === cat ? "bg-black text-white" : "bg-white"}
      `}
          >
            {cat}
          </button>
        ))}
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-3">
        {products
          .filter((product) =>
            product.title.toLowerCase().includes(search.toLowerCase()),
          )
          .filter((product) =>
            category === "all" ? true : product.category === category,
          )
          .map((product) => (
            <ProductCard key={product.id} product={product} />
          ))}
      </div>
    </div>
  );
}

export default Home;
