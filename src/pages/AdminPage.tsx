import { useAppDispatch, useAppSelector } from "@/app/store/hooks";
import { env } from "@/config/env";
import { DispatchBoard } from "@/features/dispatch/components/DispatchBoard";
import { ShipmentTable } from "@/features/dispatch/components/ShipmentTable";
import {
  loadInitialShipments,
  selectAllShipments,
  selectShipmentLoadError,
  selectShipmentLoadStatus,
  selectShipmentMappingWarning,
} from "@/features/shipments/shipmentsSlice";
import InfoOutlinedIcon from "@mui/icons-material/InfoOutlined";
import Inventory2OutlinedIcon from "@mui/icons-material/Inventory2Outlined";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import PendingActionsOutlinedIcon from "@mui/icons-material/PendingActionsOutlined";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Paper,
  Skeleton,
  Stack,
  Typography,
} from "@mui/material";
import { useMemo, type ReactNode } from "react";

function LoadingConsole() {
  return (
    <Stack
      spacing={2.5}
      role="status"
      aria-label="Loading shipment dispatch data"
    >
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", sm: "repeat(2, 1fr)" },
          gap: 1.5,
        }}
      >
        <Skeleton variant="rounded" height={92} />
        <Skeleton variant="rounded" height={92} />
      </Box>
      <Box
        sx={{
          display: "grid",
          gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
          gap: 2,
        }}
      >
        <Skeleton variant="rounded" height={300} />
        <Skeleton variant="rounded" height={300} />
      </Box>
      <Skeleton variant="rounded" height={360} />
    </Stack>
  );
}

function SummaryStrip({
  total,
  unassigned,
  active,
}: {
  total: number;
  unassigned: number;
  active: number;
}) {
  return (
    <Box
      sx={{
        display: "grid",
        gridTemplateColumns: { xs: "1fr", sm: "repeat(3, minmax(0, 1fr))" },
        gap: { xs: 1.25, md: 2 },
      }}
    >
      <SummaryValue
        label="All shipments"
        value={total}
        description="In the register"
        icon={<Inventory2OutlinedIcon fontSize="small" />}
        tone={{ main: "#3976bd", light: "#eaf2fc", track: "#d4e3f6" }}
      />
      <SummaryValue
        label="Needs assignment"
        value={unassigned}
        description="Waiting for a driver"
        icon={<PendingActionsOutlinedIcon fontSize="small" />}
        tone={{ main: "#ba7d26", light: "#fbf2df", track: "#f1dfbd" }}
      />
      <SummaryValue
        label="On driver route"
        value={active}
        description="Assigned to the driver"
        icon={<LocalShippingOutlinedIcon fontSize="small" />}
        tone={{ main: "#4d8063", light: "#eaf2eb", track: "#d4e4d7" }}
      />
    </Box>
  );
}

