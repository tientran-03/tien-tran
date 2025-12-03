interface SectionHeaderProps {
  title: string;
  description: string;
}

export const SectionHeader: React.FC<SectionHeaderProps> = ({ title, description }) => {
  return (
    <div className="w-full  px-4 md:px-8 lg:px-16 xl:px-44 my-6">
      <h2 className="text-lg md:text-xl lg:text-2xl font-semibold">{title}</h2>
      <p className="text-gray-600 text-sm md:text-base mt-1">{description}</p>
    </div>
  );
};
