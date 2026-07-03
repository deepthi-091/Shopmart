import { useEffect, useState } from "react";
import { useParams, useNavigate } from "react-router-dom";
import { getProductById } from "../services/products";
import "../styles/productdetail.css";
export default function ProductDetail(){
    const {id} = useParams();
    const navigate = useNavigate();
    const [product, setProduct] = useState(null);
    const [count, setCount] = useState(0);
    const increasecount = () => {
        setCount(count + 1);
    }
    useEffect(()=>{
        const fetchProduct = async ()=>{
            try{
                const response = await getProductById(id);
                setProduct(response);
            }catch{
                console.log("Failed to fetch product details");
            }
        }
        if(id) fetchProduct();
    },[id]);
    return (
        <>
        <h1>Product Detail Page</h1>
        <button className="btn" onClick={()=>navigate(-1)}>Back</button>
        {product && (
            <div className="productdetail">
                <div className="imageContainer">
                    <img className="image" src={product.images[0]} alt={product.title} /> 
                </div>
                <div>
                    <p>{product.title}</p>
                    <p>{product.price}</p>
                </div>
                <button onClick={()=>{increasecount}}>Add to Cart</button>
            </div>
        )}
       </>
    )
}