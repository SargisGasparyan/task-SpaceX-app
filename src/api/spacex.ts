import apiClient from "./axios";
import type { Launch, Rocket } from "@/types";

export const spacexApi = {
  getUpcomingLaunches: (): Promise<{ data: Launch[] }> =>
    apiClient.get("launches/upcoming"),

  getPastLaunches: (): Promise<{ data: Launch[] }> =>
    apiClient.get("launches/past"),

  getRocketById: (rocketId: string): Promise<{ data: Rocket }> =>
    apiClient.get(`rockets/${rocketId}`),
};
