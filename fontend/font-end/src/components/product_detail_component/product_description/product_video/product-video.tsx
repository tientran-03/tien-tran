type ProductVideoProps = {
  videoUrl: string[];
};

export const ProductVideo: React.FC<ProductVideoProps> = ({ videoUrl }) => (
  <div className="space-y-4">
    {videoUrl.map((url, i) => {
      if (url.includes("youtube.com") || url.includes("youtu.be")) {
        const videoId = url.split("v=")[1] || url.split("/").pop();
        return (
          <iframe
            key={i}
            src={`https://www.youtube.com/embed/${videoId}`}
            title={`YouTube video ${i}`}
            className="w-full aspect-video rounded-lg"
            frameBorder="0"
            allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
            allowFullScreen
          ></iframe>
        );
      } else {
        return (
          <video key={i} src={url} controls className="w-full rounded-lg" />
        );
      }
    })}
  </div>
);
