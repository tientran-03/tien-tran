import React from "react";

interface InfoBoxProps {
  text: string;
  hotline: string;
}

export const InfoBox: React.FC<InfoBoxProps> = ({ text, hotline }) => {
  return (
    <div className="max-w-4xl mx-auto my-8">
      <div className="border border-dashed border-gray-400 bg-teal-50 rounded-xl p-6">
        <p className="italic text-gray-700 leading-relaxed">
          {text}{" "}
          <span className="font-semibold text-red-600">
            {hotline}
          </span>
        </p>
      </div>
    </div>
  );
};
