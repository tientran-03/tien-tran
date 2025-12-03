interface ProductImagesProps {
  images?: string[];
}

export const ProductImages: React.FC<ProductImagesProps> = ({ images }) => {
  if (!images || images.length === 0) {
    return (
      <div className="bg-white p-4 shadow-md rounded-md text-gray-500 text-center">
        Chưa có hình ảnh sản phẩm
      </div>
    );
  }

  return (
    <div className="grid grid-cols-3 gap-3 bg-white p-4 shadow-md rounded-md">
      {images.map((src, idx) => (
        <img
          key={idx}
          src={src}
          alt={`Ảnh sản phẩm ${idx + 1}`}
          className="h-40 w-auto object-cover rounded-md shadow"
        />
      ))}
    </div>
  );
};
