import { useEffect } from "react";
import type { LaunchWithRocket } from "@/types";
import { formatDate, getLaunchStatus, getStatusColor } from "@/helpers/format";

interface LaunchModalProps {
  launch: LaunchWithRocket | null;
  isOpen: boolean;
  onClose: () => void;
}

function LaunchModal({ launch, isOpen, onClose }: LaunchModalProps) {
  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      document.body.style.overflow = "hidden";
    }

    return () => {
      document.removeEventListener("keydown", handleEscape);
      document.body.style.overflow = "unset";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !launch) {
    return null;
  }

  const status = getLaunchStatus(launch);
  const statusColor = getStatusColor(status);

  const patchUrl = launch.links?.patch?.large || launch.links?.patch?.small;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black bg-opacity-50"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-xl shadow-2xl max-w-2xl w-full max-h-[90vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header */}
        <div className="sticky top-0 bg-white border-b border-gray-200 px-6 py-4 flex items-center justify-between">
          <h2 className="text-2xl font-bold text-gray-900">{launch.name}</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-gray-600 transition-colors"
            aria-label="Close"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>
        </div>

        {/* Content */}
        <div className="p-6">
          {/* Mission Patch */}
          {patchUrl && (
            <div className="flex justify-center mb-6">
              <div className="w-48 h-48 bg-gray-50 rounded-xl flex items-center justify-center p-4 border border-gray-200">
                <img
                  src={patchUrl}
                  alt={`${launch.name} patch`}
                  className="w-full h-full object-contain rounded-lg"
                />
              </div>
            </div>
          )}

          {/* Mission Details */}
          <div className="space-y-4">
            {/* Status */}
            {status && (
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Status
                </span>
                <div className="mt-1">
                  <span
                    className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusColor}`}
                  >
                    {status}
                  </span>
                </div>
              </div>
            )}

            {/* Date */}
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Launch Date
              </span>
              <p className="mt-1 text-gray-900">{formatDate(launch.date_utc)}</p>
            </div>

            {/* Rocket */}
            <div>
              <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                Rocket
              </span>
              <p className="mt-1 text-gray-900">{launch.rocket.name}</p>
            </div>

            {/* Description */}
            {launch.details && (
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Description
                </span>
                <p className="mt-1 text-gray-900 leading-relaxed">
                  {launch.details}
                </p>
              </div>
            )}

            {/* Links */}
            {(launch.links?.webcast ||
              launch.links?.article ||
              launch.links?.wikipedia) && (
              <div>
                <span className="text-xs font-semibold text-gray-500 uppercase tracking-wide">
                  Links
                </span>
                <div className="mt-2 flex flex-wrap gap-2">
                  {launch.links.webcast && (
                    <a
                      href={launch.links.webcast}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm hover:bg-blue-200 transition-colors"
                    >
                      Webcast
                    </a>
                  )}
                  {launch.links.article && (
                    <a
                      href={launch.links.article}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm hover:bg-blue-200 transition-colors"
                    >
                      Article
                    </a>
                  )}
                  {launch.links.wikipedia && (
                    <a
                      href={launch.links.wikipedia}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="px-3 py-1 bg-blue-100 text-blue-800 rounded-md text-sm hover:bg-blue-200 transition-colors"
                    >
                      Wikipedia
                    </a>
                  )}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LaunchModal;

