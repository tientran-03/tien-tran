import { motion } from "framer-motion";
import { Wrench, Settings, Package, Truck } from "lucide-react";

const services = [
  {
    icon: <Package size={48} className="text-cyan-600" />,
    title: "PHỤ TÙNG XE NÂNG",
  },
  {
    icon: <Settings size={48} className="text-cyan-600" />,
    title: "YÊU CẦU BẢO DƯỠNG",
  },
  {
    icon: <Wrench size={48} className="text-cyan-600" />,
    title: "SỬA CHỮA XE NÂNG",
  },
  {
    icon: <Truck size={48} className="text-cyan-600" />,
    title: "THUÊ XE NÂNG",
  },
];

export const ForkliftServices =()=> {
  return (
    <div className="max-w-6xl mx-auto px-6 py-10">
      <h2 className="text-2xl font-bold text-center text-gray-800 mb-10">
        DỊCH VỤ XE NÂNG HÀNG
      </h2>

      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 text-center mb-10">
        {services.map((service, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.2 }}
            className="flex flex-col items-center space-y-3"
          >
            <div className="bg-gray-100 p-4 rounded-full shadow-md">
              {service.icon}
            </div>
            <p className="text-sm font-semibold text-gray-700 uppercase">
              {service.title}
            </p>
          </motion.div>
        ))}
      </div>
      <div className="bg-white border rounded-xl shadow-sm p-6 text-gray-600 leading-relaxed">
        <p className="mb-3">
          Không chỉ phân phối đa dạng các dòng xe nâng ở phân khúc tải trọng từ
          nhỏ tới lớn, các loại xe chuyên dụng phù hợp với ngành nghề, khu vực
          làm việc khác nhau mà Hangchavn còn cung cấp phụ tùng chính hãng và
          các dịch vụ xe nâng toàn diện như: bảo dưỡng, sửa xe nâng, thuê xe nâng...
        </p>
        <p>
          Các sản phẩm, dịch vụ được Hangcha Việt Nam cung cấp đều đảm bảo tốt
          nhất với mức giá cạnh tranh so với các đơn vị khác trên thị trường. 
          Hiện tại, với hệ thống 8 chi nhánh, kho dịch vụ trải dài từ Bắc vào Nam, 
          Hangchavn tự tin phục vụ khách hàng trên mọi miền đất nước, cam kết bàn 
          giao xe cũng như tiến hành các dịch vụ sửa chữa, bảo dưỡng... trong thời 
          gian nhanh nhất.
        </p>
      </div>
    </div>
  );
}
