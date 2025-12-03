import React from 'react';

interface Specification {
  [key: string]: any;
}

interface ProductSpecificationProps {
  specification: Specification;
  onChange: (field: string, value: any) => void;
}

function formatLabel(label: string) {
  return label
    .replace(/([A-Z])/g, ' $1') 
    .replace(/_/g, ' ')          
    .replace(/\b\w/g, l => l.toUpperCase())  
    .trim();
}

function translateLabel(label: string) {
  const translations: Record<string, string> = {
    Brand: 'Thương hiệu',
    Capacity: 'Dung tích',
    LiftHeight: 'Chiều cao nâng',
    MastType: 'Loại cần nâng',
    Design: 'Thiết kế',
    TravelSpeed: 'Tốc độ di chuyển',
    LiftSpeed: 'Tốc độ nâng',
    WorkingTime: 'Thời gian làm việc',
    Motor: 'Động cơ',
    Battery: 'Pin',
    Voltage: 'Điện áp',
    Power: 'Công suất',
    ChargingTime: 'Thời gian sạc',
    ChargingTech: 'Công nghệ sạc',
    Equipment: 'Trang bị',
    ForkSize: 'Kích thước càng nâng',
    Wheel: 'Bánh xe',
    Condition: 'Tình trạng',
    Delivery: 'Giao hàng',
    Warranty: 'Bảo hành',
  };

  return translations[label] || formatLabel(label);
}

export const ProductSpecification: React.FC<ProductSpecificationProps> = ({
  specification,
  onChange,
}) => {
  return (
    <>
      <h2 className="text-xl font-bold mb-6">Thông số kỹ thuật sản phẩm</h2>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
        {Object.keys(specification).map((key) => {
          if (key === 'SpecId' || key === 'ProductId') return null;

          const label = translateLabel(key);

          return (
            <div key={key} className="flex flex-col">
              <label className="mb-1 text-sm font-medium text-gray-700">
                {label}
              </label>
              <input
                type="text"
                value={specification[key] || ''}
                onChange={e => onChange(key, e.target.value)}
                className="border border-gray-300 rounded px-3 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
                placeholder={`Nhập ${label.toLowerCase()}`}
              />
            </div>
          );
        })}
      </div>
    </>
  );
};
