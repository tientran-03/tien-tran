import React from "react";
import { motion } from "framer-motion";
import { ShoppingCart } from "lucide-react";
import { InfoBox } from "./Info-box";

interface Part {
  id: number;
  name: string;
  description: string;
  price: number;
  image: string;
}

const partsData: Part[] = [
  {
    id: 1,
    name: "Bánh xe nâng",
    description: "Bánh xe chịu tải cao, bền bỉ cho mọi địa hình.",
    price: 1500000,
    image: "https://duyphatforklift.vn/wp-content/uploads/2020/04/lop-hoi-xe-nang-1-e1594002400504-1.jpg",
  },
  {
    id: 2,
    name: "Ắc quy xe nâng",
    description: "Ắc quy dùng cho xe nâng điện, dung lượng lớn.",
    price: 5000000,
    image: "https://encrypted-tbn0.gstatic.com/images?q=tbn:ANd9GcQrnHSftoo7Klj5uRdt79GfUOqXaeNpOVES9Q&s",
  },
  {
    id: 3,
    name: "Bơm thủy lực",
    description: "Bơm thủy lực chính hãng, hiệu suất cao.",
    price: 3500000,
    image: "https://vitrac.vn/Data/Sites/1/media/sieuthimayxaydung/BOM%20BE%20TONG/rexroth-a4vg-56-71-40-125-hydraulic-111-t1.jpg",
  },
  {
    id: 4,
    name: "Gắp nâng hàng",
    description: "Gắp nâng hàng an toàn và tiện lợi.",
    price: 1200000,
    image: "https://partsworld.vn/wp-content/uploads/2023/07/Bo-kep-tam-kinh-cho-xe-nang.jpg",
  },
];

export const ForkliftParts: React.FC = () => {
  return (
    <div className="max-w-7xl mx-auto p-6">
      <h2 className="text-4xl font-extrabold mb-12 text-center text-gray-900">
        🚜 Phụ tùng xe nâng chất lượng cao
      </h2>
      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-10">
        {partsData.map((part) => (
          <motion.div
            key={part.id}
            whileHover={{ scale: 1.05 }}
            className="bg-white rounded-2xl shadow-lg overflow-hidden hover:shadow-2xl transition duration-300 flex flex-col"
          >
            <div className="relative">
              <img
                src={part.image}
                alt={part.name}
                className="w-full h-56 object-cover"
              />
              <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs font-bold px-3 py-1 rounded-full shadow">
                HOT
              </span>
            </div>
            <div className="p-5 flex flex-col flex-1">
              <h3 className="text-xl font-bold mb-2 text-gray-800">
                {part.name}
              </h3>
              <p className="text-gray-600 flex-1">{part.description}</p>
              <div className="mt-4">
                <p className="text-red-600 font-bold text-xl mb-4">
                  {part.price.toLocaleString("vi-VN", {
                    style: "currency",
                    currency: "VND",
                  })}
                </p>
                <button
                  className="w-full bg-gradient-to-r from-yellow-400 to-yellow-500 hover:from-yellow-500 hover:to-yellow-600 text-black font-semibold py-2 rounded-xl shadow flex items-center justify-center gap-2 transition"
                  onClick={() => alert(`Bạn đã chọn: ${part.name}`)}
                >
                  <ShoppingCart className="w-5 h-5" /> Xem chi tiết
                </button>
              </div>
            </div>
          </motion.div>
        ))}
      </div>
       <InfoBox
      text="Có rất nhiều bộ phụ kiện chuyên dụng khác nhau đi kèm tay nâng thủy lực. Bộ phụ kiện có thể gắn và sử dụng trên nhiều loại xe nâng hàng khác nhau ví dụ như: phụ kiện kẹp gạch, phụ kiện cho cuộn giấy push pull, phụ kiện chuyên kẹp bông, phụ kiện xúc gặt gù, xe nâng kẹp bộ thùng phuy. Chúng tôi không chỉ cung cấp các loại phụ kiện mà còn hỗ trợ thao tác, lắp đặt, vận hành giúp người lái làm chủ hoàn toàn các bộ công cụ này. Quý khách hàng có nhu cầu về các loại phụ kiện này hãy liên hệ Hotline"
      hotline="0369696969"
    />
    </div>
  );
};
