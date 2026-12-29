import { paths } from "@/app/router/paths";
import { env } from "@/config/env";
import { useAuth } from "@/features/auth/AuthProvider";
import { signIn } from "@/features/auth/authService";
import type { Role } from "@/features/auth/types";
import ArrowForwardRoundedIcon from "@mui/icons-material/ArrowForwardRounded";
import {
  Alert,
  Box,
  Button,
  Card,
  CardContent,
  CircularProgress,
  Divider,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState, type FormEvent } from "react";
import { Navigate } from "react-router";

function rolePath(role: Role) {
  return role === "admin" ? paths.admin : paths.workspace;
}

function getSignInMessage(error: unknown) {
  const code = (error as { code?: string })?.code;
  if (
    code === "auth/invalid-credential" ||
    code === "auth/user-not-found" ||
    code === "auth/wrong-password"
  ) {
    return "Email or password is incorrect.";
  }
  if (code === "auth/too-many-requests")
    return "Too many attempts. Please wait and try again.";
  if (code === "auth/network-request-failed")
    return "Could not connect to Firebase. Check your connection and try again.";
  return "Unable to sign in right now. Please try again.";
}

export default function LoginPage() {
  const authState = useAuth();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState<string | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const adminDemoReady = Boolean(env.adminDemoPassword);
  const driverDemoReady = Boolean(env.driverDemoPassword);
  const emailIsValid = /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim());

  if (authState.status === "authenticated") {
    return <Navigate replace to={rolePath(authState.user.role)} />;
  }

  async function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    setError(null);
    setIsSubmitting(true);

    try {
      await signIn(email.trim(), password);
    } catch (signInError) {
      setError(getSignInMessage(signInError));
    } finally {
      setIsSubmitting(false);
    }
  }

  function fillDemo(role: Role) {
    setEmail(role === "admin" ? env.adminEmail : env.driverEmail);
    setPassword(
      role === "admin"
        ? (env.adminDemoPassword ?? "")
        : (env.driverDemoPassword ?? ""),
    );
    setError(null);
  }

  return (
    <Box
      sx={{
        display: "grid",
        minHeight: "min(760px, calc(100vh - 160px))",
        placeItems: "center",
        px: { xs: 0, sm: 2 },
        py: { xs: 2, sm: 4 },
      }}
    >
      <Card
        variant="outlined"
        sx={{
          width: "100%",
          maxWidth: 480,
          borderColor: "#dce7e3",
          borderRadius: 3,
          boxShadow: "0 18px 48px rgba(20, 43, 53, 0.07)",
          bgcolor: "#fff",
        }}
      >
        <CardContent sx={{ p: { xs: 3, sm: 4.5 } }}>
          <Stack spacing={3}>
            <Box
              sx={{
                display: "flex",
                flexDirection: "column",
                alignItems: "center",
                textAlign: "center",
              }}
            >
              <Box
                component="img"
                src="/brand/abss-login-lockup.svg"
                alt="ABSS Route Dispatch — Logistics and Delivery Console"
                sx={{
                  display: "block",
                  width: 164,
                  maxWidth: "100%",
                  height: "auto",
                  mb: 2.25,
                  mx: "auto",
                }}
              />
              <Typography
                component="h1"
                variant="h1"
                sx={{
                  fontSize: { xs: "1.65rem", sm: "1.8rem" },
                  letterSpacing: "-0.035em",
                  color: "#172f42",
                }}
              >
                Sign in
              </Typography>
              <Typography
                color="text.secondary"
                sx={{ mt: 0.75, maxWidth: 320, lineHeight: 1.55 }}
              >
                Use your ABSS logistics account to continue.
              </Typography>
            </Box>

            {authState.status === "unauthorized" && (
              <Alert severity="warning">
                This account does not have an assigned Admin or Driver role.
              </Alert>
            )}
            {error && <Alert severity="error">{error}</Alert>}

            <Box component="form" onSubmit={handleSubmit} noValidate>
              <Stack spacing={1.75}>
                <TextField
                  autoComplete="username"
                  autoFocus
                  fullWidth
                  id="email"
                  label="Email address"
                  onChange={(event) => setEmail(event.target.value)}
                  required
                  type="email"
                  value={email}
                  error={Boolean(email) && !emailIsValid}
                  helperText={
                    Boolean(email) && !emailIsValid
                      ? "Enter a valid email address."
                      : " "
                  }
                />
                <TextField
                  autoComplete="current-password"
                  fullWidth
                  id="password"
                  label="Password"
                  onChange={(event) => setPassword(event.target.value)}
                  required
                  type="password"
                  value={password}
                />
                <Button
                  disabled={isSubmitting || !emailIsValid || !password}
                  endIcon={
                    isSubmitting ? (
                      <CircularProgress color="inherit" size={17} />
                    ) : (
                      <ArrowForwardRoundedIcon />
                    )
                  }
                  fullWidth
                  type="submit"
                  variant="contained"
                  sx={{
                    minHeight: 50,
                    mt: 0.5,
                    borderRadius: 1.5,
                    bgcolor: "#1456b8",
                    color: "#fff",
                    fontSize: "0.95rem",
                    fontWeight: 700,
                    letterSpacing: "-0.01em",
                    textTransform: "none",
                    boxShadow: "none",
                    "&:hover": {
                      bgcolor: "#104794",
                      boxShadow: "0 5px 14px rgba(20,86,184,0.2)",
                    },
                    "&.Mui-disabled": { bgcolor: "#dfe8e5", color: "#72827d" },
                  }}
                >
                  {isSubmitting ? "Signing in…" : "Sign in"}
                </Button>
              </Stack>
            </Box>

            {(adminDemoReady || driverDemoReady) && (
              <>
                <Divider />
                <Stack spacing={1.5}>
                  <Typography
                    sx={{
                      color: "#51645f",
                      fontSize: "0.875rem",
                      fontWeight: 650,
                    }}
                  >
                    Try a demo account
                  </Typography>
                  <Stack direction={{ xs: "column", sm: "row" }} spacing={1.25}>
                    {driverDemoReady && (
                      <Button
                        fullWidth
                        onClick={() => fillDemo("user")}
                        variant="contained"
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          minHeight: 46,
                          justifyContent: "center",
                          px: 1.5,
                          border: "1px solid #cce8de",
                          borderRadius: 1.5,
                          bgcolor: "#edf7f3",
                          color: "#126e58",
                          fontSize: "0.875rem",
                          fontWeight: 650,
                          letterSpacing: "-0.005em",
                          textTransform: "none",
                          boxShadow: "none",
                          whiteSpace: "nowrap",
                          "&:hover": { bgcolor: "#e1f1eb", boxShadow: "none" },
                        }}
                      >
                        Driver demo
                      </Button>
                    )}
                    {adminDemoReady && (
                      <Button
                        fullWidth
                        onClick={() => fillDemo("admin")}
                        variant="contained"
                        sx={{
                          flex: 1,
                          minWidth: 0,
                          minHeight: 46,
                          justifyContent: "center",
                          px: 1.5,
                          border: "1px solid #d7e2ef",
                          borderRadius: 1.5,
                          bgcolor: "#f0f4f9",
                          color: "#294d77",
                          fontSize: "0.875rem",
                          fontWeight: 650,
                          letterSpacing: "-0.005em",
                          textTransform: "none",
                          boxShadow: "none",
                          whiteSpace: "nowrap",
                          "&:hover": { bgcolor: "#e7eef7", boxShadow: "none" },
                        }}
                      >
                        Admin demo
                      </Button>
                    )}
                  </Stack>
                </Stack>
              </>
            )}
          </Stack>
        </CardContent>
      </Card>
    </Box>
  );
}
