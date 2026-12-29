import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { env } from "@/config/env";
import { useAuth } from "@/features/auth/AuthProvider";
import { signOutUser } from "@/features/auth/authService";
import { DriverRouteList } from "@/features/driver/components/DriverRouteList";
import { DriverSummaryCards } from "@/features/driver/components/DriverSummaryCards";
import { DriverWorkspaceSkeleton } from "@/features/driver/components/DriverWorkspaceSkeleton";
import {
  loadInitialShipments,
  selectDriverRouteSummary,
  selectShipmentLoadError,
  selectShipmentLoadStatus,
  selectShipmentMappingWarning,
  selectShipmentsForDriver,
} from "@/features/shipments/shipmentsSlice";
import CalendarTodayOutlinedIcon from "@mui/icons-material/CalendarTodayOutlined";
import HomeOutlinedIcon from "@mui/icons-material/HomeOutlined";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import LogoutRoundedIcon from "@mui/icons-material/LogoutRounded";
import PersonRoundedIcon from "@mui/icons-material/PersonRounded";
import TwoWheelerRoundedIcon from "@mui/icons-material/TwoWheelerRounded";
import {
  Alert,
  Avatar,
  Box,
  Button,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useEffect, useState } from "react";

export function DriverWorkspace() {
  const authState = useAuth();
  const dispatch = useAppDispatch();
  const [logoutError, setLogoutError] = useState<string | null>(null);
  const [activeSection, setActiveSection] = useState<"overview" | "my-route">(
    "overview",
  );
  const [showRouteHint, setShowRouteHint] = useState(true);
  const loadStatus = useAppSelector(selectShipmentLoadStatus);
  const loadError = useAppSelector(selectShipmentLoadError);
  const mappingWarning = useAppSelector(selectShipmentMappingWarning);
  const route = useAppSelector((state) =>
    selectShipmentsForDriver(state, env.driverUid),
  );
  const summary = useAppSelector((state) =>
    selectDriverRouteSummary(state, env.driverUid),
  );
  const email =
    authState.status === "authenticated" ? authState.user.email : null;
  const today = new Intl.DateTimeFormat("en", {
    weekday: "long",
    month: "short",
    day: "numeric",
  }).format(new Date());

  useEffect(() => {
    const timer = window.setTimeout(() => setShowRouteHint(false), 30_000);
    return () => window.clearTimeout(timer);
  }, []);

  async function handleLogout() {
    setLogoutError(null);
    try {
      await signOutUser();
    } catch {
      setLogoutError("Unable to log out. Please try again.");
    }
  }

  return (
    <Box sx={{ minHeight: "100vh", bgcolor: "#f3f6f5", color: "#152b35" }}>
      <Box
        component="aside"
        aria-label="Driver workspace navigation"
        sx={{
          position: { xs: "relative", md: "fixed" },
          zIndex: 2,
          inset: { md: "0 auto 0 0" },
          width: { xs: "100%", md: 232 },
          minHeight: { xs: "auto", md: "100vh" },
          display: "flex",
          flexDirection: { xs: "row", md: "column" },
          flexWrap: { xs: "wrap", md: "nowrap" },
          alignItems: { xs: "center", md: "stretch" },
          gap: { xs: 1.5, md: 0 },
          px: { xs: 2, md: 2.25 },
          py: { xs: 1.25, md: 2.5 },
          overflow: "hidden",
          bgcolor: "#063e40",
          color: "#eef8f5",
          borderRight: { md: "1px solid rgba(213,237,228,0.13)" },
          boxShadow: { xs: "0 2px 12px rgba(6,62,64,0.12)", md: "none" },
        }}
      >
        <Stack
          direction="row"
          spacing={1.35}
          sx={{
            alignItems: "center",
            minWidth: 0,
            flex: { xs: 1, md: "initial" },
            position: "relative",
            zIndex: 1,
          }}
        >
          <Box
            sx={{
              width: 48,
              height: 48,
              flex: "0 0 auto",
              display: "grid",
              placeItems: "center",
              borderRadius: 1.5,
              bgcolor: "#0b7168",
              color: "#eafff7",
            }}
          >
            <TwoWheelerRoundedIcon sx={{ fontSize: 32 }} />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              sx={{
                fontSize: "0.96rem",
                fontWeight: 750,
                letterSpacing: "-0.01em",
                lineHeight: 1.25,
              }}
            >
              Driver route
            </Typography>
            <Typography
              sx={{
                mt: 0.2,
                color: "rgba(238,248,245,0.68)",
                fontSize: "0.65rem",
                fontWeight: 650,
                letterSpacing: "0.09em",
                lineHeight: 1.3,
                textTransform: "uppercase",
              }}
            >
              Workspace
            </Typography>
          </Box>
        </Stack>

        <Stack
          component="nav"
          aria-label="Workspace sections"
          direction={{ xs: "row", md: "column" }}
          spacing={0.6}
          sx={{
            ml: { xs: 0, md: 0 },
            mt: { xs: 0.25, md: 4.5 },
            width: { xs: "100%", md: "auto" },
            flexShrink: 0,
            position: "relative",
            zIndex: 1,
          }}
        >
          <Button
            component="a"
            href="#overview"
            onClick={() => setActiveSection("overview")}
            startIcon={<HomeOutlinedIcon fontSize="small" />}
            sx={{
              justifyContent: "flex-start",
              flex: { xs: 1, md: "initial" },
              minHeight: 46,
              px: 1.4,
              color:
                activeSection === "overview"
                  ? "#f4fffc"
                  : "rgba(238,248,245,0.82)",
              bgcolor: activeSection === "overview" ? "#07876c" : "transparent",
              borderRadius: 1.7,
              textTransform: "none",
              fontWeight: activeSection === "overview" ? 700 : 550,
              "&:hover": {
                bgcolor:
                  activeSection === "overview"
                    ? "#0b9678"
                    : "rgba(255,255,255,0.1)",
              },
            }}
          >
            Workspace
          </Button>
          <Button
            type="button"
            aria-controls="my-route"
            onClick={() => {
              setActiveSection("my-route");
              document
                .getElementById("my-route")
                ?.scrollIntoView({ behavior: "smooth", block: "start" });
            }}
            startIcon={<LocalShippingOutlinedIcon fontSize="small" />}
            sx={{
              justifyContent: "flex-start",
              flex: { xs: 1, md: "initial" },
              minHeight: 46,
              px: 1.4,
              color:
                activeSection === "my-route"
                  ? "#f4fffc"
                  : "rgba(238,248,245,0.82)",
              bgcolor: activeSection === "my-route" ? "#07876c" : "transparent",
              borderRadius: 1.7,
              textTransform: "none",
              fontWeight: activeSection === "my-route" ? 700 : 550,
              "&:hover": {
                color: "#fff",
                bgcolor:
                  activeSection === "my-route"
                    ? "#0b9678"
                    : "rgba(255,255,255,0.1)",
              },
            }}
          >
            My stops
          </Button>
          <Button
            onClick={handleLogout}
            startIcon={<LogoutRoundedIcon fontSize="small" />}
            sx={{
              justifyContent: "flex-start",
              flex: { xs: 1, md: "initial" },
              minHeight: 46,
              px: 1.4,
              color: "rgba(238,248,245,0.82)",
              borderRadius: 1.7,
              textTransform: "none",
              fontWeight: 550,
              "&:hover": { color: "#fff", bgcolor: "rgba(255,255,255,0.1)" },
            }}
          >
            Log out
          </Button>
        </Stack>

        <Box
          component="img"
          src="/images/driver-delivery-scooter.svg"
          alt=""
          aria-hidden="true"
          sx={{
            display: { xs: "none", md: "block" },
            position: "absolute",
            left: 12,
            bottom: 0,
            width: "calc(100% - 24px)",
            height: 235,
            objectFit: "contain",
            objectPosition: "center bottom",
            pointerEvents: "none",
          }}
        />
      </Box>

      <Box
        component="main"
        sx={{ minWidth: 0, ml: { md: "232px" }, minHeight: "100vh" }}
      >
        <Box
          component="header"
          sx={{
            minHeight: { xs: 78, sm: 92 },
            px: { xs: 2, sm: 3.5, lg: 5 },
            py: { xs: 1.5, sm: 2 },
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            bgcolor: "#fff",
            borderBottom: "1px solid #e4eae7",
          }}
        >
          <Box sx={{ minWidth: 0 }}>
            <Typography
              component="h1"
              sx={{
                color: "#152b35",
                fontSize: { xs: "1.05rem", sm: "1.45rem" },
                fontWeight: 720,
                letterSpacing: "-0.025em",
                lineHeight: 1.25,
              }}
            >
              Driver Route Workspace
            </Typography>
            <Typography
              sx={{
                mt: 0.35,
                color: "#647571",
                fontSize: { xs: "0.72rem", sm: "0.88rem" },
              }}
            >
              Manage today’s stops and keep deliveries moving.
            </Typography>
          </Box>
          <Stack
            direction="row"
            spacing={{ xs: 0.75, sm: 1.3 }}
            sx={{ alignItems: "center", flexShrink: 0 }}
          >
            <Box
              sx={{
                display: { xs: "none", sm: "block" },
                minWidth: 0,
                maxWidth: 190,
              }}
            >
              <Typography
                noWrap
                sx={{ color: "#243b3c", fontSize: "0.8rem", fontWeight: 650 }}
              >
                {email ?? "Driver account"}
              </Typography>
              <Typography sx={{ color: "#71807b", fontSize: "0.7rem" }}>
                Signed in
              </Typography>
            </Box>
            <Avatar
              aria-label="Driver profile"
              sx={{
                width: { xs: 40, sm: 48 },
                height: { xs: 40, sm: 48 },
                bgcolor: "#dceee8",
                color: "#075b51",
                fontSize: "0.78rem",
                fontWeight: 750,
              }}
            >
              <PersonRoundedIcon sx={{ fontSize: { xs: 25, sm: 29 } }} />
            </Avatar>
          </Stack>
        </Box>

        <Box
          id="overview"
          sx={{
            width: "100%",
            maxWidth: 1440,
            mx: "auto",
            px: { xs: 2, sm: 3, lg: 4.5 },
            pt: { xs: 1.25, sm: 2, lg: 2.5 },
            pb: { xs: 2, sm: 3, lg: 4.5 },
          }}
        >
          {showRouteHint && (
            <Paper
              component="aside"
              elevation={0}
              role="note"
              sx={{
                width: "fit-content",
                maxWidth: "100%",
                mb: { xs: 2, md: 2.5 },
                px: { xs: 1.25, sm: 1.5 },
                py: { xs: 1, sm: 1.15 },
                display: "flex",
                alignItems: { xs: "flex-start", sm: "center" },
                gap: 1.1,
                bgcolor: "#eef5fa",
                color: "#34515d",
                border: "1px solid #d8e5ed",
                borderRadius: 1.5,
              }}
            >
              <InfoOutlinedIcon
                aria-hidden="true"
                sx={{
                  mt: { xs: 0.15, sm: 0 },
                  flex: "0 0 auto",
                  color: "#387287",
                  fontSize: 19,
                }}
              />
              <Typography
                sx={{
                  fontSize: { xs: "0.77rem", sm: "0.82rem" },
                  lineHeight: 1.5,
                }}
              >
                <Box
                  component="span"
                  sx={{ display: { xs: "block", sm: "inline" } }}
                >
                  <Box component="span" sx={{ fontWeight: 700 }}>
                    Driver workspace
                  </Box>
                  <Box component="span" sx={{ mx: 0.75, color: "#7a929a" }}>
                    ·
                  </Box>
                </Box>
                <Box
                  component="span"
                  sx={{ display: { xs: "block", sm: "inline" } }}
                >
                  Drag stops to sequence your route, view manifests, and update
                  delivery status.
                </Box>
              </Typography>
            </Paper>
          )}
          {logoutError && (
            <Alert severity="error" sx={{ mb: 2 }}>
              {logoutError}
            </Alert>
          )}
          <Stack spacing={{ xs: 2, md: 2.75 }}>
            <Stack
              direction="row"
              spacing={2}
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                pb: 0.25,
              }}
            >
              <Typography
                component="h2"
                sx={{
                  color: "#193a3c",
                  fontSize: { xs: "1.25rem", sm: "1.75rem" },
                  fontWeight: 680,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.15,
                }}
              >
                Today’s route
              </Typography>
              <Stack
                direction="row"
                spacing={0.8}
                sx={{ alignItems: "center", flexShrink: 0, color: "#62746e" }}
              >
                <CalendarTodayOutlinedIcon sx={{ fontSize: 16 }} />
                <Typography sx={{ fontSize: "0.82rem", fontWeight: 600 }}>
                  {today}
                </Typography>
              </Stack>
            </Stack>

            <Stack
              id="my-route"
              spacing={{ xs: 2, md: 2.75 }}
              sx={{ scrollMarginTop: 24 }}
            >
              {loadStatus === "idle" || loadStatus === "loading" ? (
                <DriverWorkspaceSkeleton />
              ) : loadStatus === "failed" ? (
                <Alert
                  severity="error"
                  action={
                    <Button
                      color="inherit"
                      size="small"
                      onClick={() =>
                        dispatch(loadInitialShipments(env.driverUid))
                      }
                    >
                      Retry
                    </Button>
                  }
                >
                  {loadError ?? "Your route could not be loaded."}
                </Alert>
              ) : (
                <>
                  <DriverSummaryCards
                    assignedStops={summary.assignedStops}
                    completedDeliveries={summary.completedDeliveries}
                    remainingCod={summary.remainingCod}
                  />
                  {mappingWarning && (
                    <Alert severity="warning">{mappingWarning}</Alert>
                  )}
                  <Box>
                    {route.length > 0 ? (
                      <DriverRouteList shipments={route} />
                    ) : (
                      <Paper
                        elevation={0}
                        sx={{
                          minHeight: 260,
                          px: 3,
                          py: 5,
                          display: "flex",
                          flexDirection: "column",
                          alignItems: "center",
                          justifyContent: "center",
                          textAlign: "center",
                          borderRadius: 2.25,
                          bgcolor: "#ffffff",
                          border: "1px solid #e1e9e5",
                        }}
                      >
                        <Box
                          aria-hidden="true"
                          sx={{
                            width: 48,
                            height: 48,
                            mb: 1.25,
                            display: "grid",
                            placeItems: "center",
                            borderRadius: 1.5,
                            bgcolor: "#e4f2ed",
                            color: "#187461",
                          }}
                        >
                          <LocalShippingOutlinedIcon />
                        </Box>
                        <Typography
                          variant="h2"
                          sx={{ color: "#193a3c", fontSize: "1.2rem" }}
                        >
                          No stops assigned
                        </Typography>
                        <Typography
                          variant="body2"
                          color="text.secondary"
                          sx={{ mt: 0.5, maxWidth: 380 }}
                        >
                          Your route is clear. New assignments from dispatch
                          will appear here.
                        </Typography>
                      </Paper>
                    )}
                  </Box>
                </>
              )}
            </Stack>
          </Stack>
        </Box>
      </Box>
    </Box>
  );
}
