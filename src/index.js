import React from "react";
import ReactDOM from "react-dom/client";
import "./index.css";
import reportWebVitals from "./reportWebVitals";
import Portfolio from "./components/Portfolio";
// import App from "./App"; // Optional: keep this if you want to switch later

const root = ReactDOM.createRoot(document.getElementById("root"));

// 🧠 Option 1: Render your non-JSX Portfolio
root.render(React.createElement(Portfolio));

// 🧠 Option 2 (if you later want JSX-based App instead)
// root.render(
//   <React.StrictMode>
//     <App />
//   </React.StrictMode>
// );

// 📊 Optional: performance analytics
reportWebVitals();
