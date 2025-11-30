import NextAuth from "next-auth";
import CredentialsProvider from "next-auth/providers/credentials";

const handler = NextAuth({
  providers: [
    CredentialsProvider({
      name: "Credentials",
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
      async authorize(credentials) {
        // Hardcoded User Logic
        const user = { id: "1", name: "Intern Candidate", email: "user@cybroque.in" };
        
        // Simple check (In real apps, check DB and Hash password)
        if (credentials?.email === "user@cybroque.in" && credentials?.password === "admin123") {
          return user;
        }
        return null;
      }
    })
  ],
  pages: {
    signIn: '/', // Redirect to home for login if unauthenticated
  },
  callbacks: {
    async session({ session, token }) {
      return session; // distinct session
    }
  }
});

export { handler as GET, handler as POST };