import { createRoot } from 'react-dom/client'
import "./utilities/master.scss";
import App from './App.jsx'
import "./utilities/master.scss";

createRoot(document.getElementById('root')).render(
  <BrowserRouter>
    <App />
  </BrowserRouter>
)
