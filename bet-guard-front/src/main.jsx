import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import "./utilities/master.scss";

import App from './App.jsx'
import './config/api.js'
import { BrowserRouter } from "react-router-dom";


createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
