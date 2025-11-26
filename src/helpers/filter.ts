import type { LaunchWithRocket } from "@/types";

/**
 * Filters launches by mission name (case-insensitive partial match)
 * @param launches - Array of launches to filter
 * @param searchQuery - Search query string
 * @returns Filtered array of launches
 */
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

