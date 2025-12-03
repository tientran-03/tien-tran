import React, { useCallback } from "react";
import { Typography, TextField, Button } from "@mui/material";
import { useDropzone } from "react-dropzone";

interface UploadMediaProps {
  imageFiles?: File[]; // đặt là optional với default []
  setImageFiles: React.Dispatch<React.SetStateAction<File[]>>;
  videoFiles?: File[];
  setVideoFiles: React.Dispatch<React.SetStateAction<File[]>>;
  videoUrls?: string[];
  setVideoUrls: React.Dispatch<React.SetStateAction<string[]>>;
  videoInput: string;
  setVideoInput: React.Dispatch<React.SetStateAction<string>>;
}

export const UploadMedia: React.FC<UploadMediaProps> = ({
  imageFiles = [],
  setImageFiles,
  videoFiles = [],
  setVideoFiles,
  videoUrls = [],
  setVideoUrls,
  videoInput,
  setVideoInput,
}) => {
  const onDropImages = useCallback(
    (acceptedFiles: File[]) => {
      setImageFiles((prev) => [...prev, ...acceptedFiles]);
    },
    [setImageFiles]
  );

  const onDropVideos = useCallback(
    (acceptedFiles: File[]) => {
      setVideoFiles((prev) => [...prev, ...acceptedFiles]);
    },
    [setVideoFiles]
  );

  const {
    getRootProps: getRootPropsImages,
    getInputProps: getInputPropsImages,
    isDragActive: isDragActiveImages,
  } = useDropzone({
    onDrop: onDropImages,
    accept: { "image/*": [] },
    multiple: true,
  });

  const {
    getRootProps: getRootPropsVideos,
    getInputProps: getInputPropsVideos,
    isDragActive: isDragActiveVideos,
  } = useDropzone({
    onDrop: onDropVideos,
    accept: { "video/*": [] },
    multiple: true,
  });

  const removeImageFile = (index: number) => {
    setImageFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const removeVideoFile = (index: number) => {
    setVideoFiles((prev) => prev.filter((_, i) => i !== index));
  };

  const addVideoUrl = () => {
    if (videoInput.trim()) {
      setVideoUrls((prev) => [...prev, videoInput.trim()]);
      setVideoInput("");
    }
  };

  const removeVideoUrl = (index: number) => {
    setVideoUrls((prev) => prev.filter((_, i) => i !== index));
  };

  return (
    <>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: "bold", mb: 3 }}>
        Tải lên phương tiện
      </Typography>
      <div
        {...getRootPropsImages()}
        className={`p-8 border-2 border-dashed rounded cursor-pointer text-center mb-8 transition-colors ${
          isDragActiveImages ? "bg-blue-100 border-blue-400" : "border-gray-300"
        }`}
      >
        <input {...getInputPropsImages()} />
        {isDragActiveImages ? (
          <p>Thả ảnh vào đây...</p>
        ) : (
          <p>Kéo thả hoặc click để chọn ảnh</p>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-10">
        {imageFiles.map((file, idx) => (
          <div
            key={idx}
            className="relative w-1/2 sm:w-1/4 md:w-1/6 rounded overflow-hidden"
          >
            <img
              src={URL.createObjectURL(file)}
              alt={file.name}
              className="w-full h-32 object-cover rounded"
            />
            <button
              onClick={() => removeImageFile(idx)}
              className="absolute top-1 right-1 bg-red-600 text-white rounded-full px-2 hover:bg-red-700"
              aria-label="Xóa ảnh"
              type="button"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <div
        {...getRootPropsVideos()}
        className={`p-8 border-2 border-dashed rounded cursor-pointer text-center mb-8 transition-colors ${
          isDragActiveVideos
            ? "bg-green-100 border-green-400"
            : "border-gray-300"
        }`}
      >
        <input {...getInputPropsVideos()} />
        {isDragActiveVideos ? (
          <p>Thả video vào đây...</p>
        ) : (
          <p>Kéo thả hoặc click để chọn video từ máy tính</p>
        )}
      </div>

      <div className="flex flex-wrap gap-4 mb-10">
        {videoFiles.map((file, idx) => (
          <div
            key={idx}
            className="relative w-full sm:w-1/2 md:w-1/3 rounded overflow-hidden"
          >
            <video
              src={URL.createObjectURL(file)}
              controls
              className="w-full max-h-48 rounded object-cover"
            />
            <button
              onClick={() => removeVideoFile(idx)}
              className="absolute top-2 right-2 bg-red-600 text-white rounded-full px-2 hover:bg-red-700"
              aria-label="Xóa video"
              type="button"
            >
              ×
            </button>
          </div>
        ))}
      </div>
      <Typography variant="subtitle1" gutterBottom>
        Thêm URL video
      </Typography>
      <div className="flex gap-3 mb-6">
        <TextField
          label="Nhập URL video"
          variant="outlined"
          fullWidth
          size="small"
          value={videoInput}
          onChange={(e) => setVideoInput(e.target.value)}
          onKeyDown={(e) => {
            if (e.key === "Enter") addVideoUrl();
          }}
        />
        <Button
          variant="contained"
          onClick={addVideoUrl}
          className="whitespace-nowrap"
          type="button"
        >
          Thêm
        </Button>
      </div>

      {videoUrls.length > 0 && (
        <div>
          {videoUrls.map((url, idx) => (
            <div
              key={idx}
              className="flex justify-between items-center mb-2 p-2 bg-gray-200 rounded overflow-hidden"
            >
              <p className="truncate max-w-[90%]" title={url}>
                {url}
              </p>
              <button
                onClick={() => removeVideoUrl(idx)}
                className="text-red-600 hover:text-red-800 font-bold px-2"
                aria-label="Xóa URL video"
                type="button"
              >
                ×
              </button>
            </div>
          ))}
        </div>
      )}
    </>
  );
};