function SummaryValue({
  label,
  value,
  description,
  icon,
  tone,
}: {
  label: string;
  value: number;
  description: string;
  icon: ReactNode;
  tone: { main: string; light: string; track: string };
}) {
  return (
    <Paper
      elevation={0}
      sx={{
        minWidth: 0,
        p: { xs: 1.75, sm: 2 },
        borderRadius: 2.25,
        bgcolor: "#ffffff",
        border: `1px solid ${tone.track}`,
        boxShadow: `0 3px 14px ${tone.main}24`,
        transition: "transform 160ms ease, box-shadow 160ms ease",
        "&:hover": {
          transform: "translateY(-1px)",
          boxShadow: `0 6px 18px ${tone.main}35`,
        },
        "@media (prefers-reduced-motion: reduce)": {
          transition: "none",
          "&:hover": { transform: "none" },
        },
      }}
    >
      <Stack
        direction="row"
        spacing={1.75}
        sx={{ alignItems: "center", minHeight: 74 }}
      >
        <Box
          sx={{
            position: "relative",
            flex: "0 0 auto",
            display: "grid",
            placeItems: "center",
            width: 60,
            height: 60,
          }}
          aria-hidden="true"
        >
          <CircularProgress
            variant="determinate"
            value={100}
            size={58}
            thickness={2.7}
            sx={{ position: "absolute", color: tone.track }}
          />
          <Box
            sx={{
              width: 43,
              height: 43,
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              bgcolor: tone.light,
              color: tone.main,
            }}
          >
            {icon}
          </Box>
        </Box>
        <Box sx={{ minWidth: 0 }}>
          <Typography
            variant="overline"
            sx={{
              display: "block",
              color: "#59645d",
              fontWeight: 750,
              letterSpacing: "0.07em",
              fontSize: "0.67rem",
              lineHeight: 1.25,
            }}
          >
            {label}
          </Typography>
          <Stack
            direction="row"
            spacing={1}
            sx={{ alignItems: "baseline", mt: 0.25 }}
          >
            <Typography
              variant="h2"
              sx={{
                color: "#1b3042",
                fontFamily: "inherit",
                fontSize: "1.8rem",
                fontWeight: 650,
                lineHeight: 1.1,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {value}
            </Typography>
            <Typography
              variant="caption"
              sx={{ color: "#778078", fontSize: "0.7rem" }}
            >
              {description}
            </Typography>
          </Stack>
        </Box>
      </Stack>
    </Paper>
  );
}

export default function AdminPage() {
  const dispatch = useAppDispatch();
  const status = useAppSelector(selectShipmentLoadStatus);
  const error = useAppSelector(selectShipmentLoadError);
  const warning = useAppSelector(selectShipmentMappingWarning);
  const shipments = useAppSelector(selectAllShipments);
  const unassigned = useMemo(
    () => shipments.filter((shipment) => shipment.assignedDriverId === null),
    [shipments],
  );
  const active = useMemo(
    () =>
      shipments
        .filter((shipment) => shipment.assignedDriverId === env.driverUid)
        .sort((left, right) => left.routeOrder - right.routeOrder),
    [shipments],
  );
  const today = new Intl.DateTimeFormat("en", {
    weekday: "short",
    day: "2-digit",
    month: "short",
    year: "numeric",
  }).format(new Date());

  return (
    <Stack
      spacing={{ xs: 2.5, lg: 3 }}
      sx={{ p: { xs: 1.5, sm: 2.5 }, borderRadius: 2.5, bgcolor: "#ffffff" }}
    >
      <Paper
        component="aside"
        elevation={0}
        role="note"
        sx={{
          width: "fit-content",
          maxWidth: "100%",
          alignSelf: "flex-start",
          px: { xs: 1.25, sm: 1.5 },
          py: { xs: 1, sm: 1.15 },
          display: "flex",
          alignItems: "flex-start",
          gap: 1,
          bgcolor: "#fff6e7",
          color: "#6d572d",
          border: "1px solid #f0e2c5",
          borderRadius: 1.5,
        }}
      >
        <InfoOutlinedIcon
          aria-hidden="true"
          sx={{ mt: 0.2, flex: "0 0 auto", color: "#a47c35", fontSize: 18 }}
        />
        <Typography
          sx={{ fontSize: { xs: "0.76rem", sm: "0.82rem" }, lineHeight: 1.5 }}
        >
          <Box component="span" sx={{ display: { xs: "block", sm: "inline" } }}>
            <Box component="span" sx={{ fontWeight: 700 }}>
              Dispatcher Control Center
            </Box>
            <Box component="span" sx={{ mx: 0.75, color: "#a58d62" }}>
              ·
            </Box>
          </Box>
          <Box component="span" sx={{ display: { xs: "block", sm: "inline" } }}>
            Assign shipments and monitor last-mile operations.
          </Box>
        </Typography>
      </Paper>

      <Box
        component="header"
        sx={{
          display: "flex",
          flexDirection: { xs: "column", sm: "row" },
          justifyContent: "space-between",
          alignItems: { xs: "flex-start", sm: "flex-end" },
          gap: 2,
          pt: { xs: 0.5, sm: 1.5 },
          pb: { xs: 0.5, sm: 1 },
        }}
      >
        <Box>
          <Typography
            variant="overline"
            sx={{
              color: "#8a6c3e",
              letterSpacing: "0.14em",
              fontWeight: 700,
              lineHeight: 1.2,
            }}
          >
            ABSS&nbsp; / &nbsp;ROUTE OPERATIONS
          </Typography>
          <Typography
            component="h1"
            variant="h1"
            sx={{
              mt: 0.7,
              color: "#172f42",
              fontSize: { xs: "2.15rem", sm: "2.8rem" },
              fontWeight: 680,
              lineHeight: 1.08,
              letterSpacing: "-0.035em",
            }}
          >
            Dispatch desk
          </Typography>
          <Typography
            variant="body2"
            sx={{ mt: 0.9, color: "#65716e", maxWidth: 560 }}
          >
            Assign shipments and keep each delivery moving.
          </Typography>
        </Box>
        <Box
          sx={{ minWidth: { sm: 180 }, textAlign: { sm: "right" }, pb: 0.35 }}
        >
          <Typography
            variant="caption"
            sx={{
              display: "block",
              color: "#7d857e",
              textTransform: "uppercase",
              letterSpacing: "0.12em",
              fontWeight: 700,
              fontSize: "0.65rem",
            }}
          >
            Dispatch date
          </Typography>
          <Typography
            variant="body1"
            sx={{ mt: 0.55, color: "#263d4b", fontWeight: 600 }}
          >
            {today}
          </Typography>
        </Box>
      </Box>

      {status === "idle" || status === "loading" ? (
        <LoadingConsole />
      ) : status === "failed" ? (
        <Alert
          severity="error"
          action={
            <Button
              color="inherit"
              size="small"
              onClick={() => dispatch(loadInitialShipments(env.driverUid))}
            >
              Retry
            </Button>
          }
        >
          {error ?? "Shipment data could not be loaded."}
        </Alert>
      ) : shipments.length === 0 ? (
        <Paper
          elevation={0}
          sx={{
            px: 3,
            py: 6,
            textAlign: "center",
            borderRadius: 2.5,
            bgcolor: "#efeee8",
          }}
        >
          <Typography variant="h2" sx={{ fontSize: "1.25rem" }}>
            No shipments available
          </Typography>
          <Typography color="text.secondary" sx={{ mt: 0.75 }}>
            The dispatch register is empty right now.
          </Typography>
        </Paper>
      ) : (
        <>
          <SummaryStrip
            total={shipments.length}
            unassigned={unassigned.length}
            active={active.length}
          />
          {warning && <Alert severity="warning">{warning}</Alert>}
          <DispatchBoard
            unassignedShipments={unassigned}
            driverShipments={active}
          />
          <ShipmentTable shipments={shipments} />
        </>
      )}
    </Stack>
  );
}
