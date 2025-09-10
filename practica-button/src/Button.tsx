import React from "react";
import "./Button.css"; // Importamos estilos propios

type ButtonProps = {
  text: string;
  onClick?: () => void;
  rounded?: boolean; // Prop opcional
};

const Button: React.FC<ButtonProps> = ({ text, onClick, rounded = false }) => {
  return (
    <button
      onClick={onClick}
      className={`btn ${rounded ? "btn-rounded" : ""}`}
    >
      {text}
    </button>
  );
};

export default Button;
