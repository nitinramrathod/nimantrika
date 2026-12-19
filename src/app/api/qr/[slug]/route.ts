import { NextResponse } from "next/server";
import QRCode from "qrcode";
import { getInviteUrl, slugify } from "@/lib/utils";

export async function GET(
  req: Request,
  context: { params: Promise<{ slug: string }> }
) {
  try {
    const { slug } = await context.params;
    const cleanSlug = slugify(slug);
    if (!cleanSlug) {
      return NextResponse.json({ error: "Invalid slug" }, { status: 400 });
    }

    const { searchParams } = new URL(req.url);
    const format = searchParams.get("format") === "svg" ? "svg" : "png";
    const download = searchParams.get("download") === "1";
    const inviteUrl = getInviteUrl(cleanSlug);

    if (format === "svg") {
      const svg = await QRCode.toString(inviteUrl, {
        type: "svg",
        margin: 2,
        width: 512,
        color: {
          dark: "#2D1418",
          light: "#FFFBF2",
        },
      });

      return new NextResponse(svg, {
        status: 200,
        headers: {
          "Content-Type": "image/svg+xml",
          ...(download
            ? {
                "Content-Disposition": `attachment; filename="nimantrika-${cleanSlug}.svg"`,
              }
            : {}),
          "Cache-Control": "public, max-age=3600",
        },
      });
    }

    const pngBuffer = await QRCode.toBuffer(inviteUrl, {
      type: "png",
      margin: 2,
      width: 600,
      color: {
        dark: "#2D1418",
        light: "#FFFBF2",
      },
    });

    return new NextResponse(new Uint8Array(pngBuffer), {
      status: 200,
      headers: {
        "Content-Type": "image/png",
        ...(download
          ? {
              "Content-Disposition": `attachment; filename="nimantrika-${cleanSlug}.png"`,
            }
          : {}),
        "Cache-Control": "public, max-age=3600",
      },
    });
  } catch (error) {
    console.error("QR generation error:", error);
    return NextResponse.json(
      { error: "Failed to generate QR code" },
      { status: 500 }
    );
  }
}
