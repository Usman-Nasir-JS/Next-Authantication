import { useSession, signOut } from "next-auth/react";
import { useRouter } from "next/router";


export default function Dashboard() {

  const { data: session, status } = useSession();

  const router = useRouter();

  if (status === "loading") {

    return (

      <div className="min-h-screen bg-linear-to-br from-[#161b22] via-[#161b22] to-gray-900 flex items-center justify-center">

        <div className="flex flex-col items-center gap-4">

          <div className="w-14 h-14 border-4 border-gray-400 border-t-transparent rounded-full animate-spin"></div>

          <p className="text-white text-lg font-medium">
            Loading Dashboard...!
          </p>

        </div>

      </div>

    );
  }

  // Redirect if not logged in
  if (!session) {

    router.replace("/api/auth/signin");

    return null;
  }

  return (

    <div className="min-h-screen bg-linear-to-br from-[#161b22] via-[#161b22] to-gray-900 text-white">

      <nav className="w-full border-b border-white/10 backdrop-blur-xl bg-white/5">

        <div className="max-w-7xl mx-auto px-6 py-4 flex items-center justify-between">

          <div className="flex items-center gap-3">

            <div className="w-11 h-11 rounded-full bg-linear-to-br from-zinc-700 to-black border border-gray-700 flex items-center justify-center shadow-lg">

              <span className="text-lg font-bold text-white">N</span>

            </div>

            <h1 className="text-2xl font-bold tracking-wide">Dashboard</h1>

          </div>

          <button onClick={() => signOut()} className="bg-linear-to-r from-zinc-200 to-gray-400 hover:from-white hover:to-gray-300 text-black font-semibold px-5 py-2.5 rounded-xl transition-all duration-300 shadow-lg hover:scale-[1.03] active:scale-[0.98]">
            Logout
          </button>

        </div>

      </nav>

      <div className="flex items-center justify-center px-4 py-16">

        <div className="w-full max-w-3xl bg-white/5 border border-white/10 backdrop-blur-2xl rounded-3xl shadow-[0_0_50px_rgba(255,255,255,0.05)] p-10">

          <div className="mb-10">

            <h2 className="text-3xl md:text-4xl font-bold mb-4 leading-tight">
              Welcome Back,
              <span className="text-gray-300">{" "}{session.user.name}</span>
            </h2>

            <p className="text-gray-400 text-lg">
              You are successfully authenticated into your secure dashboard.
            </p>

          </div>

          <div className="grid md:grid-cols-2 gap-6">

            <div className="bg-black/40 border border-white/10 rounded-2xl p-6 shadow-lg">

              <p className="text-gray-400 text-sm mb-2">Full Name</p>

              <h3 className="text-2xl font-semibold text-white wrap-break-word">{session.user.name}</h3>

            </div>

            <div className="bg-black/40 border border-white/10 rounded-2xl p-6 shadow-lg">

              <p className="text-gray-400 text-sm mb-2">Email Address</p>

              <h3 className="text-lg font-semibold text-white wrap-break-word">{session.user.email}</h3>

            </div>

          </div>

          <div className="mt-10 border-t border-white/10 pt-6 flex flex-col md:flex-row items-center justify-between gap-4">

            <p className="text-gray-500 text-sm text-center md:text-left">Secure authentication powered by NextAuth.js</p>

            <button onClick={() => signOut()} className="bg-white/10 hover:bg-white/20 border border-white/10 px-6 py-3 rounded-xl transition-all duration-300 font-medium">
              Sign Out Securely
            </button>

          </div>

        </div>

      </div>

    </div>

  );

}
