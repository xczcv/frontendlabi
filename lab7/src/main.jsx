import React from "react";
import { createRoot } from "react-dom/client";
import Header from "./Header";
import Content from "./Content";
function App() {
  return (
    <>
      <Header />
      <Content />
    </>
  );
}
createRoot(document.getElementById("root")).render(<App />);
