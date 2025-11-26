import { useState } from "react";
import type { LaunchWithRocket } from "@/types";
import { formatDate, getLaunchStatus, getStatusColor } from "@/helpers/format";

interface LaunchItemProps {
  launch: LaunchWithRocket;
  onClick?: () => void;
}

function LaunchItem({ launch, onClick }: LaunchItemProps) {
  const [imageError, setImageError] = useState(false);

  const status = getLaunchStatus(launch);
  const statusColor = getStatusColor(status);

  const patchUrl = launch.links?.patch?.small;
  const largePatchUrl = launch.links?.patch?.large;
  const showImage = patchUrl && !imageError;

  const handleMouseEnter = () => {
    if (largePatchUrl) {
      const existingLink = document.querySelector(
        `link[rel="prefetch"][href="${largePatchUrl}"]`
      );
      if (!existingLink) {
        const link = document.createElement("link");
        link.rel = "prefetch";
        link.as = "image";
        link.href = largePatchUrl;
        document.head.appendChild(link);
      }
    }
  };

  return (
    <li
      className="bg-white rounded-lg shadow-md p-6 mb-4 hover:shadow-lg transition-shadow cursor-pointer"
      onClick={onClick}
      onMouseEnter={handleMouseEnter}
    >
      <div className="flex gap-4">
        <div className="w-24 h-24 flex-shrink-0 flex items-center justify-center bg-gray-50 rounded-lg border border-gray-200">
          {showImage ? (
            <img
              src={patchUrl}
              alt={`${launch.name} patch`}
              className="w-full h-full object-contain rounded-lg"
              onError={() => setImageError(true)}
            />
          ) : (
            <span className="text-gray-400 text-xs text-center px-2">
              No Image
            </span>
          )}
        </div>
        <div className="flex-1 min-w-0">
          <h3 className="text-xl font-bold text-gray-900 mb-2">
            {launch.name}
          </h3>
          <div className="space-y-1 text-sm text-gray-600">
            <p>
              <span className="font-semibold">Date:</span>{" "}
              {formatDate(launch.date_utc)}
            </p>
            <p>
              <span className="font-semibold">Rocket:</span>{" "}
              {launch.rocket.name}
            </p>
            {status && (
              <p className="mt-2">
                <span
                  className={`inline-block px-3 py-1 rounded-full text-xs font-semibold ${statusColor}`}
                >
                  {status}
                </span>
              </p>
            )}
          </div>
        </div>
      </div>
    </li>
  );
}

export default LaunchItem;
