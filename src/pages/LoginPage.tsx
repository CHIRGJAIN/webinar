import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import { toast } from "sonner";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore } from "@/store";

export default function LoginPage() {
  const navigate = useNavigate();
  const { login } = useAuthStore();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [submitting, setSubmitting] = useState(false);

  const handleSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setSubmitting(true);
    const success = await login(email, password);
    setSubmitting(false);

    if (success) {
      toast.success("Welcome back");
      navigate("/dashboard");
    } else {
      toast.error("Unable to log in");
    }
  };

  return (
    <div className="min-h-screen bg-muted/20 flex items-center justify-center py-16">
      <div className="w-full max-w-md card-elevated p-8">
        <h1 className="text-2xl font-semibold mb-2">Log in to ScholarX</h1>
        <p className="text-sm text-muted-foreground mb-6">
          Access your dashboard, registrations, and personalized recommendations.
        </p>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div className="space-y-2">
            <Label htmlFor="email">Email</Label>
            <Input
              id="email"
              type="email"
              autoComplete="email"
              value={email}
              onChange={(eventChange) => setEmail(eventChange.target.value)}
              placeholder="you@example.com"
              required
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="password">Password</Label>
            <Input
              id="password"
              type="password"
              autoComplete="current-password"
              value={password}
              onChange={(eventChange) => setPassword(eventChange.target.value)}
              placeholder="Enter your password"
              required
            />
          </div>

          <Button type="submit" className="w-full bg-gradient-primary" disabled={submitting}>
            {submitting ? "Signing in..." : "Sign in"}
          </Button>
        </form>

        <div className="mt-6 text-center text-sm text-muted-foreground">
          New to ScholarX?{" "}
          <Link to="/signup" className="text-primary hover:underline">
            Create an account
          </Link>
        </div>
      </div>
    </div>
  );
}
