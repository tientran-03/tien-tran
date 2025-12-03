import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";
import { HeaderProduct } from "../../components/product_detail_component/header_product_detail";
import { MainProduct } from "../../components/product_detail_component/main_product_detail/main-product-detail";
import { SpecificationProduct } from "../../components/product_detail_component/specification_product_detail";
import { ProductDescription } from "../../components/product_detail_component/product_description";
import { ReviewProduct } from "../../components/product_detail_component/review-product";
import { callGetAPI } from "../../api_utils/call-get-api";
import { ForkliftServices } from "../../components/forklift-services/forklift_services";
import { ProductDescriptionDetail } from "../../components/product_detail_component/product_description/product_description_detail";

type ProductType = {
    productId: number;
    productName: string;
    price: number;
    description: string;
    stock_quantity: number;
    weight: number;
    brand: string;
    productCode: string;
    category: string;
    imageUrls: string[];
    video_url: string[];
    specification: {
        specId: number;
        productId: number;
        brand: string;
        capacity: string;
        liftHeight: string;
        mastType: string;
        design: string;
        travelSpeed: string;
        liftSpeed: string;
        workingTime: string;
        motor: string;
        battery: string;
        voltage: string;
        power: string;
        chargingTime: string;
        chargingTech: string;
        equipment: string;
        forkSize: string;
        wheel: string;
        condition: string;
        delivery: string;
        warranty: string;
    };

};

export const ProductDetailLayout: React.FC = () => {
    const { id } = useParams<{ id: string }>();
    const [product, setProduct] = useState<ProductType | null>(null);
    const [loading, setLoading] = useState(true);
    useEffect(() => {
        if (!id) return;

        async function fetchProduct() {
            setLoading(true);
            try {
                const res = await callGetAPI(`/Product/${id}`);
                setProduct(res.data);
            } catch (error) {
                console.error("Fetch error:", error);
            } finally {
                setLoading(false);
            }
        }

        fetchProduct();
    }, [id]);
    if (loading) return <div>Đang tải dữ liệu...</div>;
    if (!product) return <div>Không tìm thấy sản phẩm</div>;
    return (
        <div className="flex flex-col md:flex-row gap-4 p-4 max-w-screen-xl mx-auto">
            <div className="flex-1 space-y-4">
                <HeaderProduct title={product.productName} />
                <MainProduct product={product} />
                <ProductDescription
                    description={product.description}
                    images={product.imageUrls}
                    videoUrl={product.video_url}
                />
                <ReviewProduct />
                <ProductDescriptionDetail
                    productName="Xe nâng điện 1 tấn Hangcha"
                    imageUrl="https://www.vietstandard.vn/files/2021/09/CPD20FJ5-4-e1681888954231.png"
                    phoneNumber="0975 645 225"
                    intro="Xe nâng điện 1 tấn thương hiệu Hangcha là thiết bị nâng hạ tiết kiệm năng lượng..."
                    specs={[
                        {
                            title: "Giới thiệu các dòng xe nâng điện 1 tấn Hangcha",
                            description:
                                "Xe nâng điện 1 tấn Hangcha thuộc phân khúc tải trọng nhỏ, thích hợp cho nhà kho, xưởng sản xuất...",
                            features: [
                                "Xe nâng điện 1 tấn dòng X: Hiệu suất cao, điều khiển thông minh.",
                                "Xe nâng điện 1 tấn dòng AE: Thiết kế gọn nhẹ, phù hợp doanh nghiệp vừa và nhỏ."
                            ],
                        },
                        {
                            title: "Cấu tạo chi tiết",
                            description:
                                "Xe nâng điện 1 tấn Hangcha được thiết kế với cấu trúc bền vững, an toàn và tiết kiệm năng lượng.",
                            features: [
                                "Khung nâng 2 hoặc 3 tầng.",
                                "Càng nâng linh hoạt.",
                                "Hệ thống phanh điện tử và tái tạo năng lượng.",
                            ],
                        },
                    ]}
                />
                <ForkliftServices />
            </div>

            <div className="md:w-[350px] w-full">
                <div className="sticky top-[150px]">
                    <SpecificationProduct
                        specs={[
                            { label: "Thương hiệu", value: product.specification.brand },
                            { label: "Tải trọng", value: product.specification.capacity },
                            { label: "Chiều cao nâng", value: product.specification.liftHeight },
                            { label: "Kiểu cột nâng", value: product.specification.mastType },
                            { label: "Thiết kế", value: product.specification.design },
                            { label: "Tốc độ di chuyển", value: product.specification.travelSpeed },
                            { label: "Tốc độ nâng", value: product.specification.liftSpeed },
                            { label: "Thời gian làm việc", value: product.specification.workingTime },
                            { label: "Động cơ", value: product.specification.motor },
                            { label: "Pin", value: product.specification.battery },
                            { label: "Điện áp", value: product.specification.voltage },
                            { label: "Dung lượng pin", value: product.specification.power },
                            { label: "Thời gian sạc", value: product.specification.chargingTime },
                            { label: "Công nghệ sạc", value: product.specification.chargingTech },
                            { label: "Thiết bị kèm theo", value: product.specification.equipment },
                            { label: "Kích thước càng", value: product.specification.forkSize },
                            { label: "Loại bánh xe", value: product.specification.wheel },
                            { label: "Tình trạng", value: product.specification.condition },
                            { label: "Giao hàng", value: product.specification.delivery },
                            { label: "Bảo hành", value: product.specification.warranty },
                        ]}
                    />
                </div>

            </div>

        </div>

    );
};
