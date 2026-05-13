import NextAuth from "next-auth"

import CredentialsProvider from "next-auth/providers/credentials"
import GoogleProvider from "next-auth/providers/google"
import GithubProvider from "next-auth/providers/github"

// In-memory user storage (resets on server restart)
// In a real app, you would use a database

// This implementation allows:
// 1. First-time login with any email/password creates a new user
// 2. Subsequent logins with same email validate against stored password

let users = [];

export default NextAuth({
  
  // Configure one or more authentication providers
  providers: [

    CredentialsProvider({
    
      name: "Credentials",
    
      credentials: {
        email: { label: "Email", type: "email" },
        password: { label: "Password", type: "password" }
      },
    
      async authorize(credentials, req) {
    
        // Log credentials for debugging (remove in production)
        console.log('Credentials received:', { email: credentials.email, password: credentials.password })
    
        // Check if the credentials match a user in our list
        const existingUser = users.find(u => u.email === credentials.email)

        if (existingUser) {
    
          // User exists, validate password
          console.log('Existing user found:', existingUser)
    
          if (existingUser.password === credentials.password) {
            console.log('Credentials valid for existing user')
    
            return { id: existingUser.id, name: existingUser.name, email: existingUser.email }
          } 
          else {
            console.log('Invalid password for existing user')
            return null
          }
        
        } 
        else {
         
          // New user - create and add to users array
          console.log('New user registration')
         
          const newUser = {
            id: Date.now(), // Simple ID generation (not production-safe)
            name: credentials.email.split('@')[0], // Use part of email as name
            email: credentials.email,
            password: credentials.password
          }
         
          users.push(newUser)
         
          console.log('New user created:', newUser)
          console.log('All users:', users)
         
          return { id: newUser.id, name: newUser.name, email: newUser.email }
        
        }
      
      }
    
    }),
  
    GoogleProvider({
      clientId: process.env.GOOGLE_CLIENT_ID,
      clientSecret: process.env.GOOGLE_CLIENT_SECRET,
    }),

    GithubProvider({
      clientId: process.env.GITHUB_ID,
      clientSecret: process.env.GITHUB_SECRET,
    }),
  
  ],

})
