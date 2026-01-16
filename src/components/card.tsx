// src/components/ui/Card.tsx
import React from "react";
import clsx from "clsx";

interface CardProps {
  title: string;
  value: string | number;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, value, className }) => {
  return (
    <div className={clsx("bg-white shadow rounded-lg p-5", className)}>
      <p className="text-sm text-gray-500">{title}</p>
      <p className="text-2xl font-bold text-gray-800 mt-2">{value}</p>
    </div>
  );
};

export default Card;
