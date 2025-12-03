import React from "react";
import FacebookIcon from "@mui/icons-material/Facebook";
import EmailIcon from "@mui/icons-material/Email";
import WhatsAppIcon from "@mui/icons-material/WhatsApp";
import PhoneIcon from "@mui/icons-material/Phone";

export const Footer: React.FC = () => {
  return (
    <footer className="bg-gray-100 text-gray-800 px-6 py-12 text-sm">
      <div className="max-w-7xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-10">
        <div>
          <div className="flex items-center mb-4"></div>
          <p className="leading-relaxed mb-4">
            - Hơn 10 năm phân phối{" "}
            <span className="font-semibold">Xe Lambor</span> chính hãng tại Việt
            Nam, chúng tôi tự hào là nhà phân phối xe nâng chuyên nghiệp, chất
            lượng cao. <br />- Chuyên mua bán xe nâng dầu, xăng gas, xe nâng
            điện nhập khẩu Nhật Bản. <br />- Dịch vụ cho thuê, sửa chữa, bảo
            dưỡng tận nơi.
          </p>
          <div className="flex space-x-4 text-gray-600">
            <FacebookIcon className="cursor-pointer hover:text-blue-600" />
            <EmailIcon className="cursor-pointer hover:text-red-500" />
            <PhoneIcon className="cursor-pointer hover:text-green-600" />
            <WhatsAppIcon className="cursor-pointer hover:text-green-500" />
          </div>
        </div>

        <div>
          <div className="mb-4">
            <span className="bg-red-600 text-white px-2 py-1 text-xs font-semibold mr-2">
              Tổng đài tư vấn 24/7
            </span>
            <p className="text-red-600 text-xl font-bold mt-1">0983 446 248</p>
          </div>
          <p className="mb-3">
            Hãy gọi cho chúng tôi, để được tư vấn miễn phí!
          </p>
          <p className="mb-4">Email: xenangtaiday@gmail.com</p>

          <h4 className="font-semibold mb-2">Chính sách</h4>
          <ul className="space-y-1 text-gray-700">
            <li>- Chính sách thanh toán</li>
            <li>- Chính sách vận chuyển</li>
            <li>- Chính sách bảo hành</li>
            <li>- Chính sách bảo mật thông tin</li>
          </ul>
        </div>
        <div>
          <h4 className="font-semibold mb-4">CÔNG TY TNHH </h4>
          <ul className="space-y-2">
            <li>
              <span className="font-medium">Địa chỉ:</span> 13/10 Đông Hưng km29
              Đại lộ thăng long
            </li>
            <li>
              <span className="font-medium">VP Hà Nội:</span> Phòng 302, Toà G2,
              km29 Đại lộ thăng long
            </li>
            <li>
              <span className="font-medium">Kho Xe Nâng:</span>M km29 Đại lộ
              thăng long
            </li>
            <li>
              <span className="font-medium">Điện thoại:</span> 0983 446 248 -
              0905 700 499
            </li>
          </ul>
        </div>
      </div>
    </footer>
  );
};
