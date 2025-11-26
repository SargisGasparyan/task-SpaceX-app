import type { LaunchWithRocket } from "@/types";

export const filterLaunchesByName = (
  launches: LaunchWithRocket[],
  searchQuery: string
): LaunchWithRocket[] => {
  if (!searchQuery.trim()) {
    return launches;
  }

  const query = searchQuery.toLowerCase().trim();

  return launches.filter((launch) =>
    launch.name.toLowerCase().includes(query)
  );
};

