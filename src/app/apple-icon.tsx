/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain <img>; next/image does not apply here. */
import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"

export const size = { width: 180, height: 180 }
export const contentType = "image/png"

/** Home screen icon for iOS: the dog mark centered on the brand mist color. */
export default async function AppleIcon() {
  const mark = await readFile(path.join(process.cwd(), "public", "logo", "rainbow-paws-dog-mark.png"))

  return new ImageResponse(
    (
      <div
        style={{
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          justifyContent: "center",
          background: "#f2f8f6",
        }}
      >
        <img
          src={`data:image/png;base64,${mark.toString("base64")}`}
          alt=""
          width={128}
          height={150}
        />
      </div>
    ),
    size,
  )
}
