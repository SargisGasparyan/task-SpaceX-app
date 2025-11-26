import type { LaunchWithRocket } from "@/types";

export const formatDate = (dateString: string): string => {
  return new Date(dateString).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

export const getLaunchStatus = (launch: LaunchWithRocket): string | null => {
  if (launch.upcoming) {
    return "Upcoming";
  }
  if (launch.success !== undefined && launch.success !== null) {
    return launch.success ? "Success" : "Failure";
  }
  return null;
};

export const getStatusColor = (status: string | null): string => {
  if (status === "Success") {
    return "bg-green-100 text-green-800";
  }
  if (status === "Failure") {
    return "bg-red-100 text-red-800";
  }
  return "bg-blue-100 text-blue-800";
};
