import React from "react";
import { Button } from "@mui/material";
import PhoneInTalkIcon from "@mui/icons-material/PhoneInTalk";
import { ImageMagnifier } from "../../common/ui";

interface Product {
  productId: number;
  productName: string;
  price: number;
  description: string;
  stock_quantity: number;
  weight: number;
  brand: string;
  productCode: string;
  category: string;
  imageUrls: string[];
}

interface MainProductProps {
  product: Product;
}

export const MainProduct: React.FC<MainProductProps> = ({ product }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6 bg-white text-gray-800 shadow-xl rounded-xl mx-4">
      <div className="flex justify-center items-center">
        <div className="rounded-xl overflow-hidden shadow-md transform hover:scale-105 transition-transform duration-500">
          <ImageMagnifier
            src={product.imageUrls[0]}
            width="auto"
            height="auto"
          />
        </div>
      </div>

      <div className="flex flex-col justify-between">
        <div className="space-y-4">
          <h1 className="text-3xl font-bold text-red-600">
            {product.price.toLocaleString("vi-VN", {
              style: "currency",
              currency: "VND",
            })}
          </h1>

          <div className="grid grid-cols-2 gap-y-3 text-sm border-l-4 border-red-600 pl-4">

            <span className="font-semibold">Mã sản phẩm:</span>
            <span className="text-gray-600">{product.productCode}</span>

            <span className="font-semibold">Trọng lượng:</span>
            <span className="text-gray-600">{product.weight} kg</span>

            <span className="font-semibold">Tình trạng:</span>
            <span className={`${product.stock_quantity > 0 ? "text-green-600" : "text-red-600"}`}>
              {product.stock_quantity > 0 ? "Còn hàng" : "Hết hàng"}
            </span>
          </div>

        </div>
        <div className="mt-6 flex flex-col gap-4">
          <a href="tel:0909123456" className="block">
            <Button
              fullWidth
              variant="contained"
              startIcon={<PhoneInTalkIcon />}
              sx={{
                bgcolor: "#f97316", 
                fontWeight: 700,
                borderRadius: "10px",
                textTransform: "none",
                fontSize: "16px",
                py: 1.5,
                "&:hover": {
                  bgcolor: "#fb923c",
                },
              }}
            >
              Gọi ngay: 0909 123 456
            </Button>
          </a>

          <div className="text-sm text-gray-700 bg-blue-50 p-4 rounded-lg border border-blue-200 shadow-sm space-y-2 leading-relaxed">
            <div> <strong>Miễn phí</strong> tư vấn hồ sơ & thủ tục trả góp</div>
            <div> <strong>Tư vấn bảo hành & sử dụng</strong> 24/7</div>
            <div> <strong>Bảo hành & bảo dưỡng chính hãng</strong> lên đến 2 năm</div>
            <div> <strong>Giao xe tận nơi</strong> theo yêu cầu</div>
          </div>
        </div>
      </div>
    </div>
  );
};
