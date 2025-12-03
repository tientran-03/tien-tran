import React from "react";

interface HeaderProductProps {
  title: string;
}

export const HeaderProduct: React.FC<HeaderProductProps> = ({ title }) => {
  return (
    <div className="font-bold text-white text-xl rounded bg-red-500 h-14 px-6 flex items-center shadow-md m-3">
      {title}
    </div>
  );
};