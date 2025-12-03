"use client";
import React from "react";
import { Box, Container, Typography, Button } from "@mui/material";
import { Swiper, SwiperSlide } from "swiper/react";
import { Autoplay, Pagination } from "swiper/modules";
import "swiper/css";
import "swiper/css/pagination";

const slides = [
  {
    image:
      "https://xenangbinhminh.net/wp-content/uploads/2020/03/xe-nang-dien-tay-cao-1-6-tan-scaled.jpg",
    title: "XE NÂNG ĐIỆN TAY CAO 1.6 TẤN",
    desc: "CHIỀU CAO NÂNG 3 MÉT – THIẾT KẾ GỌN NHẸ\nPHÙ HỢP NHÀ KHO, XƯỞNG NHỎ",
  },
  {
    image:
      "https://tongkhomayxaydung.com.vn/wp-content/uploads/2023/06/xe-nang-dien-stacker-1-5-tan-2.jpg",
    title: "XE NÂNG STACKER 1.5 TẤN",
    desc: "VẬN HÀNH ÊM ÁI – KHÔNG GÂY TIẾNG ỒN\nSỬ DỤNG PIN LITHIUM TIẾT KIỆM",
  },
  {
    image:
      "https://heliforklifts.vn/wp-content/uploads/2023/01/xe-nang-dien-2-3.5-tan-h4-series.jpg",
    title: "XE NÂNG ĐIỆN ĐỨNG LÁI",
    desc: "CÔNG SUẤT CAO – NÂNG HÀNG TẬN 3 TẤN\nTHÍCH HỢP SỬ DỤNG TRONG KHO HẸP",
  },
];

export const ImageSlider: React.FC = () => {
  return (
    <Swiper
      modules={[Autoplay, Pagination]}
      autoplay={{ delay: 4000, disableOnInteraction: false }}
      loop={true}
      pagination={{ clickable: true }}
      style={{ width: "100vw", height: "90vh" }}
    >
      {slides.map((slide, idx) => (
        <SwiperSlide key={idx}>
          <Box
            sx={{
              width: "100vw",
              height: "90vh",
              position: "relative",
              backgroundImage: `url(${slide.image})`,
              backgroundSize: "cover",
              backgroundPosition: "center",
              backgroundRepeat: "no-repeat",
            }}
          >
            <Box
              sx={{
                position: "absolute",
                inset: 0,
                background: "rgba(0,0,0,0.5)",
              }}
            />
            <Container
              maxWidth="xl"
              sx={{
                position: "relative",
                zIndex: 1,
                height: "100%",
                display: "flex",
                alignItems: "center",
              }}
            >
              <div className="flex flex-col gap-6 max-w-xl text-white">
                <h2 className="text-4xl font-bold">{slide.title}</h2>
                <p className="text-lg leading-relaxed whitespace-pre-line">
                  {slide.desc}
                </p>
                <div>
                  <Button
                    variant="contained"
                    sx={{
                      backgroundColor: "#ffc107",
                      color: "#000",
                      fontWeight: "bold",
                      px: 4,
                      py: 1.5,
                      "&:hover": {
                        backgroundColor: "#e0a800",
                      },
                    }}
                  >
                    XEM CHI TIẾT
                  </Button>
                </div>
              </div>
            </Container>
          </Box>
        </SwiperSlide>
      ))}
      <style>
        {`
          .swiper-pagination-bullet {
            background: #fff !important;
            opacity: 0.6;
          }
          .swiper-pagination-bullet-active {
            background: #ffc107 !important;
            opacity: 1;
            transform: scale(1.2);
          }
        `}
      </style>
    </Swiper>
  );
};
