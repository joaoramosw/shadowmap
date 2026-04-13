export type City =
  | "Salvador"
  | "Camaçari"
  | "Lauro de Freitas"
  | "Simões Filho";

export type HeatLevel = "low" | "medium" | "high" | "extreme";
export type ShadeLevel = "good" | "moderate" | "low" | "none";
export type IssueType =
  | "heat_island"
  | "low_tree_cover"
  | "exposed_transit_stop"
  | "paved_open_area"
  | "school_route";
export type Priority = "low" | "medium" | "high" | "critical";

export interface PointFeature {
  id: string;
  city: City;
  neighborhood: string;
  lat: number;
  lng: number;
  heatLevel: HeatLevel;
  shadeLevel: ShadeLevel;
  issueType: IssueType;
  description: string;
  priority: Priority;
}

export interface HeatZone {
  id: string;
  city: City;
  name: string;
  coordinates: [number, number][];
  intensity: HeatLevel;
}

export interface FiltersState {
  city: City | "all";
  issueType: IssueType | "all";
  priority: Priority | "all";
}

export type PointFormValues = Omit<PointFeature, "id">;
