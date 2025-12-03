import React, { useState } from 'react';
import { Box, Stepper, Step, StepLabel, Button, Typography, Paper } from '@mui/material';
import { ProductSpecification } from './product-specification';
import { ProductInfo } from './produc-tInfo';
import { UploadMedia } from './upload-media';
import ReactQuill from 'react-quill';
const steps = ['Product Info', 'Specification', 'Media'];
import 'react-quill/dist/quill.snow.css';
const quillModules = {
    toolbar: [
        [{ font: [] }, { size: ['small', false, 'large', 'huge'] }],
        [{ header: [1, 2, 3, 4, 5, 6, false] }],
        ['bold', 'italic', 'underline', 'strike', 'blockquote'],
        [{ list: 'ordered' }, { list: 'bullet' }, { indent: '-1' }, { indent: '+1' }],
        ['link', 'image', 'video'],
        [{ color: [] }, { background: [] }],
        [{ align: [] }],
        ['clean'],
    ],
};

const quillFormats = [
    'font', 'size', 'header',
    'bold', 'italic', 'underline', 'strike', 'blockquote',
    'list', 'bullet', 'indent',
    'link', 'image', 'video',
    'color', 'background',
    'align',
];

export const AddProductForm = () => {
    const [activeStep, setActiveStep] = useState(0);

    const [product, setProduct] = useState({
        ProductId: 0,
        ProductName: '',
        Price: '',
        description: '',
        stock_quantity: 0,
        weight: '',
        brand: '',
        category: '',
        ProductCode: '',
    });

    const [specification, setSpecification] = useState({
        SpecId: 0,
        ProductId: 0,
        Brand: '',
        Capacity: '',
        LiftHeight: '',
        MastType: '',
        Design: '',
        TravelSpeed: '',
        LiftSpeed: '',
        WorkingTime: '',
        Motor: '',
        Battery: '',
        Voltage: '',
        Power: '',
        ChargingTime: '',
        ChargingTech: '',
        Equipment: '',
        ForkSize: '',
        Wheel: '',
        Condition: '',
        Delivery: '',
        Warranty: '',
    });

    const [imageFiles, setImageFiles] = useState<File[]>([]);

    const [videoFiles, setVideoFiles] = React.useState<File[]>([]);
    const [videoUrls, setVideoUrls] = React.useState<string[]>([]);
    const [videoInput, setVideoInput] = React.useState<string>('');


    const handleNext = () => {
        if (activeStep < steps.length - 1) setActiveStep(prev => prev + 1);
        else handleSubmit();
    };

    const handleBack = () => setActiveStep(prev => prev - 1);

    const handleProductChange = (field: string, value: any) => {
        setProduct(prev => ({ ...prev, [field]: value }));
    };

    const handleSpecChange = (field: string, value: any) => {
        setSpecification(prev => ({ ...prev, [field]: value }));
    };

const handleSubmit = async () => {
  const formData = new FormData();

  // Tạo object productData với BrandId và CategoryId
  const productData = {
    ...product,
    Price: product.Price ? parseFloat(product.Price) : null,
    weight: product.weight ? parseFloat(product.weight) : null,
    BrandId: product.brand ? parseInt(product.brand) : null,     // chuyển brand thành BrandId kiểu số
    CategoryId: product.category ? parseInt(product.category) : null, // chuyển category thành CategoryId kiểu số
    Specification: specification,
    video_url: videoUrls, 
  };



  // Đưa phần dữ liệu JSON vào FormData
  formData.append("product", JSON.stringify(productData));

  // Thêm ảnh
  imageFiles.forEach((file) => {
    formData.append("images", file);
  });

  videoFiles.forEach((file) => {
    formData.append("videos", file);
  });

  try {
    const response = await fetch("https://localhost:7284/api/Product/api/Product", {
      method: "POST",
      body: formData,
    });

    if (!response.ok) {
      const errorText = await response.text();
      console.error("❌ Lỗi API:", errorText);
      alert("Lỗi khi lưu sản phẩm: " + errorText);
      return;
    }

    const result = await response.json();
    console.log("✅ Đã lưu sản phẩm:", result);
    alert("✅ Sản phẩm đã được lưu thành công!");
  } catch (err) {
    console.error("❌ Network error:", err);
    alert("Lỗi khi gửi dữ liệu: " + err);
  }
};


    return (
        <Box sx={{ maxWidth: 1100, mx: 'auto', p: 3 }}>
            <Box sx={{ p: 2, borderRadius: '8px 8px 0 0', background: 'linear-gradient(90deg, #2196F3 0%, #42A5F5 100%)' }}>
                <Stepper activeStep={activeStep} alternativeLabel>
                    {steps.map((label, idx) => (
                        <Step key={idx}>
                            <StepLabel sx={{
                                '& .MuiStepLabel-label': { color: '#fff !important', fontWeight: 600 },
                                '& .MuiStepIcon-root': { color: '#90caf9 !important' },
                                '& .Mui-active': { color: '#fff !important' },
                            }}>{label.toUpperCase()}</StepLabel>
                        </Step>
                    ))}
                </Stepper>
            </Box>

            <Paper elevation={3} sx={{ p: 4, borderRadius: '0 0 16px 16px', mt: 0 }}>
                {activeStep === 0 && (
                    <ProductInfo
                        product={product}
                        onChange={handleProductChange}
                        quillModules={quillModules}
                        quillFormats={quillFormats}
                    />
                )}

                {activeStep === 1 && (
                    <ProductSpecification
                        specification={specification}
                        onChange={handleSpecChange}
                    />
                )}

                {activeStep === 2 && (
                    <UploadMedia
                        imageFiles={imageFiles || []}
                        setImageFiles={setImageFiles}
                        videoFiles={videoFiles || []}
                        setVideoFiles={setVideoFiles}
                        videoUrls={videoUrls || []}
                        setVideoUrls={setVideoUrls}
                        videoInput={videoInput}
                        setVideoInput={setVideoInput}
                    />
                )}

                <Box sx={{ display: 'flex', justifyContent: 'flex-end', mt: 4, gap: 2 }}>
                    {activeStep > 0 && <Button variant="outlined" onClick={handleBack}>Back</Button>}
                    <Button
                        variant="contained"
                        sx={{
                            background: 'linear-gradient(180deg,#333,#111)',
                            borderRadius: 2,
                            px: 4,
                            '&:hover': { background: 'linear-gradient(180deg,#444,#222)' },
                        }}
                        onClick={handleNext}
                    >
                        {activeStep === steps.length - 1 ? 'Finish' : 'Next'}
                    </Button>
                </Box>
            </Paper>
        </Box>
    );
};
