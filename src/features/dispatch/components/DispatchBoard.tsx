import { useAppDispatch } from "@/app/store/hooks";
import { env } from "@/config/env";
import { shipmentAssigned } from "@/features/shipments/shipmentsSlice";
import type { Shipment } from "@/features/shipments/types";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  useDraggable,
  useDroppable,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import { CSS } from "@dnd-kit/utilities";
import DragIndicatorIcon from "@mui/icons-material/DragIndicator";
import LocalShippingOutlinedIcon from "@mui/icons-material/LocalShippingOutlined";
import {
  Alert,
  Box,
  Button,
  IconButton,
  Paper,
  Snackbar,
  Stack,
  Tooltip,
  Typography,
} from "@mui/material";
import { useState } from "react";

const DRIVER_QUEUE_ID = "active-driver-queue";

interface DispatchBoardProps {
  unassignedShipments: Shipment[];
  driverShipments: Shipment[];
}

function recipientName(shipment: Shipment) {
  return (
    `${shipment.recipient.firstName} ${shipment.recipient.lastName}`.trim() ||
    "Unknown recipient"
  );
}

function ShipmentSummary({ shipment }: { shipment: Shipment }) {
  const street = shipment.address.address || "Address unavailable";
  const place = [shipment.address.city, shipment.address.postalCode]
    .filter(Boolean)
    .join(" ");

  return (
    <Box sx={{ minWidth: 0, flex: 1 }}>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 0.15, sm: 1 }}
        useFlexGap
        sx={{
          alignItems: { xs: "flex-start", sm: "center" },
          flexWrap: "wrap",
        }}
      >
        <Typography
          variant="body2"
          sx={{
            fontWeight: 700,
            color: "text.primary",
            fontVariantNumeric: "tabular-nums",
          }}
        >
          {shipment.trackingId}
        </Typography>
        <Typography variant="body2" color="text.secondary" noWrap>
          {recipientName(shipment)}
        </Typography>
      </Stack>
      <Typography
        variant="caption"
        color="text.secondary"
        noWrap
        title={[street, place].filter(Boolean).join(", ")}
      >
        {[street, place].filter(Boolean).join(", ")}
      </Typography>
    </Box>
  );
}

function DraggableShipment({
  shipment,
  onAssign,
}: {
  shipment: Shipment;
  onAssign: (id: string) => void;
}) {
  const {
    attributes,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    isDragging,
  } = useDraggable({
    id: `shipment-${shipment.id}`,
    data: { shipmentId: shipment.id },
  });

  return (
    <Paper
      component="li"
      ref={setNodeRef}
      elevation={0}
      sx={{
        display: "flex",
        alignItems: "center",
        gap: { xs: 0.5, sm: 1 },
        px: { xs: 0.75, sm: 1.25 },
        py: 1,
        listStyle: "none",
        border: 0,
        borderRadius: 1.5,
        bgcolor: "#fbfaf6",
        opacity: isDragging ? 0.45 : 1,
        transform: CSS.Translate.toString(transform),
        transition: isDragging
          ? "none"
          : "background-color 150ms ease, border-color 150ms ease",
        "&:hover": { bgcolor: "#ffffff" },
      }}
    >
      <Tooltip title={`Drag ${shipment.trackingId} into the driver queue`}>
        <IconButton
          ref={setActivatorNodeRef}
          size="small"
          aria-label={`Drag shipment ${shipment.trackingId} to the driver queue`}
          {...listeners}
          {...attributes}
          sx={{
            touchAction: "none",
            cursor: "grab",
            color: "text.disabled",
            "&:hover": { color: "primary.main" },
          }}
        >
          <DragIndicatorIcon fontSize="small" />
        </IconButton>
      </Tooltip>
      <ShipmentSummary shipment={shipment} />
      <Typography
        variant="caption"
        sx={{
          display: { xs: "none", sm: "block" },
          color:
            shipment.priority === "Express"
              ? "#9b672c"
              : shipment.priority === "Fragile"
                ? "#6a6384"
                : "#737d75",
          fontWeight: 650,
        }}
      >
        {shipment.priority}
      </Typography>
      <Button
        size="small"
        onClick={() => onAssign(shipment.id)}
        sx={{
          minWidth: 68,
          minHeight: 44,
          px: 1.2,
          borderRadius: 1.25,
          textTransform: "none",
          fontWeight: 700,
          color: "#315844",
          "&:hover": { bgcolor: "#e8eee8" },
        }}
      >
        Place
      </Button>
    </Paper>
  );
}

