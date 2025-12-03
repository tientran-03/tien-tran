

export const ProductSidebar = () => {
    return (
       <div className="fixed top-0 left-0 w-64 h-full bg-white shadow-md p-6 grid grid-rows-[auto_auto_1fr_auto] animate-fade-in-down z-50">
      <div className="flex items-center justify-between mb-6">
        <h1 className="font-serif text-2xl">Tien dep trai</h1>
        <button aria-label="Close menu" className="text-2xl font-bold">×</button>
      </div>

      <nav className="grid gap-4">
        <a href="#" className="text-lg font-normal">Hàng mới</a>
        <a href="#" className="text-lg flex justify-between items-center">
          Sản phẩm
          <span>›</span>
        </a>
        <a href="#" className="text-lg flex justify-between items-center">
          Bộ sưu tập
          <span>›</span>
        </a>
        <a href="#" className="text-lg font-normal">Fashion talks</a>
        <a href="#" className="text-lg flex justify-between items-center">
          Thông báo
          <span>›</span>
        </a>
        <a href="#" className="text-lg font-normal">Cửa hàng</a>
      </nav>
      <div className="border-t border-gray-300 my-6"></div>

      <div>
        <a href="#" className="text-lg font-normal">Đăng nhập / Đăng ký</a>
      </div>
    </div>

    );
};