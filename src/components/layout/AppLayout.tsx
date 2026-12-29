import { paths } from "@/app/router/paths";
import { useAuth } from "@/features/auth/AuthProvider";
import { signOutUser } from "@/features/auth/authService";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import {
  Alert,
  AppBar,
  Avatar,
  Box,
  Button,
  Chip,
  Stack,
  Toolbar,
  Typography,
} from "@mui/material";
import { useState } from "react";
import { Outlet, useLocation } from "react-router";

export function AppLayout() {
  const authState = useAuth();
  const pathname = useLocation().pathname;
  const isDriverWorkspace = pathname === paths.workspace;
  const isAdminPage = pathname === paths.admin;
  const isLoginPage = pathname === paths.login;
  const hasLightHeader = isAdminPage || isLoginPage;
  const [logoutError, setLogoutError] = useState<string | null>(null);

  async function handleLogout() {
    setLogoutError(null);
    try {
      await signOutUser();
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    }
  }

  return (
    <Box sx={{ display: "flex", minHeight: "100vh", flexDirection: "column" }}>
      {!isDriverWorkspace && (
        <AppBar
          component="header"
          elevation={0}
          position="static"
          sx={{
            bgcolor: hasLightHeader ? "#fff" : "#142b44",
            color: hasLightHeader ? "#152b35" : "common.white",
            borderBottom: hasLightHeader
              ? "1px solid #e4eae7"
              : "1px solid rgba(255,255,255,0.12)",
          }}
        >
          <Toolbar
            sx={{
              minHeight: hasLightHeader ? { xs: 68, sm: 76 } : 64,
              width: hasLightHeader ? "100%" : undefined,
              maxWidth: hasLightHeader ? 1600 : undefined,
              mx: hasLightHeader ? "auto" : undefined,
              px: { xs: 2, sm: 3, lg: hasLightHeader ? 4 : undefined },
            }}
          >
            {hasLightHeader ? (
              <Stack
                direction="row"
                spacing={1.25}
                useFlexGap
                sx={{ alignItems: "center", minWidth: 0, flexWrap: "wrap" }}
              >
                <Box
                  component="img"
                  src="/brand/abss-app-mark.svg"
                  alt="ABSS"
                  sx={{
                    width: { xs: 38, sm: 42 },
                    height: { xs: 38, sm: 42 },
                    flex: "0 0 auto",
                    borderRadius: 1,
                    border: isLoginPage ? "1px solid #e4eae7" : undefined,
                  }}
                />
                {isLoginPage ? (
                  <Stack spacing={0.1} sx={{ minWidth: 0 }}>
                    <Typography
                      sx={{
                        color: "#172f42",
                        fontSize: { xs: "1rem", sm: "1.1rem" },
                        fontWeight: 750,
                        letterSpacing: "-0.025em",
                        lineHeight: 1.15,
                      }}
                    >
                      ABSS
                    </Typography>
                    <Typography
                      sx={{
                        color: "#64746e",
                        fontSize: { xs: "0.62rem", sm: "0.68rem" },
                        fontWeight: 700,
                        letterSpacing: "0.12em",
                        lineHeight: 1.35,
                      }}
                    >
                      ROUTE DISPATCH
                    </Typography>
                  </Stack>
                ) : (
                  <Stack
                    direction={{ xs: "column", sm: "row" }}
                    spacing={{ xs: 0.25, sm: 1.25 }}
                    sx={{
                      alignItems: { xs: "flex-start", sm: "center" },
                      minWidth: 0,
                    }}
                  >
                    <Typography
                      sx={{
                        color: "#172f42",
                        fontSize: { xs: "0.95rem", sm: "1.2rem" },
                        fontWeight: 700,
                        letterSpacing: "-0.025em",
                        whiteSpace: "nowrap",
                      }}
                    >
                      DispatchFlow Console
                    </Typography>
                    <Chip
                      label="Admin: Dispatch Manager"
                      size="small"
                      sx={{
                        height: 24,
                        bgcolor: "#eef3f6",
                        color: "#40566a",
                        border: "1px solid #dce5eb",
                        fontSize: "0.68rem",
                        fontWeight: 600,
                        "& .MuiChip-label": { px: 1 },
                      }}
                    />
                  </Stack>
                )}
              </Stack>
            ) : (
              <>
                <Box
                  component="img"
                  src="/brand/abss-app-mark.svg"
                  alt="ABSS Route Dispatch"
                  sx={{
                    display: { xs: "block", sm: "none" },
                    width: 36,
                    height: 36,
                  }}
                />
                <Box
                  component="img"
                  src="/brand/abss-header-lockup.svg"
                  alt="ABSS Route Dispatch"
                  sx={{
                    display: { xs: "none", sm: "block" },
                    width: 190,
                    height: "auto",
                  }}
                />
              </>
            )}
            {authState.status === "authenticated" && isAdminPage && (
              <Stack
                direction="row"
                spacing={{ xs: 0.75, sm: 1.5 }}
                sx={{ alignItems: "center", ml: "auto" }}
              >
                <Stack
                  direction="row"
                  spacing={1}
                  sx={{
                    alignItems: "center",
                    display: { xs: "none", sm: "flex" },
                    minWidth: 0,
                  }}
                >
                  <Avatar
                    sx={{
                      width: 38,
                      height: 38,
                      bgcolor: "#e7f2ed",
                      color: "#147a63",
                    }}
                  >
                    <PersonRoundedIcon sx={{ fontSize: 23 }} />
                  </Avatar>
                  <Typography
                    variant="body2"
                    sx={{
                      color: "#4f625e",
                      maxWidth: { sm: 170, md: 230 },
                      overflow: "hidden",
                      textOverflow: "ellipsis",
                      whiteSpace: "nowrap",
                    }}
                  >
                    {authState.user.email}
                  </Typography>
                </Stack>
                <Button
                  color="inherit"
                  onClick={handleLogout}
                  size="small"
                  variant="outlined"
                  startIcon={<LogoutRoundedIcon fontSize="small" />}
                  sx={{
                    minHeight: 40,
                    px: { xs: 1.25, sm: 1.5 },
                    borderColor: "#d8e2dd",
                    borderRadius: 1.25,
                    textTransform: "none",
                    fontWeight: 600,
                    "&:hover": { borderColor: "#aec5b9", bgcolor: "#f7faf8" },
                  }}
                >
                  Log out
                </Button>
              </Stack>
            )}
            {authState.status === "authenticated" && !isAdminPage && (
              <Box
                sx={{
                  display: "flex",
                  alignItems: "center",
                  gap: 2,
                  ml: "auto",
                }}
              >
                <Typography
                  variant="body2"
                  sx={{
                    color: "rgba(255,255,255,0.76)",
                    display: { xs: "none", sm: "block" },
                  }}
                >
                  {authState.user.email}
                </Typography>
                <Button color="inherit" onClick={handleLogout} size="small">
                  Log out
                </Button>
              </Box>
            )}
          </Toolbar>
        </AppBar>
      )}

      <Box component="main" sx={{ flex: 1, width: "100%" }}>
        <Box
          sx={{
            width: "100%",
            maxWidth: isDriverWorkspace ? "none" : 1600,
            mx: "auto",
            p: isDriverWorkspace ? 0 : { xs: 2, sm: 3, lg: 4 },
          }}
        >
          {logoutError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {logoutError}
            </Alert>
          )}
          <Outlet />
        </Box>
      </Box>
    </Box>
  );
}
