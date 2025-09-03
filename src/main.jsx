import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import App from "./App";
import Admin from "./pages/Admin";
import Product from "./pages/Product";
import { TimeProvider } from "./TimeContext";
import Test from "./component/Test";

ReactDOM.createRoot(document.getElementById("root")).render(<Test />);
