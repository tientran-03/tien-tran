import { useState } from "react";
import { DescriptionContent } from "../description_content";
import { ProductImages } from "../product_image";
import { ProductVideo } from "../product_video";
import { motion, AnimatePresence } from "framer-motion";

type ProductDescriptionProps = {
  description: string;
  images?: string[];
  videoUrl?: string[];
  productName?: string; // nếu cần
};

export const ProductDescription: React.FC<ProductDescriptionProps> = ({
  description,
  images = [],
  videoUrl = [],
}) => {
  const [activeTab, setActiveTab] = useState<"desc" | "images" | "video">("desc");

  return (
    <div>
      <nav className="flex flex-col sm:flex-row gap-2 sm:gap-4 mb-3">
        <button
          onClick={() => setActiveTab("desc")}
          className={`text-base sm:text-lg font-semibold pr-2 sm:pr-4 border-b-2 ${
            activeTab === "desc"
              ? "text-red-600 border-red-600"
              : "text-gray-500 border-transparent"
          }`}
        >
          Mô tả sản phẩm
        </button>
        <button
          onClick={() => setActiveTab("images")}
          className={`text-base sm:text-lg font-semibold pr-2 sm:pr-4 border-b-2 ${
            activeTab === "images"
              ? "text-red-600 border-red-600"
              : "text-gray-500 border-transparent"
          }`}
        >
          Hình Ảnh Khác
        </button>
        <button
          onClick={() => setActiveTab("video")}
          className={`text-base sm:text-lg font-semibold pr-2 sm:pr-4 border-b-2 ${
            activeTab === "video"
              ? "text-red-600 border-red-600"
              : "text-gray-500 border-transparent"
          }`}
        >
          Video sản phẩm
        </button>
      </nav>

      <AnimatePresence mode="wait">
        <motion.div
          key={activeTab}
          initial={{ opacity: 0, y: 10 }}
          animate={{ opacity: 1, y: 0 }}
          exit={{ opacity: 0, y: -10 }}
          transition={{ duration: 0.3 }}
        >
          {activeTab === "desc" && <DescriptionContent content={description} />}
          {activeTab === "images" && <ProductImages images={images} />}
          {activeTab === "video" && <ProductVideo videoUrl={videoUrl} />}
        </motion.div>
      </AnimatePresence>
    </div>
  );
};
