;
export const getProducts = async()=>{
    const response = await fetch("https://api.escuelajs.co/api/v1/products");
    return response.json();
}
export const getProductById = async(id)=>{
    const response = await fetch(`https://api.escuelajs.co/api/v1/products/${id}`);
    return response.json();
}
export const getcategories =async()=>{
    const response = await fetch("https://api.escuelajs.co/api/v1/categories");
    return response.json();
}
