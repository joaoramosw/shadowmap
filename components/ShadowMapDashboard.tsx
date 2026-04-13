"use client";

import dynamic from "next/dynamic";
import { useState } from "react";
import { AlertTriangle, MapPinned, Trees } from "lucide-react";

import FiltersBar from "@/components/FiltersBar";
import Legend from "@/components/Legend";
import Sidebar from "@/components/Sidebar";
import { cn, sortPointsByCriticality } from "@/lib/utils";
import type {
  FiltersState,
  HeatZone,
  PointFeature,
  PointFormValues,
} from "@/types";

const DynamicMapView = dynamic(() => import("@/components/MapView"), {
  ssr: false,
  loading: () => (
    <div className="flex h-full min-h-[62vh] items-center justify-center rounded-[28px] bg-[rgba(255,255,255,0.52)] text-sm text-emerald-950/70">
      Carregando mapa interativo...
    </div>
  ),
});

interface ShadowMapDashboardProps {
  initialPoints: PointFeature[];
  initialHeatZones: HeatZone[];
}

const initialFilters: FiltersState = {
  city: "all",
  issueType: "all",
  priority: "all",
};

export default function ShadowMapDashboard({
  initialPoints,
  initialHeatZones,
}: ShadowMapDashboardProps) {
  const [points, setPoints] = useState(initialPoints);
  const [filters, setFilters] = useState<FiltersState>(initialFilters);
  const [selectedPointId, setSelectedPointId] = useState<string | null>(
    initialPoints[0]?.id ?? null,
  );
  const [draftLocation, setDraftLocation] = useState<{
    lat: number;
    lng: number;
  } | null>(null);
  const [isFormOpen, setIsFormOpen] = useState(false);

  const filteredPoints = points.filter((point) => {
    const matchesCity = filters.city === "all" || point.city === filters.city;
    const matchesIssue =
      filters.issueType === "all" || point.issueType === filters.issueType;
    const matchesPriority =
      filters.priority === "all" || point.priority === filters.priority;

    return matchesCity && matchesIssue && matchesPriority;
  });

  const visibleHeatZones = initialHeatZones.filter(
    (zone) => filters.city === "all" || zone.city === filters.city,
  );

  const effectiveSelectedPointId = filteredPoints.some(
    (point) => point.id === selectedPointId,
  )
    ? selectedPointId
    : filteredPoints[0]?.id ?? null;

  const selectedPoint =
    points.find((point) => point.id === effectiveSelectedPointId) ?? null;
  const criticalPoints = sortPointsByCriticality(filteredPoints).slice(0, 5);
  const criticalCount = filteredPoints.filter(
    (point) => point.priority === "critical",
  ).length;

  function handlePointSubmit(values: PointFormValues) {
    const newPoint: PointFeature = {
      id: `local-${Date.now()}`,
      ...values,
      neighborhood: values.neighborhood.trim(),
      description: values.description.trim(),
    };

    setPoints((currentPoints) => [newPoint, ...currentPoints]);
    setSelectedPointId(newPoint.id);
    setFilters(initialFilters);
    setDraftLocation(null);
    setIsFormOpen(false);
  }

  function handleMapPick(location: { lat: number; lng: number }) {
    setDraftLocation(location);
    setIsFormOpen(true);
  }

  return (
    <main className="min-h-screen">
      <div className="mx-auto flex max-w-[1600px] flex-col gap-4 px-4 py-4 md:px-6 md:py-6">
        <header className="glass-panel overflow-hidden rounded-[30px] p-5 md:p-6">
          <div className="flex flex-col gap-5 xl:flex-row xl:items-end xl:justify-between">
            <div className="max-w-3xl space-y-3">
              <span className="inline-flex items-center rounded-full bg-emerald-900 px-3 py-1 text-[11px] font-semibold uppercase tracking-[0.24em] text-emerald-50">
                ShadowMap
              </span>
              <div>
                <h1 className="font-display text-3xl font-semibold tracking-tight text-emerald-950 md:text-4xl">
                  Mapeamento coletivo de calor urbano e baixa arborização
                </h1>
                <p className="mt-2 max-w-2xl text-sm leading-6 text-emerald-950/72 md:text-base">
                  MVP acadêmico para visualizar zonas críticas e registrar novos
                  pontos em Salvador, Camaçari, Lauro de Freitas e Simões
                  Filho.
                </p>
              </div>
            </div>

            <div className="grid gap-3 sm:grid-cols-3">
              <MetricCard
                icon={MapPinned}
                label="Pontos monitorados"
                value={String(filteredPoints.length)}
                tone="emerald"
              />
              <MetricCard
                icon={AlertTriangle}
                label="Ocorrências críticas"
                value={String(criticalCount)}
                tone="amber"
              />
              <MetricCard
                icon={Trees}
                label="Cidades ativas"
                value="4"
                tone="teal"
              />
            </div>
          </div>
        </header>

        <FiltersBar
          filters={filters}
          totalPoints={points.length}
          filteredPoints={filteredPoints.length}
          onFiltersChange={setFilters}
          onOpenForm={() => setIsFormOpen(true)}
        />

        <div className="grid gap-4 xl:grid-cols-[minmax(0,1.5fr)_420px]">
          <section className="glass-panel relative min-h-[62vh] overflow-hidden rounded-[30px] p-2">
            <DynamicMapView
              draftLocation={draftLocation}
              points={filteredPoints}
              selectedPointId={effectiveSelectedPointId}
              visibleHeatZones={visibleHeatZones}
              onMapPick={handleMapPick}
              onSelectPoint={setSelectedPointId}
            />
            <Legend className="absolute inset-x-3 bottom-3 z-[500] md:inset-x-auto md:left-3" />
          </section>

          <Sidebar
            criticalPoints={criticalPoints}
            draftLocation={draftLocation}
            isFormOpen={isFormOpen}
            selectedPoint={selectedPoint}
            totalPoints={points.length}
            onCloseForm={() => setIsFormOpen(false)}
            onOpenForm={() => setIsFormOpen(true)}
            onSelectPoint={setSelectedPointId}
            onSubmitPoint={handlePointSubmit}
          />
        </div>
      </div>
    </main>
  );
}

interface MetricCardProps {
  icon: React.ComponentType<{ className?: string }>;
  label: string;
  value: string;
  tone: "emerald" | "amber" | "teal";
}

function MetricCard({ icon: Icon, label, value, tone }: MetricCardProps) {
  return (
    <div
      className={cn(
        "card-strong rounded-[24px] px-4 py-4",
        tone === "emerald" && "bg-emerald-50/80",
        tone === "amber" && "bg-amber-50/85",
        tone === "teal" && "bg-teal-50/80",
      )}
    >
      <div className="flex items-center gap-3">
        <div className="rounded-2xl bg-white/85 p-2 text-emerald-950">
          <Icon className="h-5 w-5" />
        </div>
        <div>
          <p className="text-[11px] font-semibold uppercase tracking-[0.18em] text-emerald-950/55">
            {label}
          </p>
          <p className="mt-1 font-display text-2xl font-semibold text-emerald-950">
            {value}
          </p>
        </div>
      </div>
    </div>
  );
}
