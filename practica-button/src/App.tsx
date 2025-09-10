import React from "react";
import Button from "./Button";

function App() {
  return (
    <div style={{ display: "flex", gap: "20px", padding: "20px" }}>
      <Button text="Botón Normal" />
      <Button text="Este es un botón Redondeado" rounded />
    </div>
  );
}

export default App;
