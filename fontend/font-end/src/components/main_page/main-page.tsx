import React, { useEffect, useState } from "react";
import { CardProduct } from "../card_product";
import { Button, Skeleton } from "@mui/material";
import { useColsToggle } from "../../hooks/ui/useColsToggle";
import { Pagin } from "../pagination/pagination";
import { callGetAPI } from "../../api_utils/call-get-api";
import { Intro } from "../intro";
import { ContactForm } from "../contact_form";
import { ForkliftServices } from "../forklift-services/forklift_services";

interface Product {
  productId: number;
  price: number;
  stockQuantity: number;
  description: string;
  productName: string;
  weight: number;
  brand: string;
  category: string;
  imageUrls: string[];
}

interface PagedResponse<T> {
  items: T[];
  totalPage: number;
}

export const MainPage: React.FC = () => {
  const { cols } = useColsToggle();

  const [products, setProducts] = useState<Product[]>([]);
  const [page, setPage] = useState(1);
  const [totalPages, setTotalPages] = useState(1);
  const [isAnimating, setIsAnimating] = useState(false);
  const [loading, setLoading] = useState(true);

  const fetchProducts = async (pageIndex: number, pageSize: number) => {
    try {
      setLoading(true);
      const res = await callGetAPI("/Product/product-detail", { pageIndex, pageSize });
      const data: PagedResponse<Product> = res.data;

      setProducts(data.items ?? []);
      setTotalPages(data.totalPage ?? 1);
      setTimeout(() => {
        setIsAnimating(true);
        setTimeout(() => {
          setIsAnimating(false);
        }, 200);
      }, 0);
    } catch (error) {
      console.error("Lỗi khi gọi API sản phẩm:", error);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchProducts(page, 10);
  }, [page]);

  const handlePageChange = (event: React.ChangeEvent<unknown>, value: number) => {
    setPage(value);
  };

  const SkeletonCard = () => (
    <div className="p-4 border rounded-lg shadow-sm bg-white w-[300px]">
      <Skeleton variant="rectangular" width="100%" height={180} />
      <div className="mt-4">
        <Skeleton width="80%" height={24} />
        <Skeleton width="50%" height={20} className="mt-2" />
      </div>
      <div className="mt-4">
        <Skeleton width="70%" height={28} />
      </div>
    </div>
  );

  const gridColsClass =
    cols === 1
      ? "grid-cols-1"
      : cols === 2
      ? "grid-cols-2"
      : cols === 3
      ? "grid-cols-3"
      : "grid-cols-4";

  return (
    <>
      <div className="p-4 max-w-[1000px] mx-auto">
        <div
          key={`page-${page}-${cols}`}
          className={`transition-all duration-500 ease-in-out transform ${
            isAnimating
              ? "opacity-0 scale-90 rotate-2"
              : "opacity-100 scale-100 rotate-0"
          } grid gap-4 ${gridColsClass}`}
        >
          {loading
            ? Array.from({ length: cols * 2 }).map((_, index) => (
                <SkeletonCard key={index} />
              ))
            : products.map((product) => (
                <CardProduct key={product.productId} product={product} />
              ))}
        </div>

        <div className="mt-6 text-center">
          <Button style={{ color: "black" }}>Xem thêm sản phẩm</Button>
        </div>

        <div className="flex justify-center mb-7 mt-8">
          <Pagin count={totalPages} page={page} onChange={handlePageChange} />
        </div>
       <div>
         <ForkliftServices/>
      </div>
        <div>
          <Intro />
        </div>
      </div>
      <div className="w-full">
        <ContactForm />
      </div>
    </>
  );
};
