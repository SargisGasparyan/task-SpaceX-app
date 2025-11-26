import { useState } from "react";
import Skeleton from "react-loading-skeleton";

interface LaunchPatchImageProps {
  patchUrl: string;
  alt: string;
}

function LaunchPatchImage({ patchUrl, alt }: LaunchPatchImageProps) {
  const [imageLoading, setImageLoading] = useState(true);
  const [imageError, setImageError] = useState(false);

  return (
    <div className="w-48 h-48 bg-gray-50 rounded-xl flex items-center justify-center p-4 border border-gray-200 relative">
      {imageLoading && !imageError && (
        <Skeleton
          width="100%"
          height="100%"
          borderRadius={8}
          className="absolute inset-0"
        />
      )}
      {!imageError ? (
        <img
          key={patchUrl}
          src={patchUrl}
          alt={alt}
          className={`w-full h-full object-contain rounded-lg transition-opacity duration-300 ${
            imageLoading ? "opacity-0" : "opacity-100"
          }`}
          onLoad={() => {
            setImageLoading(false);
            setImageError(false);
          }}
          onError={() => {
            setImageError(true);
            setImageLoading(false);
          }}
          onLoadStart={() => {
            setImageLoading(true);
            setImageError(false);
          }}
        />
      ) : (
        <span className="text-gray-400 text-sm text-center px-4">
          Image not available
        </span>
      )}
    </div>
  );
}

export default LaunchPatchImage;

