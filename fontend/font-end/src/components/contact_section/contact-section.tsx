import React from "react";

export const ContactSection: React.FC = () => {
  return (
    <div className="bg-gray-50 py-16">
      <div className="max-w-7xl mx-auto px-6">
        <div className="md:flex md:gap-12 bg-white shadow-lg rounded-xl p-8">
          <div className="md:w-1/2">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              Liên hệ với chúng tôi
            </h2>
            <p className="text-sm text-gray-500 mb-6">
              Gửi yêu cầu cho chúng tôi. Chúng tôi sẽ liên hệ lại ngay!
            </p>
            <form className="flex flex-col gap-4">
              <input
                type="text"
                placeholder="Họ Tên"
                className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="text"
                placeholder="Điện Thoại"
                className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
              <input
                type="email"
                placeholder="Email"
                className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
              />
              <textarea
                rows={4}
                placeholder="Nội Dung"
                className="border border-gray-300 rounded-lg p-3 focus:ring-2 focus:ring-red-500 outline-none"
              ></textarea>
              <button
                type="submit"
                className="bg-red-600 hover:bg-red-700 text-white font-bold py-3 px-6 rounded-lg w-fit shadow"
              >
                GỬI LIÊN HỆ
              </button>
            </form>
          </div>

          <div className="md:w-1/2 mt-8 md:mt-0">
            <h2 className="text-2xl font-bold mb-4 text-gray-800">
              CÔNG TY TNHH Tien
            </h2>
            <div className="space-y-3 text-gray-700 text-sm leading-6">
              <div>
                <strong>Văn Phòng:</strong> i Khu Công nghệ cao Hòa Lạc, Km29
                Đại lộ Thăng Long, huyện Thạch Thất, Hà Nội
              </div>
              <div>
                <strong>Văn phòng Hà Nội:</strong> i Khu Công nghệ cao Hòa Lạc,
                Km29 Đại lộ Thăng Long, huyện Thạch Thất, Hà Nội
              </div>
              <div>
                <strong>Kho Xe:</strong> i Khu Công nghệ cao Hòa Lạc, Km29 Đại
                lộ Thăng Long, huyện Thạch Thất, Hà Nội
              </div>
              <div>
                <strong>Tổng đài tư vấn:</strong> 0905 700 499
              </div>
              <div>
                <strong>Đặt hàng:</strong> 0938 446 248
              </div>
              <div>
                <strong>Email:</strong>{" "}
                <a
                  href="tientvhs176262@fpt.edu.vn"
                  className="text-red-600 underline"
                >
                  tientvhs176262@fpt.edu.vn
                </a>
              </div>
            </div>
          </div>
        </div>
        <div className="mt-10">
          <p className="mb-3 text-gray-600 text-sm">
            Vui lòng liên hệ trước để được hướng dẫn đến kho xe nâng, ắc quy xe
            nâng, lốp đặc xe nâng, phụ tùng… cho thuận tiện!
          </p>
          <iframe
            title="Google Maps - FPT University"
            src="https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3724.506341942525!2d105.52271427530061!3d21.0124166806328!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x3135abc60e7d3f19%3A0x2be9d7d0b5abcbf4!2sFPT%20University!5e0!3m2!1sen!2s!4v1758345469186!5m2!1sen!2s"
            width="100%"
            height="400"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
          ></iframe>
        </div>
      </div>
    </div>
  );
};
