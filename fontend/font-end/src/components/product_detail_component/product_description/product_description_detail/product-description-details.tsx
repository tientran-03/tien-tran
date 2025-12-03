import React from "react";

export type ProductSpec = {
  title: string;
  description: string;
  features?: string[];
};

export type TechnicalSpec = {
  label: string;
  value: string | number | null;
};

interface Props {
  productName: string;
  intro: string;
  imageUrl?: string;
  phoneNumber?: string;
  specs: ProductSpec[];
  technicalSpecs?: TechnicalSpec[];
  className?: string;
}

const specs = [
  {
    title: "Giới thiệu các dòng xe nâng điện 1 tấn Hangcha",
    description:
      "Xe nâng điện 1 tấn Hangcha thuộc phân khúc tải trọng nhỏ, thích hợp cho nhà kho, xưởng...",
    features: [
      "Dòng X: hiệu suất cao",
      "Dòng AE: gọn nhẹ, phù hợp doanh nghiệp vừa và nhỏ",
    ],
  },
  {
    title: "Cấu tạo chi tiết",
    description: "Thiết kế bền vững, hệ thống thủy lực và khung chắc chắn...",
    features: [
      "Khung nâng 2-3 tầng",
      "Càng nâng chịu lực",
      "Hệ thống phanh tái tạo",
    ],
  },
];

const slugify = (s: string) =>
  s
    .toLowerCase()
    .replace(/[^a-z0-9\s-]/g, "")
    .trim()
    .replace(/\s+/g, "-");

export const ProductDescriptionDetail: React.FC<Props> = ({
  productName,
  intro,
  imageUrl,
  phoneNumber,
  specs,
  technicalSpecs = [],
  className = "",
}) => {
  return (
    <div className={`w-full ${className}`}>
      <div className="border rounded-lg bg-white shadow-sm overflow-hidden">
        <div className="p-5">
          <p className="text-gray-700 text-sm leading-relaxed mb-4">{intro}</p>
          <div className="border rounded-md bg-blue-50 p-3 mb-5">
            <div className="flex items-center justify-between mb-2">
              <h3 className="text-base font-semibold text-gray-700">
                Nội dung chính
              </h3>
              <button
                aria-hidden
                className="w-8 h-8 rounded border bg-white text-gray-500 flex items-center justify-center"
                title="Menu"
              >
                ☰
              </button>
            </div>

            <ol className="list-decimal list-inside text-sm text-gray-700 space-y-1">
              {specs.map((s, i) => {
                const id = slugify(s.title || `section-${i}`);
                return (
                  <li key={id}>
                    <a
                      href={`#${id}`}
                      className="text-blue-600 hover:underline"
                    >
                      {s.title}
                    </a>
                  </li>
                );
              })}
            </ol>
          </div>
          {imageUrl && (
            <div className="mb-6">
              <div className="relative w-full rounded-md overflow-hidden shadow">
                <img
                  src={imageUrl}
                  alt={productName}
                  className="w-full h-auto object-cover block"
                />
                {phoneNumber && (
                  <div className="absolute bottom-3 right-3 bg-red-600 text-white font-bold px-3 py-1 rounded">
                    {phoneNumber}
                  </div>
                )}
              </div>
            </div>
          )}
          <div className="space-y-6">
            {specs.map((s, idx) => {
              const id = slugify(s.title || `section-${idx}`);
              return (
                <section
                  id={id}
                  key={id}
                  className="bg-white rounded-md p-4 shadow-sm"
                >
                  <h2 className="text-lg font-bold text-gray-800 mb-2">
                    {s.title}
                  </h2>
                  <p className="text-gray-600 mb-3">{s.description}</p>

                  {s.features && s.features.length > 0 && (
                    <ul className="list-disc list-inside text-gray-700 space-y-1">
                      {s.features.map((f, fi) => (
                        <li key={fi}>{f}</li>
                      ))}
                    </ul>
                  )}
                </section>
              );
            })}
          </div>
          {technicalSpecs.length > 0 && (
            <div className="mt-8">
              <h3 className="text-lg font-semibold mb-3">
                Thông số kỹ thuật chi tiết
              </h3>
              <div className="overflow-x-auto border rounded">
                <table className="min-w-full table-fixed text-sm">
                  <thead>
                    <tr className="bg-gray-100">
                      <th className="w-1/3 px-3 py-2 text-left font-medium text-gray-700">
                        Thông số
                      </th>
                      <th className="px-3 py-2 text-left font-medium text-gray-700">
                        Giá trị
                      </th>
                    </tr>
                  </thead>
                  <tbody>
                    {technicalSpecs.map((t, i) => (
                      <tr
                        key={i}
                        className={i % 2 === 0 ? "bg-white" : "bg-gray-50"}
                      >
                        <td className="px-3 py-2 align-top text-gray-700">
                          {t.label}
                        </td>
                        <td className="px-3 py-2 align-top text-gray-700">
                          {t.value ?? "-"}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};
