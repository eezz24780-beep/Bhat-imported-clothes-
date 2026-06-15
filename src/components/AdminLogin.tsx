import React, { useState } from "react";
import { motion } from "motion/react";
import { ShieldCheck, Lock, User, ArrowLeft, AlertCircle, Sparkles } from "lucide-react";

interface AdminLoginProps {
  onLoginSuccess: () => void;
  onCancel: () => void;
}

export default function AdminLogin({ onLoginSuccess, onCancel }: AdminLoginProps) {
  const [username, setUsername] = useState("");
  const [password, setPassword] = useState("");
  const [errorMsg, setErrorMsg] = useState("");
  const [isSubmitting, setIsSubmitting] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setErrorMsg("");
    setIsSubmitting(true);

    // Simple robust credentials check, accepting 'admin'/'admin' or 'atelier'/'atelier2026'
    setTimeout(() => {
      const u = username.trim().toLowerCase();
      const p = password.trim();

      if ((u === "admin" && p === "admin") || (u === "atelier" && p === "atelier2026")) {
        onLoginSuccess();
      } else {
        setErrorMsg("Incorrent Atelier credentials. Access-security signature mismatch.");
        setIsSubmitting(false);
      }
    }, 800);
  };

  return (
    <div className="min-h-screen bg-luxury-offwhite pt-28 pb-16 px-4 flex items-center justify-center">
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="bg-white w-full max-w-md border border-neutral-200/80 shadow-xl p-8 space-y-6 relative"
      >
        {/* Shimmer overlay line */}
        <div className="absolute top-0 left-0 right-0 h-1 bg-gradient-to-r from-neutral-200 via-black to-neutral-200" />

        {/* Back navigation */}
        <button
          onClick={onCancel}
          className="inline-flex items-center gap-1.5 text-[9px] uppercase tracking-widest text-neutral-400 hover:text-black transition-colors duration-200 font-mono font-bold cursor-pointer"
        >
          <ArrowLeft className="w-3.5 h-3.5" />
          <span>Exit to Boutique</span>
        </button>

        {/* Brand header */}
        <div className="text-center space-y-2">
          <div className="inline-flex p-3 bg-neutral-50 border border-neutral-100 rounded-none mb-1">
            <ShieldCheck className="w-6 h-6 text-black" />
          </div>
          <h3 className="font-serif text-xl tracking-wider text-[#0B0B0B]">
            VIP Management Decryption
          </h3>
          <p className="text-[9px] uppercase tracking-[0.25em] text-[#888] max-w-xs mx-auto leading-relaxed">
            Authentication required to alter imported registries & vessel manifestos
          </p>
        </div>

        {/* Form panel */}
        <form onSubmit={handleSubmit} className="space-y-4 pt-2">
          {/* Username */}
          <div className="space-y-1.5">
            <label className="text-[9px] uppercase tracking-widest text-[#666] font-mono block">
              Atelier Identity Key
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-neutral-400">
                <User className="w-3.5 h-3.5" />
              </span>
              <input
                required
                type="text"
                value={username}
                onChange={(e) => setUsername(e.target.value)}
                placeholder="e.g. admin"
                className="w-full bg-neutral-50/50 border border-neutral-200/80 focus:border-black py-2.5 pl-9 pr-4 text-xs font-sans outline-none transition-all duration-200 rounded-none"
              />
            </div>
          </div>

          {/* Password */}
          <div className="space-y-1.5">
            <label className="text-[9px] uppercase tracking-widest text-[#666] font-mono block">
              Cipher Passphrase
            </label>
            <div className="relative">
              <span className="absolute inset-y-0 left-3 flex items-center text-neutral-400">
                <Lock className="w-3.5 h-3.5" />
              </span>
              <input
                required
                type="password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="••••••••"
                className="w-full bg-neutral-50/50 border border-neutral-200/80 focus:border-black py-2.5 pl-9 pr-4 text-xs font-sans outline-none transition-all duration-200 rounded-none"
              />
            </div>
          </div>

          {/* Error warning */}
          {errorMsg && (
            <motion.div
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              className="bg-red-50 border border-red-200 p-3 text-[10px] text-red-700 flex items-start gap-2 leading-normal"
            >
              <AlertCircle className="w-4 h-4 shrink-0 text-red-600" />
              <span>{errorMsg}</span>
            </motion.div>
          )}

          {/* Submit button */}
          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-[#0B0B0B] hover:bg-neutral-800 disabled:bg-neutral-400 text-white py-3.5 text-[10px] font-bold uppercase tracking-[0.25em] transition-all duration-300 rounded-none cursor-pointer flex items-center justify-center gap-2"
          >
            {isSubmitting ? "Decrypting Signatures..." : "Verify Identity Signature"}
          </button>
        </form>

        {/* Credentials hints card */}
        <div className="bg-neutral-50 border border-neutral-150 p-4 space-y-2 text-left">
          <div className="flex items-center gap-1.5 text-[8px] uppercase tracking-wider font-bold text-neutral-500 font-mono">
            <Sparkles className="w-3 h-3 text-yellow-500" />
            <span>Store Administrator Coordinates</span>
          </div>
          <p className="text-[9px] text-[#777] uppercase leading-relaxed font-mono">
            Atelier Console credentials for sandbox evaluations:<br />
            ID: <span className="font-bold text-black select-all">admin</span> · Code: <span className="font-bold text-black select-all">admin</span>
          </p>
        </div>
      </motion.div>
    </div>
  );
}
