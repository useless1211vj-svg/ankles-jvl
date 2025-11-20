import { Fragment } from "react/jsx-runtime";
import ProductCard from "../components/ProductCard";
import { useEffect, useState } from "react";
import { useSearchParams } from "react-router-dom";

export default function Home() {
  const [Products, setProducts] = useState([]);
  const [searchParams,setSearchParams] = useSearchParams();
  
  useEffect(() => {
    fetch(process.env.REACT_APP_API_URL + "/products?"+searchParams.toString())
      .then(res => res.json())
      .then(data => setProducts(data.products || data || []))
      .catch(error => console.error("Error fetching products:", error));
  }, [searchParams]);

  

  return (
    <Fragment>
      <h1 id="products_heading">Polished Ankles</h1>

      <section id="products" className="container mt-5">
        <div className="row">
          {Products.map(product => (
            <ProductCard 
              key={product.id || product._id || product.name} 
              product={product} 
            />
          ))}
        </div>
      </section>
    </Fragment>
  );
}
