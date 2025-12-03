import React from "react";

export const NewsDetail: React.FC = () => {
  const item = {
    id: "1",
    title: "Thông Báo Lịch Nghỉ Lễ Giỗ Tổ Hùng Vương Năm 2025",
    date: "03-04-2025",
    imageUrl:
      "https://cdn-merchant.vinid.net/images/gallery/vinshop-seo/1754013689_lich-nghi-le-2-9-2025-1.jpg",
    description:
      "Dịp lễ Giỗ Tổ Hùng Vương là dịp quan trọng để chúng ta nhớ về cội nguồn, bày tỏ lòng biết ơn các vua Hùng.",
    content: `Công ty Hiếu Khuê xin gửi lời chúc sức khỏe đến Quý khách hàng. 
Nhân dịp nghỉ lễ Giỗ Tổ Hùng Vương, chúng tôi xin thông báo lịch nghỉ lễ như sau:

- Thời gian nghỉ: Thứ Hai, ngày 07/04/2025 (tức ngày 10/03/2025 âm lịch).
- Thời gian làm việc trở lại: Thứ Ba, ngày 08/04/2025 (tức ngày 11/03/2025 âm lịch).

Trong thời gian nghỉ lễ, chúng tôi sẽ bố trí nhân viên trực để hỗ trợ khách hàng. 
Nếu cần hỗ trợ, vui lòng liên hệ hotline: 0983 446 248 hoặc 0905 700 448.

Kính chúc Quý khách hàng một kỳ nghỉ lễ an lành, hạnh phúc và nhiều niềm vui.`,
  };

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <h1 className="text-2xl md:text-3xl font-bold mb-3">{item.title}</h1>
      <p className="text-sm text-gray-500 mb-6">
        Đăng ngày {item.date} • by Tien Tran
      </p>

      <img
        src={item.imageUrl}
        alt={item.title}
        className="w-full max-h-[400px] object-cover rounded-lg mb-6"
      />

      <div className="prose prose-sm sm:prose lg:prose-lg max-w-none">
        <p className="mb-4 text-gray-700">{item.description}</p>
        <p className="mb-4 text-gray-700 whitespace-pre-line">{item.content}</p>
      </div>

      <div className="mt-8 p-4 border-t text-sm text-gray-600">
        <p>
          Trong thời gian nghỉ lễ, chúng tôi sẽ sắp xếp nhân viên trực để hỗ trợ
          khách hàng. Liên hệ hotline:{" "}
          <span className="text-blue-600 font-semibold">0983 446 248</span> •{" "}
          <span className="text-blue-600 font-semibold">0905 700 448</span>
        </p>
        <p className="mt-3">
          Xin kính chúc Quý khách hàng một kỳ nghỉ an lành và nhiều niềm vui 🎉
        </p>
      </div>
    </div>
  );
};
