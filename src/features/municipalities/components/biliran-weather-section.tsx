import { BiliranLocationMap } from "@/features/municipalities/components/biliran-location-map";
import { BiliranWeather } from "@/features/municipalities/components/biliran-weather";
import { getTranslations } from "@/lib/i18n";

export async function BiliranWeatherSection() {
  const t = await getTranslations();
  const labels = t("municipalities.weather", { returnObjects: true });
  return (
    <section
      id="biliran-weather"
      aria-labelledby="biliran-weather-heading"
      className="page-container pb-8 sm:pb-10"
    >
      <h2 id="biliran-weather-heading" className="section-heading">
        {labels.heading}
      </h2>
      <p className="mt-2 text-sm leading-6 text-slate-500">{labels.description}</p>
      <div className="card-grid mt-5 grid gap-4 lg:grid-cols-2">
        <BiliranLocationMap labels={labels} />
        <BiliranWeather labels={labels} />
      </div>
    </section>
  );
}
