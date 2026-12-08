import React, { useEffect, useMemo, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
import L from "leaflet";
import { Header } from "@/components/Layout/Header";
import { Footer } from "@/components/Layout/Footer";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Search, X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import { cn } from "@/lib/utils";
import "./MapExplorer.css";

type Ward = {
  id: number;
  name: string;
  issues: number;
  lat: number;
  lng: number;
};

type IssueFilter = "all" | "high" | "low";

/** Existing sample ward markers — preserved, not expanded with new claims. */
const WARDS: Ward[] = [
  { id: 1, name: "Ward 1 - Saheed Nagar", issues: 12, lat: 20.3019, lng: 85.8449 },
  { id: 2, name: "Ward 2 - Jayadev Vihar", issues: 8, lat: 20.2906, lng: 85.8243 },
  { id: 3, name: "Ward 3 - Khandagiri", issues: 15, lat: 20.2542, lng: 85.7785 },
  { id: 4, name: "Ward 4 - Patia", issues: 6, lat: 20.3497, lng: 85.8181 },
  { id: 5, name: "Ward 5 - Chandrasekharpur", issues: 10, lat: 20.3176, lng: 85.8048 },
  { id: 6, name: "Ward 6 - Old Town", issues: 18, lat: 20.2394, lng: 85.8336 },
  { id: 7, name: "Ward 7 - Unit-8", issues: 7, lat: 20.2625, lng: 85.8354 },
  { id: 8, name: "Ward 8 - Kalinga Nagar", issues: 9, lat: 20.2847, lng: 85.7784 },
];

const MAP_CENTER: [number, number] = [20.2961, 85.8245];

function createWardIcon(selected: boolean) {
  return L.divIcon({
    className: cn("civic-ward-marker", selected && "is-selected"),
    html: '<span class="civic-ward-marker-dot" aria-hidden="true"></span>',
    iconSize: selected ? [16, 16] : [14, 14],
    iconAnchor: selected ? [8, 8] : [7, 7],
  });
}

function FlyToWard({ ward }: { ward: Ward | null }) {
  const map = useMap();
  React.useEffect(() => {
    if (!ward) return;
    map.flyTo([ward.lat, ward.lng], 13, { duration: 0.6 });
  }, [ward, map]);
  return null;
}

function WardDetailBody({
  ward,
  onReport,
  onClose,
}: {
  ward: Ward;
  onReport: () => void;
  onClose: () => void;
}) {
  return (
    <div className="space-y-4">
      <div className="flex items-start justify-between gap-3">
        <div>
          <p className="text-xs font-medium text-muted-foreground">
            Ward {ward.id}
          </p>
          <h2 className="mt-1 text-lg font-medium tracking-tight text-foreground">
            {ward.name.replace(/^Ward \d+ - /, "")}
          </h2>
        </div>
        <Button
          type="button"
          variant="ghost"
          size="icon"
          className="h-8 w-8 shrink-0 text-muted-foreground"
          onClick={onClose}
          aria-label="Close ward details"
        >
          <X className="h-4 w-4" strokeWidth={1.5} />
        </Button>
      </div>

      <dl className="grid gap-3 border-y border-border py-4 text-sm">
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted-foreground">Sample active issues</dt>
          <dd className="font-medium tabular-nums text-foreground">
            {ward.issues}
          </dd>
        </div>
        <div className="flex items-baseline justify-between gap-4">
          <dt className="text-muted-foreground">Coordinates</dt>
          <dd className="font-mono text-xs tabular-nums text-muted-foreground">
            {ward.lat.toFixed(4)}, {ward.lng.toFixed(4)}
          </dd>
        </div>
      </dl>

      <p className="text-sm leading-relaxed text-muted-foreground">
        Marker counts on this map come from the existing ward sample set used
        for exploration. File a new report to add a live civic record.
      </p>

      <Button
        type="button"
        className="h-10 w-full rounded-md bg-primary text-sm font-medium text-primary-foreground shadow-none hover:bg-primary/90"
        onClick={onReport}
      >
        Report an issue
      </Button>
    </div>
  );
}

const MapExplorer = () => {
  const navigate = useNavigate();
  const [search, setSearch] = useState("");
  const [filter, setFilter] = useState<IssueFilter>("all");
  const [selectedId, setSelectedId] = useState<number | null>(null);
  const [mobileDetailOpen, setMobileDetailOpen] = useState(false);

  const visibleWards = useMemo(() => {
    return WARDS.filter((ward) => {
      const matchesSearch = ward.name
        .toLowerCase()
        .includes(search.toLowerCase().trim());
      const matchesFilter =
        filter === "all" ||
        (filter === "high" ? ward.issues >= 12 : ward.issues < 12);
      return matchesSearch && matchesFilter;
    });
  }, [search, filter]);

  const defaultIcon = useMemo(() => createWardIcon(false), []);
  const selectedIcon = useMemo(() => createWardIcon(true), []);

  const selectedWard =
    visibleWards.find((w) => w.id === selectedId) ?? null;

  useEffect(() => {
    if (
      selectedId != null &&
      !visibleWards.some((ward) => ward.id === selectedId)
    ) {
      setSelectedId(null);
      setMobileDetailOpen(false);
    }
  }, [visibleWards, selectedId]);

  const selectWard = (ward: Ward) => {
    setSelectedId(ward.id);
    if (typeof window !== "undefined" && window.matchMedia("(max-width: 1023px)").matches) {
      setMobileDetailOpen(true);
    }
  };

  const clearSelection = () => {
    setSelectedId(null);
    setMobileDetailOpen(false);
  };

  const filterOptions: { value: IssueFilter; label: string }[] = [
    { value: "all", label: "All wards" },
    { value: "high", label: "Higher count" },
    { value: "low", label: "Lower count" },
  ];

  return (
    <div className="flex min-h-screen flex-col bg-background">
      <Header />

      <main className="flex flex-1 flex-col">
        <section className="border-b border-border">
          <div className="container mx-auto max-w-7xl px-4 py-6 sm:px-6 sm:py-8 lg:px-8">
            <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
              <div className="max-w-2xl">
                <button
                  type="button"
                  onClick={() => navigate("/")}
                  className="text-sm text-muted-foreground transition-colors hover:text-foreground focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring"
                >
                  Back to home
                </button>
                <h1 className="mt-3 text-2xl font-medium tracking-tight text-foreground sm:text-3xl">
                  Map explorer
                </h1>
                <p className="mt-2 text-sm leading-relaxed text-muted-foreground sm:text-base">
                  Browse Bhubaneswar wards on the map. Search or filter markers,
                  then open a ward to inspect its sample issue count.
                </p>
              </div>
              <p className="text-sm tabular-nums text-muted-foreground">
                {visibleWards.length} of {WARDS.length} wards shown
              </p>
            </div>

            <div className="mt-6 flex flex-col gap-3 lg:flex-row lg:items-center">
              <div className="relative min-w-0 flex-1">
                <Search
                  className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-muted-foreground"
                  strokeWidth={1.5}
                  aria-hidden="true"
                />
                <Input
                  value={search}
                  onChange={(event) => setSearch(event.target.value)}
                  placeholder="Search by ward name or area"
                  aria-label="Search wards"
                  className="h-10 border-border bg-background pl-9"
                />
              </div>

              <div
                className="flex flex-wrap gap-2"
                role="group"
                aria-label="Filter wards by sample issue count"
              >
                {filterOptions.map((option) => {
                  const active = filter === option.value;
                  return (
                    <Button
                      key={option.value}
                      type="button"
                      size="sm"
                      variant={active ? "default" : "outline"}
                      aria-pressed={active}
                      className={cn(
                        "h-9 rounded-md shadow-none",
                        active
                          ? "bg-primary text-primary-foreground"
                          : "border-border bg-transparent text-foreground hover:bg-muted"
                      )}
                      onClick={() => setFilter(option.value)}
                    >
                      {option.label}
                    </Button>
                  );
                })}
              </div>
            </div>
          </div>
        </section>

        <section className="container mx-auto flex max-w-7xl flex-1 flex-col px-4 py-4 sm:px-6 sm:py-6 lg:px-8">
          <div className="grid min-h-0 flex-1 gap-4 lg:grid-cols-12 lg:gap-0 lg:overflow-hidden lg:rounded-md lg:border lg:border-border">
            <div className="map-explorer-canvas relative h-[min(70vh,36rem)] overflow-hidden rounded-md border border-border lg:col-span-8 lg:h-auto lg:min-h-[36rem] lg:rounded-none lg:border-0 lg:border-r">
              {visibleWards.length === 0 ? (
                <div className="flex h-full min-h-[20rem] flex-col items-center justify-center gap-2 bg-muted/30 px-6 text-center">
                  <p className="text-sm font-medium text-foreground">
                    No wards match these filters
                  </p>
                  <p className="max-w-sm text-sm text-muted-foreground">
                    Clear the search or choose All wards to show markers again.
                  </p>
                  <Button
                    type="button"
                    variant="outline"
                    className="mt-2 h-9 border-border"
                    onClick={() => {
                      setSearch("");
                      setFilter("all");
                    }}
                  >
                    Reset filters
                  </Button>
                </div>
              ) : (
                <MapContainer
                  center={MAP_CENTER}
                  zoom={11}
                  className="h-full w-full"
                  scrollWheelZoom
                >
                  <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                  />
                  <FlyToWard ward={selectedWard} />
                  {visibleWards.map((ward) => (
                    <Marker
                      key={ward.id}
                      position={[ward.lat, ward.lng]}
                      icon={
                        selectedId === ward.id ? selectedIcon : defaultIcon
                      }
                      eventHandlers={{
                        click: () => selectWard(ward),
                      }}
                    >
                      <Popup>
                        <strong className="block text-sm font-medium">
                          {ward.name}
                        </strong>
                        <span className="mt-1 block text-xs text-muted-foreground">
                          Sample active issues: {ward.issues}
                        </span>
                      </Popup>
                    </Marker>
                  ))}
                </MapContainer>
              )}
            </div>

            <aside className="flex min-h-0 flex-col lg:col-span-4">
              <div className="hidden border-b border-border px-4 py-3 lg:block">
                <p className="text-xs font-medium text-muted-foreground">
                  Wards
                </p>
              </div>

              {selectedWard && (
                <div className="hidden border-b border-border px-4 py-4 lg:block">
                  <WardDetailBody
                    ward={selectedWard}
                    onReport={() => navigate("/report")}
                    onClose={clearSelection}
                  />
                </div>
              )}

              <ul className="divide-y divide-border border border-border lg:max-h-[36rem] lg:flex-1 lg:overflow-y-auto lg:border-0">
                {visibleWards.length === 0 ? (
                  <li className="px-4 py-8 text-sm text-muted-foreground">
                    No wards to list for the current search and filter.
                  </li>
                ) : (
                  visibleWards.map((ward) => {
                    const active = selectedId === ward.id;
                    return (
                      <li key={ward.id}>
                        <button
                          type="button"
                          onClick={() => selectWard(ward)}
                          className={cn(
                            "flex w-full items-start justify-between gap-3 px-4 py-3.5 text-left transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-inset focus-visible:ring-ring",
                            active
                              ? "bg-muted"
                              : "bg-background hover:bg-muted/50"
                          )}
                          aria-pressed={active}
                        >
                          <span className="min-w-0">
                            <span className="block text-sm font-medium text-foreground">
                              {ward.name}
                            </span>
                            <span className="mt-0.5 block text-xs text-muted-foreground">
                              Sample active issues: {ward.issues}
                            </span>
                          </span>
                          <span
                            className={cn(
                              "mt-1 h-2 w-2 shrink-0 rounded-full",
                              active ? "bg-primary" : "bg-border"
                            )}
                            aria-hidden="true"
                          />
                        </button>
                      </li>
                    );
                  })
                )}
              </ul>
            </aside>
          </div>
        </section>
      </main>

      <Sheet
        open={mobileDetailOpen && !!selectedWard}
        onOpenChange={(open) => {
          setMobileDetailOpen(open);
          if (!open) setSelectedId(null);
        }}
      >
        <SheetContent
          side="bottom"
          className="max-h-[80vh] border-border bg-background lg:hidden"
        >
          <SheetHeader className="sr-only">
            <SheetTitle>Ward details</SheetTitle>
          </SheetHeader>
          {selectedWard ? (
            <div className="pt-2">
              <WardDetailBody
                ward={selectedWard}
                onReport={() => {
                  setMobileDetailOpen(false);
                  navigate("/report");
                }}
                onClose={clearSelection}
              />
            </div>
          ) : null}
        </SheetContent>
      </Sheet>

      <Footer />
    </div>
  );
};

export default MapExplorer;
