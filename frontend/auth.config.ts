import type { NextAuthConfig } from "next-auth";
import Credentials from "next-auth/providers/credentials";

const authConfig = {
  providers: [
    Credentials({
      name: "Credentials",

      credentials: {
        email: {
          label: "Email",
          type: "email",
        },

        password: {
          label: "Password",
          type: "password",
        },
      },

      async authorize() {
        // Middleware ko sirf configuration chahiye.
        // Actual authentication auth.ts mein hogi.
        return null;
      },
    }),
  ],

  pages: {
    signIn: "/login",
  },

} satisfies NextAuthConfig;

export default authConfig;