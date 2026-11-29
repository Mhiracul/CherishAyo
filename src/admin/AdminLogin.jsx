import { useState } from "react";
import { LockKeyhole, Eye, EyeOff } from "lucide-react";
import { supabase } from "../lib/supabase";

export default function AdminLogin({ onLogin }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  const handleLogin = async (event) => {
    event.preventDefault();
    setError("");
    setLoading(true);

    try {
      const { data, error: loginError } =
        await supabase.auth.signInWithPassword({
          email: email.trim(),
          password,
        });

      if (loginError) throw loginError;

      const user = data.user;

      const { data: admin, error: adminError } = await supabase
        .from("admins")
        .select("user_id")
        .eq("user_id", user.id)
        .maybeSingle();

      if (adminError) throw adminError;

      if (!admin) {
        await supabase.auth.signOut();
        throw new Error("You are not authorized to access this dashboard.");
      }

      onLogin(user);
    } catch (error) {
      setError(error.message || "Unable to sign in. Please try again.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex min-h-screen items-center justify-center bg-ivory px-5 py-12">
      <div className="w-full max-w-md border border-[#b99a55]/30 bg-white p-8 shadow-sm md:p-10">
        <div className="mb-8 text-center">
          <div className="mx-auto mb-5 grid h-16 w-16 place-items-center rounded-full border border-[#b99a55] text-wine">
            <LockKeyhole size={27} />
          </div>

          <span className="text-[10px] font-bold tracking-[0.25em] text-[#b99a55]">
            40 YEARS OF GRACE
          </span>

          <h1 className="mt-3 font-display text-4xl text-wine">Admin Portal</h1>

          <p className="mt-3 text-sm leading-7 text-[#776e61]">
            Sign in to manage the Legacy Experience.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label className="mb-2 block text-xs font-semibold text-ink">
              Email address
            </label>

            <input
              type="email"
              required
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              placeholder="Enter your admin email"
              className="w-full border border-[#d8cec0] bg-[#fdfbf8] px-4 py-3 text-sm text-ink outline-none transition focus:border-[#b99a55]"
            />
          </div>

          <div>
            <label className="mb-2 block text-xs font-semibold text-ink">
              Password
            </label>

            <div className="relative">
              <input
                type={showPassword ? "text" : "password"}
                required
                value={password}
                onChange={(event) => setPassword(event.target.value)}
                placeholder="Enter your password"
                className="w-full border border-[#d8cec0] bg-[#fdfbf8] px-4 py-3 pr-12 text-sm text-ink outline-none transition focus:border-[#b99a55]"
              />

              <button
                type="button"
                onClick={() => setShowPassword(!showPassword)}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-[#776e61]"
                aria-label={showPassword ? "Hide password" : "Show password"}
              >
                {showPassword ? <EyeOff size={18} /> : <Eye size={18} />}
              </button>
            </div>
          </div>

          {error && (
            <p className="border border-red-200 bg-red-50 p-3 text-xs leading-5 text-red-700">
              {error}
            </p>
          )}

          <button
            type="submit"
            disabled={loading}
            className="w-full bg-wine px-5 py-4 text-xs font-bold uppercase tracking-[0.18em] text-white transition hover:bg-wine-dark disabled:cursor-not-allowed disabled:opacity-60"
          >
            {loading ? "Signing in..." : "Sign In"}
          </button>
        </form>

        <p className="mt-8 text-center text-[10px] tracking-wide text-[#776e61]">
          PRIVATE ADMIN ACCESS · 40 YEARS OF GRACE
        </p>
      </div>
    </div>
  );
}
