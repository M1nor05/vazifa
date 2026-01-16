import React from "react";
import clsx from "clsx";

interface TableProps {
  children: React.ReactNode;
  className?: string;
}

const Table: React.FC<TableProps> = ({ children, className }) => {
  return (
    <div className={clsx("overflow-x-auto w-full shadow rounded-lg", className)}>
      <table className="min-w-full divide-y divide-gray-200">{children}</table>
    </div>
  );
};

export default Table;

interface TableHeadProps {
  children: React.ReactNode;
  className?: string;
}

export const TableHead: React.FC<TableHeadProps> = ({ children, className }) => {
  return (
    <thead className={clsx("bg-gray-100", className)}>
      {children}
    </thead>
  );
};

interface TableRowProps {
  children: React.ReactNode;
  className?: string;
}

export const TableRow: React.FC<TableRowProps> = ({ children, className }) => {
  return <tr className={clsx("border-b last:border-none", className)}>{children}</tr>;
};

interface TableCellProps {
  children: React.ReactNode;
  className?: string;
  align?: "left" | "center" | "right";
}

export const TableCell: React.FC<TableCellProps> = ({ children, className, align = "left" }) => {
  const alignment =
    align === "center" ? "text-center" : align === "right" ? "text-right" : "text-left";

  return <td className={clsx("px-6 py-4 whitespace-nowrap", alignment, className)}>{children}</td>;
};

interface TableBodyProps {
  children: React.ReactNode;
  className?: string;
}

export const TableBody: React.FC<TableBodyProps> = ({ children, className }) => {
  return <tbody className={clsx("bg-white divide-y divide-gray-200", className)}>{children}</tbody>;
};