function DriverQueue({ shipments }: { shipments: Shipment[] }) {
  const { isOver, setNodeRef } = useDroppable({ id: DRIVER_QUEUE_ID });

  return (
    <Box
      ref={setNodeRef}
      role="region"
      aria-label="Active driver queue drop zone"
      sx={{
        minHeight: 230,
        p: 1,
        borderRadius: 1.75,
        bgcolor: isOver ? "#dce7df" : "#e9ece6",
        transition: "background-color 150ms ease",
      }}
    >
      {shipments.length === 0 ? (
        <Stack
          spacing={0.75}
          sx={{
            minHeight: 210,
            alignItems: "center",
            justifyContent: "center",
          }}
        >
          <Box
            sx={{
              width: 38,
              height: 38,
              borderRadius: 1.5,
              display: "grid",
              placeItems: "center",
              bgcolor: "#dce6de",
              color: "#426451",
            }}
          >
            <LocalShippingOutlinedIcon fontSize="small" />
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ textAlign: "center", maxWidth: 230, mt: 0.5 }}
          >
            Driver queue is clear. Assign a shipment to add the first stop.
          </Typography>
        </Stack>
      ) : (
        <Stack
          component="ul"
          spacing={0.75}
          sx={{ p: 0, m: 0, listStyle: "none" }}
        >
          {shipments.map((shipment, index) => (
            <Paper
              component="li"
              key={shipment.id}
              elevation={0}
              sx={{
                px: 1.25,
                py: 1.15,
                listStyle: "none",
                borderRadius: 1.5,
                bgcolor: "#fbfaf6",
              }}
            >
              <Stack
                direction="row"
                spacing={1.1}
                sx={{ alignItems: "center" }}
              >
                <Box
                  sx={{
                    width: 30,
                    height: 30,
                    display: "grid",
                    placeItems: "center",
                    flex: "0 0 auto",
                    borderRadius: 1.1,
                    bgcolor: "#e2e7df",
                    color: "#34513e",
                    fontSize: "0.77rem",
                    fontWeight: 650,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {String(index + 1).padStart(2, "0")}
                </Box>
                <ShipmentSummary shipment={shipment} />
                <Typography
                  variant="caption"
                  sx={{
                    display: { xs: "none", sm: "block" },
                    color: "#64796a",
                    fontWeight: 650,
                    whiteSpace: "nowrap",
                  }}
                >
                  {shipment.status}
                </Typography>
              </Stack>
            </Paper>
          ))}
        </Stack>
      )}
    </Box>
  );
}

