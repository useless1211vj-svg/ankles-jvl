import {Link} from "react-router-dom";



// ✅ FIX the image path (remove "frontend/public")
function fixImagePath(img) {
  if (!img) return "/default.png";
  return img.replace("frontend/public", "");
}

export default function ProductCard({ product }) {
  return (
    <div className="col-sm-12 col-md-6 col-lg-3 my-3">
      <div className="card p-3 rounded">

        {/* Product Image */}
        <img
          src={fixImagePath(product?.images?.[0]?.image)}
          alt={product?.name}
          className="card-img-top"
        />

        {/* Product Body */}
        <div className="card-body d-flex flex-column">
          <h5 className="card-title">
            < Link to={"/product/"+ product._id}>
              {product.name}
            </Link>
          </h5>

          <div className="ratings mt-auto">
            <div className="rating-outer">
              <div className="rating-inner" style={{width: `${product.ratings/5*100}%`}}></div>
            </div>
          </div>

          <p className="card-text">Price : ₹ {product.price}</p>

          <Link to={"/product/"+ product._id} id="view_btn" className="btn btn-block">
            View Details
          </Link>
        </div>

      </div>
    </div>
  );
}
