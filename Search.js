import { useState } from "react"
import { useNavigate } from "react-router-dom";

export default function Search() {

    const [keyword,setKeyword]=useState("");
    const navigate = useNavigate();

    const searchHandler=(e)=>{
        navigate(`/search?keyword=${keyword}`);
    }
      
    return <div className="input-group">
                <input
                type="text"
                id="search_field"
                onChange={(e) => setKeyword(e.target.value)}
                onBlur={searchHandler}
                className="form-control"
                placeholder="Enter Product Name ..."
                />
            <div className="input-group-append">
              <button onClick={searchHandler} id="search_btn" className="btn">Search</button>
            </div>
          </div>
        
}