import React from "react";

type StarshipCardProps = {
  name: string;
  model: string;
  manufacturer: string;
};

const StarshipCard: React.FC<StarshipCardProps> = ({ name, model, manufacturer }) => {
  return (
    <div className="border p-4 rounded-md shadow-md bg-white">
      <h2 className="font-bold text-lg">{name}</h2>
      <p><strong>Modelo:</strong> {model}</p>
      <p><strong>Fabricante:</strong> {manufacturer}</p>
    </div>
  );
};

export default StarshipCard;
