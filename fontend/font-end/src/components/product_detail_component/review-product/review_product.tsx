import {
  Box,
  Button,
  LinearProgress,
  Rating,
  Typography,
  Avatar,
  Paper,
} from "@mui/material";
import React from "react";

const reviews = [
  {
    name: "Rachel Patel",
    date: "5 Tháng 10, 2023",
    rating: 5,
    content:
      "Tôi không thể cưỡng lại việc mua chiếc xe này sau khi xem hình ảnh online. Ngoài đời thực còn ấn tượng hơn nữa. Chất lượng hoàn thiện tuyệt vời. Tôi chắc chắn sẽ tiếp tục mua từ thương hiệu này!",
    avatarColor: "#B3E5FC",
  },
  {
    name: "Christopher Lee",
    date: "25 Tháng 6, 2023",
    rating: 4,
    content:
      "Thực sự ấn tượng với chất lượng và kiểu dáng. Đúng là những gì tôi đang tìm – mạnh mẽ, bền bỉ và cực kỳ phong cách. Trừ nửa sao vì một vài chi tiết bên trong cần cải thiện.",
    avatarColor: "#E1BEE7",
  },
  {
    name: "Brian Chen",
    date: "15 Tháng 4, 2022",
    rating: 3,
    content:
      "Chiếc xe có thiết kế đẹp và cảm giác lái thoải mái, nhưng tôi thấy có vài điểm chưa thật sự chắc chắn. Dù vậy, trải nghiệm tổng thể vẫn ổn.",
    avatarColor: "#FFCDD2",
  },
];

export const ReviewProduct = () => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 gap-6 p-6">
      <Paper elevation={3} className="p-6">
        <Typography variant="h6" gutterBottom>
          Đánh giá trung bình
        </Typography>
        <Box className="flex items-center gap-2 mb-2">
          <Typography variant="h4" fontWeight="bold">
            4.5
          </Typography>
          <Rating value={4.5} precision={0.5} readOnly />
          <Typography variant="body2" color="text.secondary">
            50.000 lượt đánh giá
          </Typography>
        </Box>
        {[5, 4, 3, 2, 1].map((star, idx) => (
          <Box key={idx} className="flex items-center gap-2 my-1">
            <Typography className="w-4 text-sm">{star}</Typography>
            <LinearProgress
              variant="determinate"
              value={90 - idx * 15}
              sx={{ flex: 1, height: 8, borderRadius: 4 }}
              color="warning"
            />
          </Box>
        ))}

        <Box mt={4}>
          <Typography variant="subtitle2" gutterBottom>
            Viết đánh giá của bạn
          </Typography>
          <Typography variant="body2" color="text.secondary" gutterBottom>
            Hãy chia sẻ trải nghiệm của bạn để giúp người dùng khác có thêm thông tin trước khi mua hàng.
          </Typography>
          <Button variant="contained" color="warning">
            Gửi đánh giá
          </Button>
        </Box>
      </Paper>
      <div>
        <Typography variant="h6" gutterBottom>
          Phản hồi từ khách hàng
        </Typography>
        <Box className="space-y-4">
          {reviews.map((r, idx) => (
            <Paper key={idx} elevation={2} className="p-4">
              <Box className="flex items-center gap-3 mb-1">
                <Avatar sx={{ bgcolor: r.avatarColor }}>{r.name.charAt(0)}</Avatar>
                <div>
                  <Typography fontWeight="bold">{r.name}</Typography>
                  <Typography variant="caption" color="text.secondary">
                    {r.date}
                  </Typography>
                </div>
                <div className="ml-auto">
                  <Rating value={r.rating} readOnly size="small" />
                </div>
              </Box>
              <Typography variant="body2" color="text.secondary">
                {r.content}
              </Typography>
            </Paper>
          ))}
        </Box>
      </div>
    </div>
  );
};
