import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

// Daftarkan semua halaman yang bisa diakses tanpa login
const PUBLIC_ROUTES = ["/login", "/about", "/"];

// Config ini TANPA database/Prisma — aman untuk Edge Runtime (middleware)
export const authConfig: NextAuthConfig = {
  providers: [
    Credentials({
      credentials: {
        username: { label: "Username", type: "text" },
        password: { label: "Password", type: "password" },
      },
      // authorize tidak diisi di sini — dihandle oleh auth.ts
      authorize: () => null,
    }),
  ],
  pages: {
    signIn: "/login",
  },
  session: {
    strategy: "jwt",
    maxAge: 24 * 60 * 60,
    updateAge: 60 * 60,
  },
  callbacks: {
    authorized({ auth, request: { nextUrl } }) {
      const isLoggedIn = !!auth?.user;
      const isPublicRoute = PUBLIC_ROUTES.includes(nextUrl.pathname);

      if (isLoggedIn && nextUrl.pathname === "/login") {
        return Response.redirect(new URL("/admin/dashboard", nextUrl));
      }

      if (!isLoggedIn && !isPublicRoute) {
        return Response.redirect(new URL("/login", nextUrl));
      }

      return true;
    },
    async jwt({ token, user }) {
      if (user) {
        token.id = user.id;
      }
      return token;
    },
    async session({ session, token }) {
      session.user.id = token.id as string;
      return session;
    },
  },
};
