import { useState, useMemo } from "react";
import { usePastLaunches } from "@/hooks/useLaunches";
import { filterLaunchesByName } from "@/helpers";
import type { LaunchWithRocket } from "@/types";
import LaunchList from "@/components/LaunchList";
import { LaunchItemSkeleton } from "@/components/skeletons";
import SearchBar from "@/components/SearchBar";
import { LaunchModal } from "@/components/modal";
import ErrorComponent from "@/components/ErrorComponent";

function Past() {
  const { data: launches = [], isLoading: loading, error } = usePastLaunches();

  const [searchQuery, setSearchQuery] = useState("");
  const [selectedLaunch, setSelectedLaunch] = useState<LaunchWithRocket | null>(
    null
  );
  const [isModalOpen, setIsModalOpen] = useState(false);

  const filteredLaunches = useMemo(
    () => filterLaunchesByName(launches, searchQuery),
    [launches, searchQuery]
  );

  if (loading && !launches.length) {
    return (
      <div className="container mx-auto px-4 py-8">
        <h1 className="text-3xl font-bold text-gray-900 mb-6">Past Launches</h1>
        <ul className="list-none">
          {[...Array(5)].map((_, index) => (
            <LaunchItemSkeleton key={index} />
          ))}
        </ul>
      </div>
    );
  }

  if (error) {
    return <ErrorComponent title="Past Launches" error={error} />;
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <h1 className="text-3xl font-bold text-gray-900 mb-6">Past Launches</h1>
      <SearchBar
        value={searchQuery}
        onChange={setSearchQuery}
        placeholder="Search missions by name..."
      />
      <LaunchList
        launches={filteredLaunches}
        searchQuery={searchQuery}
        emptyMessage="No past launches found."
        onLaunchClick={(launch) => {
          setSelectedLaunch(launch);
          setIsModalOpen(true);
        }}
      />
      <LaunchModal
        launch={selectedLaunch}
        isOpen={isModalOpen}
        onClose={() => {
          setIsModalOpen(false);
          setSelectedLaunch(null);
        }}
      />
    </div>
  );
}

export default Past;
