// SpaceX API Types

export interface Rocket {
  id: string;
  name: string;
  type: string;
  description?: string;
  active?: boolean;
  company?: string;
  country?: string;
  first_flight?: string;
  height?: {
    meters: number;
    feet: number;
  };
  diameter?: {
    meters: number;
    feet: number;
  };
  mass?: {
    kg: number;
    lb: number;
  };
  [key: string]: unknown;
}

export interface Launch {
  id: string;
  name: string;
  date_utc: string;
  date_local: string;
  rocket: string;
  success?: boolean;
  upcoming?: boolean;
  details?: string;
  links?: {
    patch?: {
      small?: string;
      large?: string;
    };
    webcast?: string;
    article?: string;
    wikipedia?: string;
  };
  [key: string]: unknown;
}

export interface LaunchWithRocket {
  id: string;
  name: string;
  date_utc: string;
  date_local: string;
  rocket: Rocket;
  success?: boolean;
  upcoming?: boolean;
  details?: string;
  links?: {
    patch?: {
      small?: string;
      large?: string;
    };
    webcast?: string;
    article?: string;
    wikipedia?: string;
  };
  [key: string]: unknown;
}
