
import "../styles/Productcard.css"
import {useNavigate} from "react-router-dom"
export default function ProductCard({product}){
  const navigate = useNavigate();
  const handleViewDetails =(product) =>{
    navigate(`/products/${product.id}`);
  }
 
    return(
        <div className="productcard">
          
          <div className="imageContainer">
             <img className="image" src={product.images[0]} alt={product.title} /> 
          </div>
            <div>
              <p>{product.title}</p>
              <p>{product.price}</p>
            </div>
      
               <button onClick={() => handleViewDetails(product)}>
          View 
        </button>
          
        </div>
    )
}


