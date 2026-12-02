"use client";

import { useEffect, useRef, useState } from "react";
import type { Map as LeafletMap } from "leaflet";
import "leaflet/dist/leaflet.css";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import { BILIRAN_BOUNDS, WEATHER_POINT } from "@/features/municipalities/data/biliran-weather";
import type { BiliranWeatherProps } from "@/features/municipalities/types";

export function BiliranLocationMap({ labels }: BiliranWeatherProps) {
  const container = useRef<HTMLElement>(null);
  const mapRef = useRef<LeafletMap | null>(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let disposed = false;
    let observer: ResizeObserver | undefined;
    let map: LeafletMap | undefined;
    let timeout: ReturnType<typeof setTimeout> | undefined;
    async function initialize() {
      try {
        const L = await import("leaflet");
        if (disposed || !container.current) return;
        const bounds = L.latLngBounds(BILIRAN_BOUNDS);
        map = L.map(container.current, {
          maxBounds: bounds.pad(0.05),
          maxBoundsViscosity: 1,
          maxZoom: 16,
          scrollWheelZoom: false,
          zoomSnap: 0.25,
        });
        mapRef.current = map;
        map.fitBounds(bounds, { padding: [16, 16] });
        map.setMinZoom(map.getZoom());
        const tiles = L.tileLayer("https://tile.openstreetmap.org/{z}/{x}/{y}.png", {
          attribution:
            '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
          bounds: bounds.pad(0.1),
          noWrap: true,
          maxZoom: 19,
        });
        timeout = setTimeout(() => {
          if (!disposed) setStatus("error");
        }, 15000);
        tiles.on("tileload", () => {
          clearTimeout(timeout);
          if (!disposed) setStatus("ready");
        });
        tiles.addTo(map);
        L.circleMarker(WEATHER_POINT, {
          radius: 7,
          color: "#012168",
          weight: 3,
          fillColor: "#ffd21c",
          fillOpacity: 1,
        })
          .addTo(map)
          .bindTooltip(labels.location, { permanent: true, direction: "right" });
        observer = new ResizeObserver(() => {
          if (!map) return;
          const showingProvince = map.getZoom() <= map.getMinZoom();
          map.invalidateSize();
          map.setMinZoom(0);
          const minimum = map.getBoundsZoom(bounds, false, L.point(32, 32));
          map.setMinZoom(minimum);
          if (showingProvince) {
            map.fitBounds(bounds, { padding: [16, 16], animate: false });
          } else {
            map.panInsideBounds(bounds, { animate: false });
          }
        });
        observer.observe(container.current);
      } catch {
        if (!disposed) setStatus("error");
      }
    }
    void initialize();
    return () => {
      disposed = true;
      clearTimeout(timeout);
      observer?.disconnect();
      map?.remove();
      mapRef.current = null;
    };
  }, [attempt, labels.location]);

  return (
    <Card className="overflow-hidden">
      <CardBody className="flex-none px-5 py-3">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <h3 className="text-xl font-bold">{labels.mapTitle}</h3>
          <button
            type="button"
            className="min-h-11 rounded-lg bg-blue-50 px-3 text-sm font-semibold disabled:opacity-50"
            disabled={status !== "ready"}
            onClick={() => mapRef.current?.fitBounds(BILIRAN_BOUNDS, { padding: [16, 16] })}
          >
            {labels.reset}
          </button>
        </div>
        <p className="mt-1 text-sm leading-5 text-slate-500">{labels.mapNote}</p>
      </CardBody>
      <div className="relative isolate min-h-80 flex-1 bg-blue-50">
        <section ref={container} aria-label={labels.mapLabel} className="absolute inset-0 z-0" />
        {status !== "ready" && (
          <output className="absolute inset-x-4 top-4 z-10 rounded-lg bg-white p-4 text-sm leading-6 shadow-sm">
            {status === "error" ? labels.mapError : labels.mapLoading}
            {status === "error" && (
              <button
                type="button"
                className="ml-3 min-h-11 font-semibold underline"
                onClick={() => {
                  setStatus("loading");
                  setAttempt(attempt + 1);
                }}
              >
                {labels.retry}
              </button>
            )}
          </output>
        )}
      </div>
      <CardFooter className="px-5 py-1!">
        <a
          href="https://www.openstreetmap.org/#map=11/11.655/124.44"
          target="_blank"
          rel="noreferrer"
          className="inline-flex min-h-11 items-center text-sm font-semibold underline underline-offset-4"
        >
          {labels.mapLink}
        </a>
      </CardFooter>
    </Card>
  );
}
