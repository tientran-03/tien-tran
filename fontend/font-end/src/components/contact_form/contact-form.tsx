import React, { useState } from "react";
import { Send } from "lucide-react";

export const ContactForm: React.FC = () => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    phone: "",
    city: "Hà Nội",
    message: "",
  });

  const handleChange = (
    e: React.ChangeEvent<
      HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement
    >
  ) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    console.log("Dữ liệu form:", formData);
  };

  return (
    <div
      className="w-full mx-auto mt-10 p-8 rounded-none shadow-lg text-white relative overflow-hidden"
      style={{
        backgroundImage:
          "url('https://wallpapercave.com/wp/wp2019278.jpg')",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="absolute inset-0 bg-black/60 z-0"></div>

      <div className="relative z-10">
        <div className="text-center mb-6">
          <h3 className="text-lg font-semibold">Liên hệ với chúng tôi</h3>
          <h2 className="text-2xl font-bold text-blue-400">
            Nhận báo giá xe nâng sau 05 phút
          </h2>
        </div>
        <form
          onSubmit={handleSubmit}
          className="space-y-4 max-w-3xl mx-auto"
        >
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              required
              name="name"
              type="text"
              placeholder="Họ và Tên *"
              value={formData.name}
              onChange={handleChange}
             className="p-3 rounded text-black w-full"
            />
            <input
              required
              name="email"
              type="email"
              placeholder="Email *"
              value={formData.email}
              onChange={handleChange}
             className="p-3 rounded text-black w-full"
            />
            <input
              required
              name="phone"
              type="text"
              placeholder="Số điện thoại *"
              value={formData.phone}
              onChange={handleChange}
              className="p-3 rounded text-black w-full"
            />
            <select
              name="city"
              value={formData.city}
              onChange={handleChange}
              className="p-3 rounded text-black w-full"
            >
              <option value="Hà Nội">Hà Nội</option>
              <option value="Hồ Chí Minh">Hồ Chí Minh</option>
              <option value="Đà Nẵng">Đà Nẵng</option>
              <option value="Khác">Khác</option>
            </select>
          </div>

          <textarea
            required
            name="message"
            rows={4}
            placeholder="Nội dung yêu cầu tư vấn *"
            value={formData.message}
            onChange={handleChange}
            className="p-3 rounded text-black w-full"
          />

          <button
            type="submit"
            className="flex items-center justify-center gap-2 w-full bg-blue-600 hover:bg-blue-700 px-6 py-3 rounded-md font-semibold shadow-lg transition"
          >
            <Send size={18} />
            Gửi yêu cầu ngay
          </button>
        </form>
        <div className="text-center mt-4 text-sm">
          Quý khách có thể liên hệ trực tiếp tới Hotline:{" "}
          <span className="text-orange-400 font-bold">
            Miền Bắc: 0888665963
          </span>{" "}
          |{" "}
          <span className="text-orange-400 font-bold">
            Miền Nam: 0886907603
          </span>{" "}
          để được giải đáp thắc mắc nhanh nhất.
        </div>
      </div>
    </div>
  );
};
