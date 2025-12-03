import React, { useState, useEffect, useRef } from "react";
import ReactQuill from "react-quill";
import { callGetAPI } from "../../api_utils/call-get-api";

interface Brand {
  id: number;
  brandName: string;
}

interface Category {
  categoryId: number;
  categoryName: string;
}

interface ProductInfoProps {
  product: {
    ProductName: string;
    Price: string;
    description: string;
    stock_quantity: number;
    weight: string;
    brand: string;
    category: string;
    ProductCode: string;
  };
  onChange: (field: string, value: any) => void;
  quillModules: any;
  quillFormats: string[];
}

export const ProductInfo: React.FC<ProductInfoProps> = ({
  product,
  onChange,
  quillModules,
  quillFormats,
}) => {
  const [quillHeight, setQuillHeight] = useState(150);
  const quillRef = useRef<any>(null);

  const [brandList, setBrandList] = useState<Brand[]>([]);
  const [categoryList, setCategoryList] = useState<Category[]>([]);

  useEffect(() => {
    if (quillRef.current) {
      const editor = quillRef.current.getEditor();
      const editorElem = editor.root;
      setQuillHeight(editorElem.scrollHeight + 20);
    }
  }, [product.description]);
  useEffect(() => {
    const fetchData = async () => {
      try {
        const brandRes = await callGetAPI("/Brand");
        const categoryRes = await callGetAPI("/Category");
        setBrandList(brandRes.data);
        setCategoryList(categoryRes.data);
      } catch (error) {
        console.error("Lỗi khi lấy danh sách brand/category:", error);
      }
    };

    fetchData();
  }, []);

  return (
    <>
      <h2 className="text-xl font-bold mb-6">Thông tin sản phẩm</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        <div>
          <label className="block text-sm font-medium mb-1">Tên sản phẩm</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.ProductName}
            onChange={(e) => onChange("ProductName", e.target.value)}
            placeholder="Nhập tên sản phẩm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Giá (VNĐ)</label>
          <input
            type="number"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.Price}
            onChange={(e) => onChange("Price", e.target.value)}
            placeholder="Nhập giá sản phẩm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">
            Số lượng tồn kho
          </label>
          <input
            type="number"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.stock_quantity}
            onChange={(e) =>
              onChange("stock_quantity", parseInt(e.target.value))
            }
            placeholder="Nhập số lượng tồn kho"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Khối lượng</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.weight}
            onChange={(e) => onChange("weight", e.target.value)}
            placeholder="Nhập khối lượng (vd: 500g)"
          />
        </div>
        <div>
          <label className="block text-sm font-medium mb-1">Mã sản phẩm</label>
          <input
            type="text"
            className="w-full border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.ProductCode}
            onChange={(e) => onChange("ProductCode", e.target.value)}
            placeholder="Nhập mã sản phẩm"
          />
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Thương hiệu</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.brand}
            onChange={(e) => onChange("brand", e.target.value)}
          >
            <option value="">-- Chọn thương hiệu --</option>
            {brandList.map((brand) => (
              <option key={brand.id} value={brand.id}>
                {brand.brandName}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium mb-1">Danh mục</label>
          <select
            className="w-full border border-gray-300 rounded px-3 py-2 bg-white focus:outline-none focus:ring-2 focus:ring-blue-500"
            value={product.category}
            onChange={(e) => onChange("category", e.target.value)}
          >
            <option value="">-- Chọn danh mục --</option>
            {categoryList.map((category) => (
              <option key={category.categoryId} value={category.categoryId}>
                {category.categoryName}
              </option>
            ))}
          </select>
        </div>
      </div>

      <div className="mt-6">
        <label className="block text-sm font-medium mb-1 text-gray-700">
          Mô tả sản phẩm
        </label>
        <div
          className="border border-gray-300 rounded overflow-auto"
          style={{ minHeight: 150, maxHeight: 500 }}
        >
          <ReactQuill
            ref={quillRef}
            value={product.description}
            onChange={(val) => onChange("description", val)}
            modules={quillModules}
            formats={quillFormats}
            placeholder="Nhập mô tả sản phẩm..."
            style={{ height: quillHeight }}
          />
        </div>
      </div>
    </>
  );
};
