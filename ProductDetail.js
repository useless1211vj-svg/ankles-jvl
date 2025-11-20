import { useState,useEffect } from "react"
import { useParams } from "react-router-dom"
import { toast } from "react-toastify";

export default function ProductDetail({cartItems,setCartItems}) {
    const [product,setProduct] = useState(null);
    const [quantity,setQuantity] = useState(1);
    const{id} = useParams();

        useEffect(() => {
            fetch(process.env.REACT_APP_API_URL + "/product/"+ id)
              .then(res => res.json())
              .then(data => setProduct(data.product))
              .catch(error => console.error("Error fetching products:", error));
          }, [id]);
        
          function addToCart(){
            const itemExist = cartItems.find(item => item.product._id === product._id);
            if(!itemExist){
            const newItem ={product, quantity};
            setCartItems((state) => [...state, newItem]);
            toast.success("Item added to cart");
            }
            
          }

          function increaseQuantity(){
            if(quantity < product.stock){
                setQuantity((quantity) => quantity + 1);
            }
        }

            function decreaseQuantity(){
            if(quantity > 1){
                setQuantity((quantity) => quantity - 1);
            }
        }


    return product && <div className="container container-fluid">
        <div className="row f-flex justify-content-around">
            <div className="col-12 col-lg-5 img-fluid" id="product_image">
                <img src={product.images[0].image} alt={product.name} height="400" width="400" />
            </div>

            <div className="col-12 col-lg-5 mt-5">
                <h3>{product.name}</h3>
                <p id="product_id">{product._id}</p>

                <hr />

                <div className="rating-outer">
                    <div className="rating-inner" style={{width: `${product.ratings/5*100}%`}}></div>
                </div>
           
                <hr />
                <div id="discont_price_section"> 
                    <p>Discount% : </p>
                    <p id="product_oldprice"> ₹ {product.old_price}</p>
                </div>
                
                <hr />

                <div id="product_price">
                    <p>Price : ₹ {product.price} </p>
                </div>
                <div className="stockCounter d-inline">
                    <span className="btn btn-danger minus" onClick={decreaseQuantity}>-</span>

                    <input type="number" className="form-control count d-inline" value={quantity} readOnly />

                    <span className="btn btn-primary plus" onClick={increaseQuantity}>+</span>
                </div>
                 <button type="button" onClick={addToCart} disabled={product.stock === 0} id="cart_btn" className="btn btn-primary d-inline ml-4 ms-2">Add to Cart</button>

                <hr />

                <p>Status: <span id="stock_status" className={product.stock > 0 ?"text-success":"text-danger"}>{product.stock > 0 ?"Stock Avaiable" : "Out of Stock"}</span></p>

                <hr />

                <h4 className="mt-2">Description:</h4>
                <p>{product.description}</p>
               < hr/>
                <p id="product_seller mb-3">Sold by: <strong>{product.seller}</strong></p>
				
                <div className="rating w-50"></div>
						
            </div>

        </div>

    </div>
    
}