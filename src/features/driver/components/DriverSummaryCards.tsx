import AccountBalanceWalletOutlinedIcon from "@mui/icons-material/AccountBalanceWalletOutlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import TaskAltOutlinedIcon from "@mui/icons-material/TaskAltOutlined";
import { Box, CircularProgress, Paper, Stack, Typography } from "@mui/material";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

interface DriverSummaryCardsProps {
  assignedStops: number;
  completedDeliveries: number;
  remainingCod: number;
}

export function DriverSummaryCards({
  assignedStops,
  completedDeliveries,
  remainingCod,
}: DriverSummaryCardsProps) {
  const metrics = [
    {
      label: "Assigned stops",
      value: String(assignedStops),
      detail: "Stops on your route",
      icon: <LocalShippingOutlinedIcon fontSize="small" />,
      color: "#1767b2",
      background: "#edf5ff",
      border: "#d5e7fa",
      halo: "rgba(42,119,193,0.12)",
      progress: undefined,
    },
    {
      label: "Completed deliveries",
      value: `${completedDeliveries} / ${assignedStops}`,
      detail: assignedStops > 0 ? "Stops completed" : "No assigned stops",
      icon: <TaskAltOutlinedIcon fontSize="small" />,
      color: "#078268",
      background: "#eaf7f1",
      border: "#cdeade",
      halo: "rgba(13,153,119,0.12)",
      progress:
        assignedStops > 0
          ? Math.min(100, (completedDeliveries / assignedStops) * 100)
          : 0,
    },
    {
      label: "Remaining COD",
      value: money.format(remainingCod),
      detail: "Cash still to collect",
      icon: <AccountBalanceWalletOutlinedIcon fontSize="small" />,
      color: "#a66d18",
      background: "#fff7e8",
      border: "#f2e3c2",
      halo: "rgba(194,136,42,0.12)",
      progress: undefined,
    },
  ];

  return (
    <Box
      aria-label="Route summary"
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
        gap: { xs: 1.25, md: 1.75 },
      }}
    >
      {metrics.map((metric) => (
        <Paper
          key={metric.label}
          elevation={0}
          sx={{
            minWidth: 0,
            p: { xs: 1.6, sm: 1.8, md: 2 },
            borderRadius: 2.1,
            bgcolor: metric.background,
            border: `0.5px solid ${metric.border}`,
            boxShadow: `0 5px 18px ${metric.halo}`,
            transition: "box-shadow 160ms ease, transform 160ms ease",
            "&:hover": {
              transform: "translateY(-1px)",
              boxShadow: `0 8px 22px ${metric.halo}`,
            },
          }}
        >
          <Stack direction="row" spacing={1.5} sx={{ alignItems: "center" }}>
            {metric.progress === undefined ? (
              <Box
                aria-hidden="true"
                sx={{
                  width: 48,
                  height: 48,
                  flex: "0 0 auto",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: "50%",
                  bgcolor: "#fff",
                  color: metric.color,
                  boxShadow: `0 3px 13px ${metric.halo}`,
                }}
              >
                {metric.icon}
              </Box>
            ) : (
              <Box
                sx={{
                  position: "relative",
                  width: 54,
                  height: 54,
                  flex: "0 0 auto",
                  display: "grid",
                  placeItems: "center",
                }}
              >
                <CircularProgress
                  variant="determinate"
                  value={100}
                  size={54}
                  thickness={3.5}
                  sx={{ position: "absolute", color: "#cdeade" }}
                />
                <CircularProgress
                  variant="determinate"
                  value={metric.progress}
                  size={54}
                  thickness={3.5}
                  aria-label={`${Math.round(metric.progress)}% of deliveries completed`}
                  sx={{ position: "absolute", color: metric.color }}
                />
                <Typography
                  aria-hidden="true"
                  sx={{
                    color: metric.color,
                    fontSize: "0.7rem",
                    fontWeight: 750,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {Math.round(metric.progress)}%
                </Typography>
              </Box>
            )}
            <Box sx={{ minWidth: 0 }}>
              <Typography
                sx={{
                  display: "block",
                  color: "#33484b",
                  fontSize: "0.78rem",
                  fontWeight: 650,
                  lineHeight: 1.35,
                }}
              >
                {metric.label}
              </Typography>
              <Typography
                sx={{
                  mt: 0.3,
                  color: metric.color,
                  fontSize: { xs: "1.3rem", md: "1.65rem" },
                  fontWeight: 650,
                  letterSpacing: "-0.035em",
                  lineHeight: 1.15,
                  fontVariantNumeric: "tabular-nums",
                  whiteSpace: "nowrap",
                }}
              >
                {metric.value}
              </Typography>
              <Typography
                sx={{ color: "#71807b", fontSize: "0.72rem", lineHeight: 1.4 }}
              >
                {metric.detail}
              </Typography>
            </Box>
          </Stack>
        </Paper>
      ))}
    </Box>
  );
}
