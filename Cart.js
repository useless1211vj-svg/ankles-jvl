   import { Fragment } from "react/jsx-runtime";
    import { Link } from "react-router-dom";
    import { useState } from "react";
    import { toast } from "react-toastify";

    export default function Cart({ cartItems, setCartItems }) {

        function increaseQuantity(item){
            if(item.quantity === item.product.stock){
                return
            }
          const updatedItems =  cartItems.map(cartItem => {
                if(cartItem.product._id === item.product._id){
                    cartItem.quantity ++;
                }
                return cartItem;
            });
            setCartItems(updatedItems);
        }

            function decreaseQuantity(item){
            if(item.quantity === 1){
                return
            }   
            const updatedItems =  cartItems.map(cartItem => {  
                if(cartItem.product._id === item.product._id){
                    cartItem.quantity --;
                } 
                return cartItem;
            });
            setCartItems(updatedItems);
        }

        function deleteItem(item){
            const updatedItems = cartItems.filter(cartItem => cartItem.product._id !== item.product._id);
            setCartItems(updatedItems);

        }

        const[complete,setComplete] = useState(false);
       function placeOrderHandler() {
    fetch(process.env.REACT_APP_API_URL + "/order", {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
        },
        body: JSON.stringify({
            cartItems: cartItems,   // ✅ FIXED
        })
    })
    .then((res) => {
        setCartItems([]);
        setComplete(true);
        toast.success("Order placed successfully");
    });
}




    return cartItems.length > 0 ?<Fragment>
            <div className="container container-fluid">
                    <h2 id="cart_heading">
                        Your Cart: <b>{cartItems.length}</b>
                    </h2>

                    <div className="row d-flex justify-content-between">
                        <div className="col-12 col-lg-8">
                        {cartItems.map((item) => (
                            <Fragment key={item.product._id}>
                            <hr />

                            <div className="cart-item">
                                <div className="row">

                                <div className="col-4 col-lg-3">
                                <img
                                    src={fixImagePath(item.product?.images?.[0]?.image)}
                                    alt={item.product?.name}
                                    className="card-img-top"
                                />

                                </div>

                                <div className="col-5 col-lg-3">
                                    <Link to={`/product/${item.product._id}`}>
                                    {item.product.name}     {/* FIXED */}
                                    </Link>
                                </div>

                                <div className="col-4 col-lg-2 mt-4 mt-lg-0">
                                    <p id="card_item_price">${item.product.price}</p>
                                </div>

                                <div className="col-4 col-lg-3 mt-4 mt-lg-0">
                                    <div className="stockCounter d-inline">
                                    <span className="btn btn-danger minus"  onClick={() => decreaseQuantity(item)}>-</span>

                                    <input
                                        type="number"
                                        className="form-control count d-inline"
                                        value={item.quantity}
                                        readOnly
                                    />

                                    <span className="btn btn-primary plus" onClick={() => increaseQuantity(item)}>+</span>
                                    </div>
                                </div>

                                <div className="col-4 col-lg-1 mt-4 mt-lg-0">
                                    <i
                                    id="delete_cart_item"
                                    className="fa fa-trash btn btn-danger"
                                    onClick={() => deleteItem(item)}
                                    ></i>
                                </div>

                                </div>
                            </div>
                            </Fragment>
                        ))}
                        </div>

                        <div className="col-12 col-lg-3 my-4">
                        <div id="order_summary">
                            <h4>Order Summary</h4>
                            <hr />
                            <p>
                            Subtotal:{" "}
                            <span className="order-summary-values">
                                {cartItems.reduce((acc,item) => (acc + item.quantity),0)} (Units)
                            </span>
                            </p>
                            <p>
                            Est. total:{" "}
                            <span className="order-summary-values">
                                ₹{cartItems.reduce((acc, item) => acc + item.product.price * item.quantity, 0)}
                            </span>
                            </p>

                            <hr />
                            <button id="checkout_btn" className="btn btn-primary " onClick={placeOrderHandler}>
                            Place Order
                            </button>
                        </div>
                        </div>
                    </div>
                    </div>
             </Fragment> : 
             (!complete ? <h2 id="cart_heading">Your cart is empty</h2>:
             <Fragment>
                <h2 id="cart_heading">Order Complete!</h2>
                <p id="cart_complete">Your order has been placed successfully </p>
            </Fragment>  )
             
        
    }

    function fixImagePath(path) {
        return path.replace("C:\\fakepath\\", "/images/");
    }