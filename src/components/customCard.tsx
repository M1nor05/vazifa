import React, { type ReactNode } from "react";

interface CardProps {
  title?: string;
  subtitle?: string | number | ReactNode;
  children?: ReactNode;
  className?: string;
}

const Card: React.FC<CardProps> = ({ title, subtitle, children, className = "" }) => {
  return (
    <div className={`bg-white p-4 rounded shadow ${className}`}>
      {title && <p className="text-sm text-gray-500">{title}</p>}
      {subtitle && <p className="font-semibold mt-1">{subtitle}</p>}
      {children}
    </div>
  );
};

export default Card;