import React from "react";

interface DescriptionContentProps {
  content: string;
}

export const DescriptionContent: React.FC<DescriptionContentProps> = ({ content }) => {
  return (
    <article
      className="bg-white text-gray-800 rounded-md shadow p-4 leading-relaxed"
      dangerouslySetInnerHTML={{ __html: content }}
    />
  );
};