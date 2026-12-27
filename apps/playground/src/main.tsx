import React from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider } from "@baab/ui-core";

function App() {
  return (
    <BAABProvider locale="fa">
      <div>BAAB UI Playground</div>
    </BAABProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
