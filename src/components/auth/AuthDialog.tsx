import { useState } from "react";
import { toast } from "sonner";
import { Dialog, DialogContent, DialogDescription, DialogHeader, DialogTitle } from "@/components/ui/dialog";
import { Tabs, TabsContent, TabsList, TabsTrigger } from "@/components/ui/tabs";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Label } from "@/components/ui/label";
import { useAuthStore, useUiStore } from "@/store";

export function AuthDialog() {
  const { authDialogOpen, authDialogView, closeAuthDialog, setAuthDialogView } = useUiStore();
  const { login, signup } = useAuthStore();

  const [loginEmail, setLoginEmail] = useState("");
  const [loginPassword, setLoginPassword] = useState("");
  const [signupName, setSignupName] = useState("");
  const [signupEmail, setSignupEmail] = useState("");
  const [signupPassword, setSignupPassword] = useState("");
  const [loggingIn, setLoggingIn] = useState(false);
  const [signingUp, setSigningUp] = useState(false);

  const handleLogin = async (event: React.FormEvent) => {
    event.preventDefault();
    setLoggingIn(true);
    const success = await login(loginEmail, loginPassword);
    setLoggingIn(false);

    if (success) {
      toast.success("Welcome back");
      closeAuthDialog();
    } else {
      toast.error("Unable to log in");
    }
  };

  const handleSignup = async (event: React.FormEvent) => {
    event.preventDefault();
    setSigningUp(true);
    const success = await signup(signupEmail, signupPassword, signupName);
    setSigningUp(false);

    if (success) {
      toast.success("Account created");
      closeAuthDialog();
    } else {
      toast.error("Unable to sign up");
    }
  };

  return (
    <Dialog
      open={authDialogOpen}
      onOpenChange={(open) => {
        if (!open) {
          closeAuthDialog();
        }
      }}
    >
      <DialogContent className="sm:max-w-[420px]">
        <DialogHeader>
          <DialogTitle>Welcome to ScholarX</DialogTitle>
          <DialogDescription>
            Sign in to manage your events, registrations, and personalized recommendations.
          </DialogDescription>
        </DialogHeader>

        <Tabs value={authDialogView} onValueChange={(value) => setAuthDialogView(value as "login" | "signup")}>
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="login">Log in</TabsTrigger>
            <TabsTrigger value="signup">Sign up</TabsTrigger>
          </TabsList>

          <TabsContent value="login">
            <form onSubmit={handleLogin} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="login-email">Email</Label>
                <Input
                  id="login-email"
                  type="email"
                  autoComplete="email"
                  value={loginEmail}
                  onChange={(eventChange) => setLoginEmail(eventChange.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="login-password">Password</Label>
                <Input
                  id="login-password"
                  type="password"
                  autoComplete="current-password"
                  value={loginPassword}
                  onChange={(eventChange) => setLoginPassword(eventChange.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-primary" disabled={loggingIn}>
                {loggingIn ? "Signing in..." : "Sign in"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                New here?{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setAuthDialogView("signup")}
                >
                  Create an account
                </button>
              </p>
            </form>
          </TabsContent>

          <TabsContent value="signup">
            <form onSubmit={handleSignup} className="space-y-4">
              <div className="space-y-2">
                <Label htmlFor="signup-name">Full name</Label>
                <Input
                  id="signup-name"
                  value={signupName}
                  onChange={(eventChange) => setSignupName(eventChange.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-email">Email</Label>
                <Input
                  id="signup-email"
                  type="email"
                  autoComplete="email"
                  value={signupEmail}
                  onChange={(eventChange) => setSignupEmail(eventChange.target.value)}
                  required
                />
              </div>
              <div className="space-y-2">
                <Label htmlFor="signup-password">Password</Label>
                <Input
                  id="signup-password"
                  type="password"
                  autoComplete="new-password"
                  value={signupPassword}
                  onChange={(eventChange) => setSignupPassword(eventChange.target.value)}
                  required
                />
              </div>
              <Button type="submit" className="w-full bg-gradient-primary" disabled={signingUp}>
                {signingUp ? "Creating account..." : "Create account"}
              </Button>
              <p className="text-xs text-muted-foreground text-center">
                Already have an account?{" "}
                <button
                  type="button"
                  className="text-primary hover:underline"
                  onClick={() => setAuthDialogView("login")}
                >
                  Log in
                </button>
              </p>
            </form>
          </TabsContent>
        </Tabs>
      </DialogContent>
    </Dialog>
  );
}
