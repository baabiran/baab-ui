import React from "react";
import ReactDOM from "react-dom/client";
import { BAABProvider, BaabButton, BaabTextField } from "@baab/ui-core";

function App() {
  return (
    <BAABProvider locale="fa">
      <BaabTextField label="نام" fullWidth />
      <BaabButton>ارسال</BaabButton>
    </BAABProvider>
  );
}

ReactDOM.createRoot(document.getElementById("root")!).render(<App />);
