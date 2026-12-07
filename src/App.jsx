
import { BrowserRouter, Routes, Route} from 'react-router'
import './App.css'
import RouteLayout from './component/common/RouteLayout'
import Home from './component/pages/Home'
import Contact from './component/pages/Contact'
import About from './component/pages/About'
import ProductCard from './component/pages/ProductCard'
import Login from './component/pages/Login'
import Error404 from './component/pages/Error404'
import ProductDetails from './component/pages/ProductDetails'
import ProductApi from './component/pages/ProductApi'

function App() {
  return (
    <>
      <BrowserRouter>
      <Routes>
        <Route element = {<RouteLayout/>}>
          <Route path="/" element={<Home/>}></Route>
          <Route path="/Contact" element={<Contact/>}></Route>
          <Route path="/About" element={<About/>}></Route>
          <Route path="/Product" element={<ProductCard/>}></Route>
          <Route path="/Product/:pid" element={<ProductDetails/>}></Route>
          <Route path="/ProductAPI" element={<ProductApi/>}></Route>
          <Route path="*" element={<Error404/>}></Route>
        </Route>
        <Route path="/Login" element={<Login/>}></Route>
      </Routes>
      </BrowserRouter>
    </>
  )
}

export default App
