import type { NextAuthOptions } from "next-auth";
import { getServerSession } from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";
import GoogleProvider from "next-auth/providers/google";
import bcrypt from "bcryptjs";
import { connectDB } from "@/lib/db";
import { User } from "@/models/User";
import {
  getEnvAdminCredentials,
  verifyAdminCredentials,
} from "@/lib/adminAuth";

const providers: NextAuthOptions["providers"] = [
  CredentialsProvider({
    name: "Credentials",
    credentials: {
      email: { label: "Email", type: "email" },
      password: { label: "Password", type: "password" },
    },
    async authorize(credentials) {
      if (!credentials?.email || !credentials?.password) {
        throw new Error("Email and password are required");
      }

      if (verifyAdminCredentials(credentials.email, credentials.password)) {
        const envAdmin = getEnvAdminCredentials();
        return {
          id: "admin",
          name: "Nimantrika Admin",
          email: envAdmin?.email || credentials.email.toLowerCase().trim(),
          role: "admin" as const,
        };
      }

      await connectDB();
      const user = await User.findOne({
        email: credentials.email.toLowerCase().trim(),
      }).select("+passwordHash");

      if (!user || !user.passwordHash) {
        throw new Error("Invalid email or password");
      }

      const isValid = await bcrypt.compare(
        credentials.password,
        user.passwordHash
      );

      if (!isValid) {
        throw new Error("Invalid email or password");
      }

      return {
        id: user._id.toString(),
        name: user.name,
        email: user.email,
        image: user.image,
        role: "user" as const,
      };
    },
  }),
];

if (process.env.GOOGLE_CLIENT_ID && process.env.GOOGLE_CLIENT_SECRET) {
  providers.push(
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    })
  );
}

export const authOptions: NextAuthOptions = {
  providers,
  session: {
    strategy: "jwt",
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  pages: {
    signIn: "/login",
  },
  callbacks: {
    async signIn({ user, account }) {
      if (account?.provider === "google" && user.email) {
        await connectDB();
        const existing = await User.findOne({
          email: user.email.toLowerCase(),
        });
        if (!existing) {
          const created = await User.create({
            name: user.name || "Nimantrika User",
            email: user.email.toLowerCase(),
            image: user.image || undefined,
            provider: "google",
          });
          user.id = created._id.toString();
        } else {
          user.id = existing._id.toString();
          if (user.image && existing.image !== user.image) {
            existing.image = user.image;
            await existing.save();
          }
        }
      }
      return true;
    },
    async jwt({ token, user, trigger, session }) {
      if (user?.id) {
        token.id = user.id;
        token.role = user.role || "user";
      }
      if (trigger === "update" && session) {
        if (typeof session.name === "string") token.name = session.name;
        if (typeof session.image === "string") token.picture = session.image;
      }
      return token;
    },
    async session({ session, token }) {
      if (session.user && token.id) {
        session.user.id = token.id as string;
      }
      if (session.user) {
        session.user.role = token.role || "user";
        if (typeof token.name === "string") session.user.name = token.name;
        if (typeof token.picture === "string") session.user.image = token.picture;
      }
      return session;
    },
  },
  secret: process.env.NEXTAUTH_SECRET || "dev-nimantrika-secret-change-me",
};

export async function getAuthSession() {
  return getServerSession(authOptions);
}
