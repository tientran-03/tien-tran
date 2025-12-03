import React from "react";
import type { NewsItem } from "./news-list";
import { useNavigate } from "react-router-dom";

interface NewsSectionProps {
  title: string;
  items: NewsItem[];
}

export const NewsSection: React.FC<NewsSectionProps> = ({ title, items }) => {
  if (items.length === 0) return null;

  const [first, ...rest] = items;
  const navigate = useNavigate();

  return (
    <div className="max-w-6xl mx-auto my-10 px-4">
      <h2 className="text-2xl font-bold mb-6 border-l-4 border-blue-600 pl-2">
        {title}
      </h2>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        <div
          onClick={() => navigate(`/detail`)}
          className="bg-white rounded-xl shadow-md overflow-hidden cursor-pointer hover:shadow-lg transition"
        >
          <img
            src={first.imageUrl}
            alt={first.title}
            className="w-full h-64 object-cover"
          />
          <div className="p-4">
            <p className="text-sm text-gray-500 mb-1">{first.date}</p>
            <h3 className="text-lg font-semibold mb-2">{first.title}</h3>
            <p className="text-gray-600 text-sm">{first.description}</p>
          </div>
        </div>
        <div className="space-y-3">
          {rest.map((item) => (
            <div
              key={item.id}
              onClick={() => navigate(`/detail`)}
              className="border rounded-lg overflow-hidden shadow-sm bg-white cursor-pointer hover:shadow-md transition"
            >
              <div className="w-full text-left px-4 py-3 bg-gray-50 hover:bg-gray-100 flex justify-between items-center">
                <span className="font-medium">{item.title}</span>
                <span className="text-gray-500">→</span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
};
