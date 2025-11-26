import type { LaunchWithRocket } from "@/types";
import { formatDate, getLaunchStatus, getStatusColor } from "@/helpers/format";
import { useModal } from "@/hooks/useModal";
import Header from "./Header";
import PatchImage from "./PatchImage";
import InfoField from "./InfoField";
import Links from "./Links";

interface LaunchModalProps {
  launch: LaunchWithRocket | null;
  isOpen: boolean;
  onClose: () => void;
}

function LaunchModal({ launch, isOpen, onClose }: LaunchModalProps) {
  useModal({ isOpen, onClose });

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
        <Header title={launch.name} onClose={onClose} />

        <div className="p-6">
          {patchUrl && (
            <div
              className="flex justify-center mb-6"
              key={`patch-${launch.id}`}
            >
              <PatchImage
                patchUrl={patchUrl}
                alt={`${launch.name} patch`}
              />
            </div>
          )}

          <div className="space-y-4">
            {status && (
              <InfoField label="Status">
                <span
                  className={`inline-block px-4 py-2 rounded-full text-sm font-semibold ${statusColor}`}
                >
                  {status}
                </span>
              </InfoField>
            )}

            <InfoField label="Launch Date">
              <p className="text-gray-900">{formatDate(launch.date_utc)}</p>
            </InfoField>

            <InfoField label="Rocket">
              <p className="text-gray-900">{launch.rocket.name}</p>
            </InfoField>

            {launch.details && (
              <InfoField label="Description">
                <p className="text-gray-900 leading-relaxed">
                  {launch.details}
                </p>
              </InfoField>
            )}

            {launch.links && <Links links={launch.links} />}
          </div>
        </div>
      </div>
    </div>
  );
}

export default LaunchModal;

