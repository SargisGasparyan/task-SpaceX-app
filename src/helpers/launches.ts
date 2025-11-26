import { spacexApi } from "@/api";
import type { Launch, LaunchWithRocket, Rocket } from "@/types";

const enrichLaunchWithRocket = async (
  launch: Launch
): Promise<LaunchWithRocket> => {
  const rocketResponse = await spacexApi.getRocketById(launch.rocket);
  const rocket: Rocket = rocketResponse.data;

  return {
    ...launch,
    rocket,
  };
};

export const enrichLaunchesWithRockets = async (
  launches: Launch[]
): Promise<LaunchWithRocket[]> => {
  const launchesWithRockets = await Promise.all(
    launches.map((launch) => enrichLaunchWithRocket(launch))
  );

  return launchesWithRockets;
};
