import { getProducts } from "../services/products";
import "../styles/Products.css"
import {useEffect, useState} from "react"
import ProductCard from "../components/Productcard"
export default function Products(){
    const[products,setproducts] = useState([]);
   const [searchTerm, setSearchTerm] = useState("");
   const [loading, setLoading] = useState(true);
   const [error, setError] = useState(null);
   //const [categories, setCategories] = useState([]);
   const[filtered,setFiltered] = useState(products);
    useEffect(()=>{
        const fetchproducts= async()=>{
            try{
                setLoading(true);
                const data = await getProducts();
                setproducts(data);
            }
            catch{
                setError("Failed to fetch products");
            }
            finally{
                setLoading(false);
            }
        }  
        fetchproducts();
    },[])
   
     const handleSearch = (e) => {
        setSearchTerm(e.target.value);
      };
    
      useEffect(() => {     
        const data = products.filter((product) =>
        product.title.toLowerCase().includes(searchTerm.toLowerCase())
      );
      setFiltered(data);
     },[searchTerm, products])
    
    return(
        <>
        <div className="headcontainer">
           <span> <p>Shopmart</p></span>
           <span className="right">
            <p>Catalog</p>
            <button>Cart</button>
           </span>
        </div>
        <div className="searchcontainer">
        <input type="text" 
            placeholder="Search for products" 
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
        />
        
        </div>
        {error && <p>{error}</p>}
        {loading ? <p>Loading...</p> : null}
        <div className="productcontainer">
            {filtered.length === 0 && !loading && <p>No products found.</p>}
            {filtered.map((product)=>{
                return <ProductCard key={product.id} product={product} />
            })}
        </div>
        </>
    )
}