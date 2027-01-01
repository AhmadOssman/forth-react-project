import React, { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import "./Css/components/loading.css";
import "./Css/components/button.css";
import "./Css/components/alerts.css";
import App from "./App.jsx";
import "./Pages/Auth/AuthOperations/Auth.css";

import "./custom.css"


import "bootstrap/dist/css/bootstrap.min.css";

import 'react-loading-skeleton/dist/skeleton.css'
import { BrowserRouter as Router } from "react-router-dom";
import MenuContext from "./Context/MenuContext.jsx";
import WindowContext from "./Context/WindowContext.jsx";
import CartChangerContext from "./Context/CartChangerContext.jsx";

createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    <WindowContext>
    <MenuContext>
      <CartChangerContext>
      <Router>
        <App />
      </Router>
      </CartChangerContext>
    </MenuContext>
    </WindowContext>
  </React.StrictMode>
);
