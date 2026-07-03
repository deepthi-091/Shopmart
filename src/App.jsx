import {Routes,Route} from "react-router-dom"
import Productdetailpage from "./pages/Prooductdetailpage"
import './App.css'
import Products from "./pages/Products"
function App() {
  

  return (
    <>
     <Routes>
      <Route path="/" element={<Products/>}/>
      <Route path="/products/:id" element={<Productdetailpage />}/>
     </Routes>
    </>
  )
}

export default App
