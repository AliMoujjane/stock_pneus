import React from 'react';
import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'  ;
import Home from './pages/Home.jsx'
import AppRoutes from './route/Routesapp.jsx';
import Navbar from './components/Navbar.jsx';
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";

createRoot(document.getElementById('root')).render(

    <BrowserRouter>
      <App />
    </BrowserRouter>

  
)
