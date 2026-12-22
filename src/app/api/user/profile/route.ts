import { NextResponse } from "next/server";
import bcrypt from "bcryptjs";
import { z } from "zod";
import { connectDB } from "@/lib/db";
import { getAuthSession } from "@/lib/auth";
import { User } from "@/models/User";

const profileUpdateSchema = z.object({
  name: z.string().trim().min(2, "Name must be at least 2 characters").max(80).optional(),
  image: z.string().trim().url("Must be a valid image URL").optional().or(z.literal("")),
  currentPassword: z.string().optional(),
  newPassword: z
    .string()
    .min(6, "New password must be at least 6 characters")
    .max(100)
    .optional(),
});

export async function GET() {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    await connectDB();
    const user = await User.findById(session.user.id).select("+passwordHash").lean();
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    return NextResponse.json({
      profile: {
        name: user.name,
        email: user.email,
        image: user.image || "",
        provider: user.provider,
        hasPassword: Boolean(user.passwordHash),
      },
    });
  } catch (error) {
    console.error("GET /api/user/profile error:", error);
    return NextResponse.json(
      { error: "Failed to load profile" },
      { status: 500 }
    );
  }
}

export async function PATCH(req: Request) {
  try {
    const session = await getAuthSession();
    if (!session?.user?.id) {
      return NextResponse.json({ error: "Unauthorized" }, { status: 401 });
    }

    const body = await req.json();
    const parsed = profileUpdateSchema.safeParse(body);
    if (!parsed.success) {
      return NextResponse.json(
        { error: parsed.error.issues[0]?.message || "Invalid profile data" },
        { status: 400 }
      );
    }

    await connectDB();
    const user = await User.findById(session.user.id).select("+passwordHash");
    if (!user) {
      return NextResponse.json({ error: "User not found" }, { status: 404 });
    }

    if (parsed.data.name) {
      user.name = parsed.data.name;
    }

    if (parsed.data.image !== undefined) {
      user.image = parsed.data.image || undefined;
    }

    if (parsed.data.newPassword) {
      if (user.passwordHash) {
        if (!parsed.data.currentPassword) {
          return NextResponse.json(
            { error: "Please enter your current password" },
            { status: 400 }
          );
        }
        const valid = await bcrypt.compare(
          parsed.data.currentPassword,
          user.passwordHash
        );
        if (!valid) {
          return NextResponse.json(
            { error: "Current password is incorrect" },
            { status: 400 }
          );
        }
      }
      user.passwordHash = await bcrypt.hash(parsed.data.newPassword, 12);
    }

    await user.save();

    return NextResponse.json({
      profile: {
        name: user.name,
        email: user.email,
        image: user.image || "",
        provider: user.provider,
        hasPassword: Boolean(user.passwordHash),
      },
    });
  } catch (error) {
    console.error("PATCH /api/user/profile error:", error);
    return NextResponse.json(
      { error: "Failed to update profile" },
      { status: 500 }
    );
  }
}
