import PhoneIcon from "@mui/icons-material/Phone";

export const TopBar = () => {
  return (
    <div className="bg-black text-white text-sm text-center py-2 px-4">
      <div className="flex justify-center items-center gap-6">
        <span>Nhà phân phối chính thức xe nâng hàng tại Việt Nam</span>
        <span className="flex items-center gap-1 font-semibold">
          <PhoneIcon className="text-yellow-400 text-base" />
          <span className="text-yellow-400">Hotline: 0909 123 456</span>
        </span>
      </div>
    </div>
  );
};
