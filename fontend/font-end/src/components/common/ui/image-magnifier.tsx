import { useRef, useState } from "react";

interface ImageMagnifierProps {
  src: string;
  zoom?: number;
  width?: string;
  height?: string;
}

export const ImageMagnifier = ({
  src,
  zoom = 2,
  width = "400px",
  height = "300px",
}: ImageMagnifierProps) => {
  const [showMagnifier, setShowMagnifier] = useState(false);
  const [mousePos, setMousePos] = useState({ x: 0, y: 0 });
  const imgRef = useRef<HTMLImageElement>(null);

  const magnifierSize = 150; 

  const handleMouseMove = (e: React.MouseEvent) => {
    if (!imgRef.current) return;

    const { top, left, width: imgWidth, height: imgHeight } = imgRef.current.getBoundingClientRect();

    let x = e.clientX - left;
    let y = e.clientY - top;

    if (x < 0) x = 0;
    if (y < 0) y = 0;
    if (x > imgWidth) x = imgWidth;
    if (y > imgHeight) y = imgHeight;

    setMousePos({ x, y });
  };

  return (
    <div
      className="relative overflow-hidden"
      style={{ width, height }}
      onMouseEnter={() => setShowMagnifier(true)}
      onMouseLeave={() => setShowMagnifier(false)}
      onMouseMove={handleMouseMove}
    >
      <img
        ref={imgRef}
        src={src}
        alt="magnified"
        className="w-full h-full object-cover  cursor-pointer"
      />
      {showMagnifier && imgRef.current && (
        <div
          className="absolute pointer-events-none border border-gray-300 rounded-full shadow-lg "
          style={{
            width: magnifierSize,
            height: magnifierSize,
            top: `${mousePos.y - magnifierSize / 2}px`,
            left: `${mousePos.x - magnifierSize / 2}px`,
            backgroundImage: `url('${src}')`,
            backgroundRepeat: "no-repeat",
            backgroundSize: `${imgRef.current.width * zoom}px ${imgRef.current.height * zoom}px`,
            backgroundPosition: `-${mousePos.x * zoom - magnifierSize / 2}px -${mousePos.y * zoom - magnifierSize / 2}px`,
            zIndex: 10,
          }}
        />
      )}
    </div>
  );
};
