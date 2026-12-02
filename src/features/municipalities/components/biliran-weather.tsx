"use client";

import { useEffect, useState } from "react";
import { Card, CardBody, CardFooter } from "@/components/ui/card";
import {
  parseForecast,
  weatherCondition,
  WEATHER_URL,
} from "@/features/municipalities/data/biliran-weather";
import type { BiliranForecast, BiliranWeatherProps } from "@/features/municipalities/types";

const dateFormatter = new Intl.DateTimeFormat("en-PH", {
  weekday: "short",
  month: "short",
  day: "numeric",
  timeZone: "Asia/Manila",
});
const timeFormatter = new Intl.DateTimeFormat("en-PH", {
  month: "short",
  day: "numeric",
  hour: "numeric",
  minute: "2-digit",
  timeZone: "Asia/Manila",
});
const value = (number: number | null, unit: string) =>
  number === null ? "—" : `${Math.round(number)}${unit}`;

export function BiliranWeather({ labels }: BiliranWeatherProps) {
  const [forecast, setForecast] = useState<BiliranForecast | null>(null);
  const [status, setStatus] = useState("loading");
  const [attempt, setAttempt] = useState(0);

  useEffect(() => {
    let disposed = false;
    let active: AbortController | undefined;
    async function load() {
      if (active) return;
      const controller = new AbortController();
      active = controller;
      const timeout = setTimeout(() => controller.abort(), 15000);
      try {
        const response = await fetch(WEATHER_URL, { signal: controller.signal });
        if (!response.ok) throw new Error("Weather unavailable");
        const data = parseForecast(await response.json());
        if (!disposed) {
          setForecast(data);
          setStatus("ready");
        }
      } catch {
        if (!disposed) {
          setForecast(null);
          setStatus("error");
        }
      } finally {
        clearTimeout(timeout);
        active = undefined;
      }
    }
    void load();
    const timer = setInterval(
      () => {
        void load();
      },
      30 * 60 * 1000,
    );
    return () => {
      disposed = true;
      active?.abort();
      clearInterval(timer);
    };
  }, [attempt]);

  return (
    <Card className="overflow-hidden">
      <CardBody className="px-5 py-4">
        <h3 className="text-xl font-bold">{labels.forecastTitle}</h3>
        <p className="mt-1 text-sm leading-5 text-slate-500">{labels.reference}</p>
        {!forecast && (
          <output className="flex min-h-64 flex-1 flex-col items-center justify-center gap-4 text-center text-slate-500">
            <span>{status === "error" ? labels.error : labels.loading}</span>
            {status === "error" && (
              <button
                type="button"
                className="min-h-11 rounded-lg bg-brand-blue px-5 font-semibold text-white"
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
        {forecast && (
          <>
            <div className="mt-3 rounded-xl bg-brand-blue px-4 py-3 text-white">
              <p className="text-sm text-blue-100">
                {labels.current} · {labels.location}
              </p>
              <div className="mt-2 flex flex-wrap items-center gap-x-5 gap-y-2">
                <p className="text-4xl font-bold tracking-tight">
                  {value(forecast.temperature, "°C")}
                </p>
                <div>
                  <p className="font-semibold text-brand-yellow">
                    {labels.conditions[weatherCondition(forecast.code)]}
                  </p>
                  <p className="mt-1 text-sm text-blue-100">
                    {labels.feelsLike} {value(forecast.feelsLike, "°C")}
                  </p>
                </div>
              </div>
              <dl className="mt-3 flex flex-wrap gap-x-5 gap-y-1 border-t border-white/20 pt-2 text-sm">
                <div className="flex gap-2">
                  <dt className="text-blue-100">{labels.humidity}</dt>
                  <dd className="font-semibold">{value(forecast.humidity, "%")}</dd>
                </div>
                <div className="flex gap-2">
                  <dt className="text-blue-100">{labels.wind}</dt>
                  <dd className="font-semibold">{value(forecast.wind, " km/h")}</dd>
                </div>
              </dl>
            </div>
            <table className="mt-3 w-full text-left text-sm">
              <caption className="mb-2 text-left font-semibold">{labels.outlook}</caption>
              <thead className="text-xs text-slate-500">
                <tr>
                  <th scope="col" className="pb-2 pr-2 font-normal">
                    {labels.day}
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-normal">
                    {labels.forecast}
                  </th>
                  <th scope="col" className="pb-2 pr-2 font-normal">
                    <span className="sr-only">
                      {labels.high} / {labels.low}{" "}
                    </span>
                    °C
                  </th>
                  <th scope="col" className="pb-2 text-right font-normal">
                    {labels.rain}
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-100 border-t border-slate-100">
                {forecast.days.map((day) => (
                  <tr key={day.date}>
                    <th scope="row" className="py-2 pr-2 font-semibold">
                      <time dateTime={day.date}>
                        {day.date === forecast.time.slice(0, 10)
                          ? labels.today
                          : dateFormatter.format(new Date(`${day.date}T12:00:00+08:00`))}
                      </time>
                    </th>
                    <td className="py-2 pr-2 text-slate-500">
                      {labels.conditions[weatherCondition(day.code)]}
                    </td>
                    <td className="py-2 pr-2 whitespace-nowrap">
                      <span className="sr-only">{labels.high} </span>
                      <strong>{value(day.high, "°")}</strong>
                      <span className="mx-1 text-slate-400">/</span>
                      <span className="sr-only">{labels.low} </span>
                      <span className="text-slate-500">{value(day.low, "°")}</span>
                    </td>
                    <td className="py-2 text-right text-slate-500">{value(day.rain, "%")}</td>
                  </tr>
                ))}
              </tbody>
            </table>
            <p className="mt-3 text-xs leading-5 text-slate-500">
              {labels.validAt} {timeFormatter.format(new Date(`${forecast.time}+08:00`))} ·{" "}
              {labels.timezone}
            </p>
            <p className="text-xs leading-5 text-slate-500">{labels.modelNote}</p>
          </>
        )}
        <noscript>
          <p className="mt-4 text-sm">{labels.error}</p>
        </noscript>
      </CardBody>
      <CardFooter className="flex flex-wrap items-center justify-between gap-x-4 gap-y-1 px-5 py-1! text-sm">
        <a
          href="https://open-meteo.com/"
          className="inline-flex min-h-11 items-center underline underline-offset-4"
        >
          {labels.source}
        </a>
        <a
          href="https://www.pagasa.dost.gov.ph/"
          className="inline-flex min-h-11 items-center font-semibold underline underline-offset-4"
        >
          {labels.advisories}
        </a>
      </CardFooter>
    </Card>
  );
}
