/* eslint-disable @next/next/no-img-element -- ImageResponse renders plain <img>; next/image does not apply here. */
import { readFile } from "node:fs/promises"
import path from "node:path"
import { ImageResponse } from "next/og"
import sharp from "sharp"
import { heroPortrait } from "@/lib/data/business"
import { shareImage } from "@/lib/data/page-metadata"

export const alt = shareImage.alt
export const size = { width: shareImage.width, height: shareImage.height }
export const contentType = "image/png"

const mist = "#f2f8f6"
const tint = "#d9f4f3"
const rainbow = ["#e8594f", "#f59a3d", "#f7c948", "#5dbb8a", "#14bfc4", "#3f6fd8", "#8b6bd9"]

const arch = { width: 452, height: 566, band: 12 }
const photo = {
  width: arch.width - arch.band * rainbow.length * 2,
  height: arch.height - arch.band * rainbow.length,
}

function publicFile(src: string) {
  return path.join(process.cwd(), "public", src)
}

function dataUrl(buffer: Buffer, type: string) {
  return `data:${type};base64,${buffer.toString("base64")}`
}

/** Share preview for iMessage, Instagram DMs, and social cards, built from the real hero assets. */
export default async function OpengraphImage() {
  // The image renderer cannot read WebP, so the hero photo is cropped to the arch and re-encoded.
  const [portrait, logo] = await Promise.all([
    sharp(publicFile(heroPortrait.src))
      .resize(photo.width, photo.height, { fit: "cover", position: "north" })
      .jpeg({ quality: 86 })
      .toBuffer(),
    readFile(publicFile("logo/rainbow-paws-logo-transparent.png")),
  ])

  // Each band is a rounded-top box inset by one band width, like the hero arch in CSS.
  const nestedArch = rainbow.reduceRight<React.ReactNode>(
    (inner, color, index) => {
      const width = arch.width - arch.band * index * 2
      return (
        <div
          style={{
            display: "flex",
            width,
            height: arch.height - arch.band * index,
            padding: `${arch.band}px ${arch.band}px 0`,
            borderTopLeftRadius: width / 2,
            borderTopRightRadius: width / 2,
            background: color,
          }}
        >
          {inner}
        </div>
      )
    },
    <img
      src={dataUrl(portrait, "image/jpeg")}
      alt=""
      width={photo.width}
      height={photo.height}
      style={{
        borderTopLeftRadius: photo.width / 2,
        borderTopRightRadius: photo.width / 2,
      }}
    />,
  )

  return new ImageResponse(
    (
      <div
        style={{
          position: "relative",
          display: "flex",
          width: "100%",
          height: "100%",
          alignItems: "center",
          background: mist,
        }}
      >
        <div
          style={{
            position: "absolute",
            right: 40,
            bottom: -120,
            width: 640,
            height: 560,
            borderRadius: "50%",
            background: tint,
          }}
        />
        <img
          src={dataUrl(logo, "image/png")}
          alt=""
          width={420}
          height={440}
          style={{ marginLeft: 110 }}
        />
        <div style={{ position: "absolute", right: 120, bottom: 0, display: "flex" }}>
          {nestedArch}
        </div>
      </div>
    ),
    size,
  )
}
