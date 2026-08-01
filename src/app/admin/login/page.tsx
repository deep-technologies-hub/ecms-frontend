"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { useAuth } from "@/context/AuthContext";

export default function AdminLoginPage() {
  const { login } = useAuth();
  const router = useRouter();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [rememberMe, setRememberMe] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [submitting, setSubmitting] = useState(false);

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitting(true);
    setError(null);
    try {
      await login(email, password);
      router.push("/admin");
    } catch (err) {
      setError(err instanceof Error ? err.message : "Connexion impossible");
    } finally {
      setSubmitting(false);
    }
  }

  return (
    <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-indigo-900 via-ochre-500/60 to-indigo-800 p-4">
      <div className="w-full max-w-3xl bg-white rounded-2xl shadow-xl overflow-hidden grid sm:grid-cols-2">
        {/* Panneau branding */}
        <div className="hidden sm:flex flex-col items-center justify-center gap-4 bg-gradient-to-br from-indigo-800 to-ochre-500 text-white p-10 text-center">
          <div className="w-20 h-20 rounded-full bg-white flex items-center justify-center text-3xl">
            🛒
          </div>
          <h1 className="font-display text-2xl">ECMS</h1>
          <p className="text-sm text-white/80">
            Systeme de gestion e-commerce
          </p>
          <p className="text-xs text-white/60 mt-2">
            Connectez-vous pour acceder a votre tableau de bord
          </p>
        </div>

        {/* Formulaire */}
        <div className="p-8 sm:p-10 flex flex-col justify-center">
          <h2 className="font-display text-2xl mb-1">Connexion</h2>
          <p className="text-sm text-indigo-950/50 mb-6">
            Entrez vos identifiants pour continuer
          </p>

          <form onSubmit={handleSubmit} className="flex flex-col gap-4">
            <div>
              <label className="block text-sm font-medium mb-1">Adresse Email</label>
              <input
                required
                type="email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                placeholder="exemple@email.com"
                className="w-full rounded-lg border border-indigo-950/20 px-3 py-2.5 text-sm focus:border-ochre-500 outline-none"
              />
            </div>

            <div>
              <label className="block text-sm font-medium mb-1">Mot de passe</label>
              <div className="relative">
                <input
                  required
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="••••••••"
                  className="w-full rounded-lg border border-indigo-950/20 px-3 py-2.5 text-sm focus:border-ochre-500 outline-none pr-10"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword((s) => !s)}
                  className="absolute right-3 top-1/2 -translate-y-1/2 text-indigo-950/40 text-xs"
                  aria-label={showPassword ? "Masquer le mot de passe" : "Afficher le mot de passe"}
                >
                  {showPassword ? "🙈" : "👁"}
                </button>
              </div>
            </div>

            <div className="flex items-center justify-between text-sm">
              <label className="flex items-center gap-2 text-indigo-950/70">
                <input
                  type="checkbox"
                  checked={rememberMe}
                  onChange={(e) => setRememberMe(e.target.checked)}
                />
                Se rappeler de moi
              </label>
              <span className="text-ochre-600 cursor-not-allowed opacity-50" title="Non disponible dans ce MVP">
                Mot de passe oublie ?
              </span>
            </div>

            {error && <p className="text-sm text-red-600">{error}</p>}

            <button
              type="submit"
              disabled={submitting}
              className="mt-2 w-full rounded-lg bg-gradient-to-r from-indigo-800 to-ochre-500 text-white font-medium py-2.5 hover:opacity-90 transition-opacity disabled:opacity-50"
            >
              {submitting ? "Connexion..." : "Se connecter"}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}
