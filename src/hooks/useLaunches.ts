import { useQuery } from "@tanstack/react-query";
import { spacexApi } from "@/api";
import { enrichLaunchesWithRockets } from "@/helpers/launches";
import type { LaunchWithRocket } from "@/types";

export const useUpcomingLaunches = () => {
  return useQuery<LaunchWithRocket[]>({
    queryKey: ["launches", "upcoming"],
    queryFn: async () => {
      const response = await spacexApi.getUpcomingLaunches();
      return enrichLaunchesWithRockets(response.data);
    },
  });
};

export const usePastLaunches = () => {
  return useQuery<LaunchWithRocket[]>({
    queryKey: ["launches", "past"],
    queryFn: async () => {
      const response = await spacexApi.getPastLaunches();
      return enrichLaunchesWithRockets(response.data);
    },
  });
};

