import type { LaunchWithRocket } from "@/types";
import LaunchItem from "./LaunchItem";

interface LaunchListProps {
  launches: LaunchWithRocket[];
  searchQuery: string;
  emptyMessage: string;
  onLaunchClick: (launch: LaunchWithRocket) => void;
}

function LaunchList({
  launches,
  searchQuery,
  emptyMessage,
  onLaunchClick,
}: LaunchListProps) {
  if (launches.length === 0) {
    return (
      <p className="text-gray-600">
        {searchQuery.trim()
          ? `No launches found matching "${searchQuery}"`
          : emptyMessage}
      </p>
    );
  }

  return (
    <ul className="list-none">
      {launches.map((launch) => (
        <LaunchItem
          key={launch.id}
          launch={launch}
          onClick={() => onLaunchClick(launch)}
        />
      ))}
    </ul>
  );
}

export default LaunchList;
