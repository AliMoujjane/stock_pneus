import React  from "react";

import { Navigate, Outlet } from "react-router-dom";

import AppRoutes from "../route/Routesapp";

export default function ProtectedRoute() {
  
  const token = localStorage.getItem("token");
 
  

 return token ? <Outlet /> : <Navigate to="/login" />;
}