export function DispatchBoard({
  unassignedShipments,
  driverShipments,
}: DispatchBoardProps) {
  const dispatch = useAppDispatch();
  const [notice, setNotice] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor),
  );

  function assignShipment(id: string) {
    const shipment = unassignedShipments.find((item) => item.id === id);
    if (!shipment) return;

    dispatch(shipmentAssigned({ id, driverId: env.driverUid }));
    setNotice(`${shipment.trackingId} assigned to the driver queue.`);
  }

  function handleDragEnd(event: DragEndEvent) {
    const shipmentId = event.active.data.current?.shipmentId;
    if (event.over?.id === DRIVER_QUEUE_ID && typeof shipmentId === "string") {
      assignShipment(shipmentId);
    }
  }

  return (
    <DndContext sensors={sensors} onDragEnd={handleDragEnd}>
      <Box component="section" aria-label="Dispatch assignment board">
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: { xs: "1fr", md: "repeat(2, minmax(0, 1fr))" },
            gap: { xs: 1.5, lg: 2 },
          }}
        >
          <Paper
            component="section"
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              minWidth: 0,
              borderRadius: 2.25,
              bgcolor: "#eeeae0",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.75,
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    color: "#946c35",
                    letterSpacing: "0.12em",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  01 / UNASSIGNED POOL
                </Typography>
                <Typography
                  component="h2"
                  variant="h2"
                  sx={{
                    mt: 0.35,
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: "1.45rem",
                    fontWeight: 500,
                    color: "#233a36",
                  }}
                >
                  Ready for dispatch
                </Typography>
              </Box>
              <Box sx={{ minWidth: 48, textAlign: "right" }}>
                <Typography
                  sx={{
                    fontFamily: "inherit",
                    color: "#a36824",
                    fontSize: "1.8rem",
                    fontWeight: 600,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {unassignedShipments.length}
                </Typography>
                <Typography variant="caption" sx={{ color: "#7a756b" }}>
                  shipments
                </Typography>
              </Box>
            </Stack>
            {unassignedShipments.length === 0 ? (
              <Stack
                sx={{
                  minHeight: 160,
                  alignItems: "center",
                  justifyContent: "center",
                }}
              >
                <Typography variant="body2" color="text.secondary">
                  Nothing is waiting for assignment.
                </Typography>
              </Stack>
            ) : (
              <Box
                component="ul"
                sx={{
                  display: "grid",
                  gap: 0.75,
                  maxHeight: 340,
                  overflowY: "auto",
                  p: 0,
                  pr: 0.5,
                  m: 0,
                }}
              >
                {unassignedShipments.map((shipment) => (
                  <DraggableShipment
                    key={shipment.id}
                    shipment={shipment}
                    onAssign={assignShipment}
                  />
                ))}
              </Box>
            )}
          </Paper>

          <Paper
            component="section"
            elevation={0}
            sx={{
              p: { xs: 1.75, sm: 2.25 },
              minWidth: 0,
              borderRadius: 2.25,
              bgcolor: "#e8ece6",
            }}
          >
            <Stack
              direction="row"
              sx={{
                alignItems: "center",
                justifyContent: "space-between",
                mb: 1.75,
              }}
            >
              <Box>
                <Typography
                  variant="overline"
                  sx={{
                    color: "#54725f",
                    letterSpacing: "0.12em",
                    fontWeight: 700,
                    lineHeight: 1.3,
                  }}
                >
                  02 / DRIVER ROUTE
                </Typography>
                <Typography
                  component="h2"
                  variant="h2"
                  sx={{
                    mt: 0.35,
                    fontFamily: 'Georgia, "Times New Roman", serif',
                    fontSize: "1.45rem",
                    fontWeight: 500,
                    color: "#233a36",
                  }}
                >
                  Active sequence
                </Typography>
              </Box>
              <Box sx={{ minWidth: 48, textAlign: "right" }}>
                <Typography
                  sx={{
                    fontFamily: "inherit",
                    color: "#416454",
                    fontSize: "1.8rem",
                    fontWeight: 600,
                    lineHeight: 1,
                    fontVariantNumeric: "tabular-nums",
                  }}
                >
                  {driverShipments.length}
                </Typography>
                <Typography variant="caption" sx={{ color: "#6d786e" }}>
                  stops
                </Typography>
              </Box>
            </Stack>
            <DriverQueue shipments={driverShipments} />
          </Paper>
        </Box>
      </Box>
      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={3000}
        onClose={() => setNotice(null)}
      >
        <Alert
          severity="success"
          variant="filled"
          onClose={() => setNotice(null)}
        >
          {notice}
        </Alert>
      </Snackbar>
    </DndContext>
  );
}
