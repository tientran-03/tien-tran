import React from "react";
import {
  Typography,
  Paper,
  Box,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
} from "@mui/material";

export const Intro: React.FC = () => {
  const specs = [
    {
      label: "Loại động cơ",
      electricHandStacker: "Động cơ điện 24V",
      electricStacker: "Động cơ điện 48V",
      forkliftDiesel: "Động cơ diesel 3.0L",
      forkliftGasoline: "Động cơ xăng 2.5L",
    },
    {
      label: "Chiều cao nâng tối đa",
      electricHandStacker: "3 mét",
      electricStacker: "4.5 mét",
      forkliftDiesel: "6 mét",
      forkliftGasoline: "6 mét",
    },
    {
      label: "Tải trọng nâng",
      electricHandStacker: "1.6 tấn",
      electricStacker: "1.5 tấn",
      forkliftDiesel: "3 tấn",
      forkliftGasoline: "2.5 tấn",
    },
    {
      label: "Loại nhiên liệu",
      electricHandStacker: "Pin điện",
      electricStacker: "Pin lithium",
      forkliftDiesel: "Diesel",
      forkliftGasoline: "Xăng",
    },
    {
      label: "Giá tham khảo",
      electricHandStacker: "40 - 60 triệu VNĐ",
      electricStacker: "50 - 80 triệu VNĐ",
      forkliftDiesel: "300 - 450 triệu VNĐ",
      forkliftGasoline: "250 - 400 triệu VNĐ",
    },
  ];

  return (
    <Paper
      elevation={3}
      className="p-6 md:p-10 bg-white text-gray-800 leading-relaxed"
    >
      <Typography
        variant="h5"
        className="font-bold text-blue-700 mb-4 uppercase"
      >
        Giới thiệu & Đặc điểm nổi bật của các dòng xe nâng
      </Typography>

      <Typography variant="h6" className="font-semibold mt-4 mb-2">
        1. Giới thiệu chung về xe nâng
      </Typography>
      <Typography variant="body1" paragraph>
        Xe nâng là thiết bị quan trọng trong ngành công nghiệp và logistics, hỗ trợ
        việc nâng, di chuyển hàng hóa hiệu quả. Các dòng xe nâng điện, xe nâng
        tay cao và xe nâng động cơ diesel/xăng đáp ứng nhiều nhu cầu vận hành khác nhau.
      </Typography>

      <Box className="flex justify-center my-6">
        <img
          src="https://xenangbinhminh.net/wp-content/uploads/2020/03/xe-nang-dien-tay-cao-1-6-tan-scaled.jpg"
          alt="Xe nâng điện tay cao"
          className="rounded-md shadow-lg max-w-3xl"
        />
      </Box>

      <Typography variant="h6" className="font-semibold mt-4 mb-2">
        2. Công nghệ & hiệu suất vận hành
      </Typography>
      <Typography variant="body1" paragraph>
        Xe nâng hiện đại thường sử dụng động cơ điện hoặc động cơ đốt trong với
        khả năng nâng tải lớn, vận hành ổn định. Đặc biệt, công nghệ pin lithium
        giúp xe nâng điện hoạt động lâu hơn, tiết kiệm chi phí bảo trì.
      </Typography>

      <Typography variant="h6" className="font-semibold mt-4 mb-2">
        3. Các dòng xe nâng phổ biến hiện nay
      </Typography>
      <ul className="list-disc pl-6 space-y-2">
        <li>
          <b>Xe nâng điện tay cao:</b> Thiết kế nhỏ gọn, phù hợp kho hàng nhỏ,
          nâng tải 1.6 tấn.
        </li>
        <li>
          <b>Xe nâng điện Stacker:</b> Vận hành êm, dùng pin lithium, nâng tải 1.5 tấn.
        </li>
        <li>
          <b>Xe nâng động cơ diesel:</b> Phù hợp làm việc ngoài trời, nâng tải 3 tấn.
        </li>
        <li>
          <b>Xe nâng động cơ xăng:</b> Kết hợp hiệu năng và linh hoạt, nâng tải 2.5 tấn.
        </li>
      </ul>

      <Box className="my-8">
        <Typography
          variant="h6"
          className="font-semibold text-blue-700 mb-3"
        >
          So sánh thông số các dòng xe nâng
        </Typography>
        <TableContainer component={Paper}>
          <Table>
            <TableHead>
              <TableRow>
                <TableCell sx={{ fontWeight: "bold" }}>Thông số</TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#3b82f6" }}>
                  Xe nâng điện tay cao
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#2563eb" }}>
                  Xe nâng điện stacker
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#059669" }}>
                  Xe nâng động cơ diesel
                </TableCell>
                <TableCell sx={{ fontWeight: "bold", color: "#d97706" }}>
                  Xe nâng động cơ xăng
                </TableCell>
              </TableRow>
            </TableHead>
            <TableBody>
              {specs.map((row, index) => (
                <TableRow key={index}>
                  <TableCell sx={{ fontWeight: "bold" }}>{row.label}</TableCell>
                  <TableCell>{row.electricHandStacker}</TableCell>
                  <TableCell>{row.electricStacker}</TableCell>
                  <TableCell>{row.forkliftDiesel}</TableCell>
                  <TableCell>{row.forkliftGasoline}</TableCell>
                </TableRow>
              ))}
            </TableBody>
          </Table>
        </TableContainer>
        <Typography
          variant="caption"
          color="text.secondary"
          sx={{ display: "block", mt: 2 }}
        >
          * Thông số có thể thay đổi tùy theo nhà sản xuất và model cụ thể.
        </Typography>
      </Box>

      <Box className="grid grid-cols-1 md:grid-cols-2 gap-6 my-6">
        <img
          src="https://tongkhomayxaydung.com.vn/wp-content/uploads/2023/06/xe-nang-dien-stacker-1-5-tan-2.jpg"
          alt="Xe nâng điện Stacker"
          className="rounded-md shadow-lg w-full"
        />
        <img
          src="https://chali.com.vn/uploads/noidung/xe-nang-dien-ngoi-lai-775.jpg"
          alt="Xe nâng động cơ"
          className="rounded-md shadow-lg w-full"
        />
      </Box>

      <Typography variant="h6" className="font-semibold mt-4 mb-2">
        4. Kết luận
      </Typography>
      <Typography variant="body1">
        Xe nâng không chỉ giúp tăng hiệu suất công việc mà còn đảm bảo an toàn và
        tiết kiệm chi phí vận hành cho doanh nghiệp. Việc lựa chọn đúng dòng xe
        nâng phù hợp với nhu cầu sẽ đem lại lợi ích lớn trong hoạt động sản xuất
        và kho vận.
      </Typography>
    </Paper>
  );
};
