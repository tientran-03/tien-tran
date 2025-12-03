import { NewsSection } from "./new-section";

export interface NewsItem {
  id: string;
  title: string;
  date: string;
  imageUrl: string;
  description: string;
  content: string;
}

const dummyNews: NewsItem[] = [
  {
    id: "1",
    title: "Thông báo nghỉ lễ Quốc Khánh 2/9",
    date: "02-09-2025",
    imageUrl:
      "https://cdn.vietnammoi.vn/1881912202208777/images/2024/8/29/quoc-khanh-20240829213452241.jpg?width=700",
    description: "Lịch nghỉ lễ Quốc Khánh bắt đầu từ 31/08 đến hết 02/09.",
    content: "Chi tiết lịch nghỉ...",
  },
  {
    id: "2",
    title: "Lịch nghỉ lễ 30/04 và 01/05",
    date: "30-04-2025",
    imageUrl: "https://d3design.vn/uploads/Anh_bia_tbao%20nghi%203041525.jpg",
    description: "Thông báo nghỉ lễ Giải phóng Miền Nam và Quốc tế Lao động.",
    content: "Chi tiết lịch nghỉ...",
  },
  {
    id: "3",
    title: "Thông báo lịch nghỉ Tết Nguyên Đán",
    date: "2025",
    imageUrl:
      "https://sohanews.sohacdn.com/zoom/480_300/2020/1/2/photo-1-15779783086081419792372-crop-15779783402241169739965.jpg",
    description: "Lịch nghỉ Tết Nguyên Đán 2025.",
    content: "Chi tiết lịch nghỉ...",
  },
];

export const NewsCardList = () => {
  return (
    <>
      <NewsSection title="Tin mới" items={dummyNews} />
      <NewsSection title="Tin tổng hợp" items={dummyNews} />
    </>
  );
};
