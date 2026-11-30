import { readFile } from "node:fs/promises";
import { join } from "node:path";
import { ImageResponse } from "next/og";

export const size = { width: 64, height: 64 };
export const contentType = "image/png";

export default async function Icon() {
  const mark = await readFile(join(process.cwd(), "public/images/logos/better-biliran-icon.png"));

  return new ImageResponse(
    // oxlint-disable-next-line nextjs/no-img-element -- ImageResponse requires a native image element to render the favicon PNG.
    <img
      src={`data:image/png;base64,${mark.toString("base64")}`}
      alt=""
      width={size.width}
      height={size.height}
    />,
    size,
  );
}
