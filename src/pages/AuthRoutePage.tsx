import { useEffect } from "react";
import { useLocation, useNavigate } from "react-router-dom";
import { useUiStore } from "@/store";

interface AuthRoutePageProps {
  mode: "login" | "signup";
}

export default function AuthRoutePage({ mode }: AuthRoutePageProps) {
  const navigate = useNavigate();
  const location = useLocation();
  const { openAuthDialog } = useUiStore();

  useEffect(() => {
    openAuthDialog(mode);
    const nextPath =
      (location.state as { from?: string } | null)?.from ||
      "/";
    navigate(nextPath, { replace: true });
  }, [location.state, mode, navigate, openAuthDialog]);

  return null;
}
