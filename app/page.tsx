import ShadowMapDashboard from "@/components/ShadowMapDashboard";
import heatZonesData from "@/data/heatZones.json";
import pointsData from "@/data/points.json";
import type { HeatZone, PointFeature } from "@/types";

export default function Home() {
  return (
    <ShadowMapDashboard
      initialHeatZones={heatZonesData as HeatZone[]}
      initialPoints={pointsData as PointFeature[]}
    />
  );
}
