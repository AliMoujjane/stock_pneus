import { BrowserRouter, Routes, Route, useNavigate } from "react-router-dom";
import Home from "../pages/Home";
import Productlist from "../pages/product/ProductList";
import Productformpage from "../pages/product/ProductFormPage";
import Productdetailpage from "../pages/product/ProductDetailpage";
import ProductEditpage from "../pages/product/ProductEditpage";


import Layout from "../pages/layoutNav";
import Varaintlist from "../pages/Variant/VariantList";
import Variantdetailpage from "../pages/Variant/VariantDetailPage";
import Varaintformpage from "../pages/Variant/VariantFormPage";
import VariantEditpage from "../pages/Variant/VariantEditpage";

import Loginpage from "../pages/auth/Loginpage";
import ProtectedRoute from "../components/ProtectedRoute";
import Registerpage from "../pages/auth/Registerpage";
import Navbar from "../components/Navbar";
import Dashboard from "../pages/DashPage";


export default function AppRoutes() {

    
  return (

    <Routes>
      <Route path="/login" element={<Loginpage />} />

      <Route path="/register" element={<Registerpage />} />





      <Route element={<ProtectedRoute />}>
        <Route element={<Layout />}>


          <Route path="/home" element={<Home />} />
          <Route path="/stock" element={<Dashboard />} />
          {/* Product */}
          <Route path="/products" element={<Productlist />} />
          <Route path="/addproduct" element={<Productformpage />} />
          <Route path="/editproduct/:id" element={<ProductEditpage />} />
          <Route path="/products/:id" element={<Productdetailpage />} />


          {/* Variant */}
          <Route path="/variant" element={<Varaintlist />} />
          <Route path="/variant/:id" element={<Variantdetailpage />} />
          <Route path="/addvaraint" element={<Varaintformpage />} />
          <Route path="/editvariant/:id" element={<VariantEditpage />} />
        </Route>
      </Route>
    </Routes>

  )
}