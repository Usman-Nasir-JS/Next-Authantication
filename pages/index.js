import { useSession, signIn } from "next-auth/react"
import { useRouter } from "next/router"
import { useEffect } from "react"

export default function Home() {

  const { data: session, status } = useSession()

  const router = useRouter()

  useEffect(() => {

    if (session) {
      // Redirect to dashboard if authenticated
      router.push("/dashboard")
    }

  }, [session])
  

  return (

    <div className="min-h-screen bg-linear-to-br from-[#161b22] via-[#161b22] to-black flex items-center justify-center px-4">

      {status === "loading" ? (

        <div className="flex flex-col items-center gap-4">

          <div className="w-14 h-14 border-4 border-gray-400 border-t-transparent rounded-full animate-spin"></div>

          <p className="text-white text-lg font-medium">Loading...!</p>

        </div>

      ) : (

        <div className="w-full max-w-md bg-white/5 backdrop-blur-2xl border border-white/10 rounded-3xl shadow-[0_0_40px_rgba(255,255,255,0.08)] p-8">

          <div className="flex justify-center mb-6">

            <div className="w-20 h-20 rounded-full bg-linear-to-br from-zinc-800 to-black border border-gray-700 flex items-center justify-center shadow-2xl">

              <span className="text-3xl font-bold text-white">N</span>

            </div>

          </div>

          <div className="text-center mb-8">

            <h1 className="text-4xl font-bold text-white mb-3 tracking-wide">Welcome Back</h1>

            <p className="text-gray-300 text-base leading-relaxed">Sign in to access your dashboard and continue your journey.</p>

          </div>

          <button onClick={() => signIn()} className="w-full bg-linear-to-r from-zinc-200 to-gray-400 hover:from-white hover:to-gray-300 text-black font-bold py-3 rounded-xl transition-all duration-300 shadow-lg hover:scale-[1.02] active:scale-[0.98]">
            Sign In
          </button>

          <p className="text-center text-gray-400 text-sm mt-6">
            Secure authentication powered by NextAuth
          </p>

        </div>

      )}

    </div>

  )

}
