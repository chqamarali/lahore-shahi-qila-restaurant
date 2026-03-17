"use client";

import { useState } from "react";
import { useRouter } from "next/navigation";
import { motion } from "framer-motion";
import { Lock, Mail, Eye, EyeOff, AlertCircle } from "lucide-react";
import { useAdminStore } from "@/store/adminStore";
import Logo from "@/components/Logo";

export default function AdminLoginPage() {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [showPassword, setShowPassword] = useState(false);
  const [error, setError] = useState("");
  const [isLoading, setIsLoading] = useState(false);

  const { login } = useAdminStore();
  const router = useRouter();

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setError("");
    setIsLoading(true);

    const result = await login(email, password);

    if (result.success) {
      router.push("/admin");
    } else {
      setError(result.error || "Login failed");
    }

    setIsLoading(false);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#1a0808] via-[#2C1810] to-[#1a0808] flex items-center justify-center p-4">
      {/* Background Pattern */}
      <div className="absolute inset-0 mughal-pattern opacity-10" />

      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        className="relative w-full max-w-md"
      >
        {/* Card */}
        <div className="bg-[#2C1810]/80 backdrop-blur-md border border-[#D4AF37]/30 rounded-2xl p-8 shadow-2xl">
          {/* Logo */}
          <div className="flex justify-center mb-8">
            <Logo size="lg" showText={true} />
          </div>

          {/* Title */}
          <div className="text-center mb-8">
            <h1 className="text-2xl font-bold text-[#F5E6C8] font-[family-name:var(--font-playfair)]">
              Admin Panel
            </h1>
            <p className="text-[#F5E6C8]/60 mt-2 text-sm">
              Sign in to manage your restaurant
            </p>
          </div>

          {/* Error Message */}
          {error && (
            <motion.div
              initial={{ opacity: 0, y: -10 }}
              animate={{ opacity: 1, y: 0 }}
              className="mb-6 p-4 bg-red-500/20 border border-red-500/50 rounded-lg flex items-center gap-3"
            >
              <AlertCircle className="w-5 h-5 text-red-400 flex-shrink-0" />
              <p className="text-red-400 text-sm">{error}</p>
            </motion.div>
          )}

          {/* Form */}
          <form onSubmit={handleSubmit} className="space-y-6">
            {/* Email Field */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">
                Email Address
              </label>
              <div className="relative">
                <Mail className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]/50" />
                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="admin@lahoreshahiqila.pk"
                  required
                  className="w-full pl-12 pr-4 py-3 bg-[#1a0808]/50 border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
              </div>
            </div>

            {/* Password Field */}
            <div>
              <label className="block text-[#F5E6C8]/80 text-sm mb-2">
                Password
              </label>
              <div className="relative">
                <Lock className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-[#D4AF37]/50" />
                <input
                  type={showPassword ? "text" : "password"}
                  value={password}
                  onChange={(e) => setPassword(e.target.value)}
                  placeholder="Enter your password"
                  required
                  className="w-full pl-12 pr-12 py-3 bg-[#1a0808]/50 border border-[#D4AF37]/30 rounded-lg text-[#F5E6C8] placeholder-[#F5E6C8]/30 focus:border-[#D4AF37] focus:outline-none transition-colors"
                />
                <button
                  type="button"
                  onClick={() => setShowPassword(!showPassword)}
                  className="absolute right-4 top-1/2 -translate-y-1/2 text-[#D4AF37]/50 hover:text-[#D4AF37] transition-colors"
                >
                  {showPassword ? (
                    <EyeOff className="w-5 h-5" />
                  ) : (
                    <Eye className="w-5 h-5" />
                  )}
                </button>
              </div>
            </div>

            {/* Submit Button */}
            <button
              type="submit"
              disabled={isLoading}
              className="w-full py-3 bg-[#D4AF37] text-[#2C1810] font-semibold rounded-lg hover:bg-[#F4D03F] transition-all duration-300 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isLoading ? (
                <>
                  <div className="w-5 h-5 border-2 border-[#2C1810]/30 border-t-[#2C1810] rounded-full animate-spin" />
                  Signing in...
                </>
              ) : (
                "Sign In"
              )}
            </button>
          </form>

          {/* Demo Credentials */}
          <div className="mt-8 pt-6 border-t border-[#D4AF37]/20">
            <p className="text-[#F5E6C8]/60 text-xs text-center mb-3">
              Demo Credentials
            </p>
            <div className="grid grid-cols-2 gap-4 text-xs">
              <div className="bg-[#1a0808]/50 p-3 rounded-lg">
                <p className="text-[#D4AF37] font-medium mb-1">Admin</p>
                <p className="text-[#F5E6C8]/70">admin@lahoreshahiqila.pk</p>
                <p className="text-[#F5E6C8]/70">admin123</p>
              </div>
              <div className="bg-[#1a0808]/50 p-3 rounded-lg">
                <p className="text-[#D4AF37] font-medium mb-1">Manager</p>
                <p className="text-[#F5E6C8]/70">manager@lahoreshahiqila.pk</p>
                <p className="text-[#F5E6C8]/70">manager123</p>
              </div>
            </div>
          </div>
        </div>

        {/* Back to Site Link */}
        <div className="text-center mt-6">
          <a
            href="/"
            className="text-[#F5E6C8]/60 text-sm hover:text-[#D4AF37] transition-colors"
          >
            &larr; Back to Website
          </a>
        </div>
      </motion.div>
    </div>
  );
}
