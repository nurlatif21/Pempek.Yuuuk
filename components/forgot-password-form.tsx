"use client";

import { toast } from "sonner";
import { useState } from "react";
import { createClient } from "@/lib/supabase/client";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";

export function ForgotPasswordForm() {
  const [email, setEmail] = useState("");
  const [loading, setLoading] = useState(false);
  const supabase = createClient();

  const handleForgotPassword = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);

    const { error } = await supabase.auth.resetPasswordForEmail(email, {
      redirectTo: `${window.location.origin}/reset-password`,
    });

    setLoading(false);

    if (error) {
      toast.error(error.message);
    } else {
      toast.success("Link reset password telah dikirim ke email kamu!");
    }
  };

  return (
    <form
      onSubmit={handleForgotPassword}
      className="flex flex-col space-y-4 border p-6 rounded-lg shadow-md bg-white"
    >
      <h2 className="text-xl font-semibold text-center">Lupa Password</h2>
      <div className="space-y-2">
        <Label htmlFor="email">Alamat Email</Label>
        <Input
          id="email"
          type="email"
          placeholder="you@example.com"
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          required
        />
      </div>
      <Button
        type="submit"
        disabled={loading}
        className="w-full bg-black text-white"
      >
        {loading ? "Mengirim..." : "Kirim Link Reset"}
      </Button>
    </form>
  );
}
