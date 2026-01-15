// app/api/auth/[...nextauth]/route.js
import NextAuth from "next-auth";
import GoogleProvider from "next-auth/providers/google";
import GithubProvider from "next-auth/providers/github";
import connectDB from "@/lib/mongodb";
import User from "@/lib/models/User";

export const authOptions = {
  // Configure OAuth providers
  providers: [
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
      authorization: {
        params: {
          prompt: "select_account",
          access_type: "offline",
          response_type: "code"
        }
      }
    }),
    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  ],
  
  // Configure session strategy
  session: {
    strategy: "jwt", // Use JWT for sessions
    maxAge: 30 * 24 * 60 * 60, // 30 days
  },
  
  // Callbacks to customize behavior
  callbacks: {
    // Called when JWT is created or updated
    async jwt({ token, user, account, profile }) {
      // Connect to DB
      await connectDB();
      
      // On sign in (when user object exists)
      if (user) {
        // Check if user exists in database
        let dbUser = await User.findOne({ email: user.email });
        
        // If user doesn't exist, create them
        if (!dbUser) {
          dbUser = await User.create({
            name: user.name || profile?.name,
            email: user.email,
            image: user.image || profile?.avatar_url || profile?.picture,
            provider: account.provider,
            providerId: account.providerAccountId,
          });
        }
        
        // Add user info to token
        token.id = dbUser._id.toString();
        token.email = dbUser.email;
        token.name = dbUser.name;
        token.picture = dbUser.image;
        token.provider = dbUser.provider;
      }
      
      return token;
    },
    
    // Called whenever session is checked
    async session({ session, token }) {
      // Add user info to session from token
      if (token) {
        session.user.id = token.id;
        session.user.email = token.email;
        session.user.name = token.name;
        session.user.image = token.picture;
        session.user.provider = token.provider;
      }
      
      return session;
    },
    
    // Called on successful sign in
    async signIn({ user, account, profile }) {
      try {
        
        await connectDB();
        console.log("DB Connected successfully");
        
        // Check if user exists
        const existingUser = await User.findOne({ email: user.email });
        console.log("Existing user:", existingUser);
        
        // User will be created in jwt callback if they don't exist
        // You can add additional logic here if needed
        
        console.log("Sign in allowed");
        return true; // Allow sign in
      } catch (error) {
        console.error("=== ERROR in signIn callback ===");
        console.error(error);
        return false; // Deny sign in on error
      }
    },
  },
  
  // Enable debug messages in development
  debug: process.env.NODE_ENV === 'development',
  
  // Secret for NextAuth
  secret: process.env.NEXTAUTH_SECRET,
};

const handler = NextAuth(authOptions);

export { handler as GET, handler as POST };