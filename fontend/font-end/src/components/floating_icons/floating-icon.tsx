import { FaPhoneAlt } from 'react-icons/fa';
import { SiZalo } from 'react-icons/si';

export const FloatingIcons = () => {
  return (
    <>
      <div className="fixed bottom-6 left-6 flex flex-col gap-4 z-50">
        <a
          href="https://zalo.me/0339258608"
          target="_blank"
          rel="noopener noreferrer"
          className="bg-blue-500 p-4 rounded-full shadow-lg text-white animate-bounce hover:scale-110 transition-transform"
        >
          <SiZalo size={36} />
        </a>
      </div>
      <div className="fixed bottom-6 right-6 flex flex-col items-end gap-4 z-50">
        <a
          href="tel:0964575225"
          className="flex items-center gap-2 bg-green-500 px-4 py-3 rounded-full shadow-lg text-white animate-pulse hover:scale-105 transition-transform"
        >
          <FaPhoneAlt size={28} />
          <span className="text-lg font-semibold">0964.575.225</span>
        </a>
      </div>
    </>
  );
};
