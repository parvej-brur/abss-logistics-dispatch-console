import { useAppDispatch } from "@/app/store/hooks";
import { env } from "@/config/env";
import { DriverStopCard } from "@/features/driver/components/DriverStopCard";
import { FailureNoteDialog } from "@/features/driver/components/FailureNoteDialog";
import {
  driverRouteReordered,
  shipmentDelivered,
  shipmentDeliveryFailed,
} from "@/features/shipments/shipmentsSlice";
import type { Shipment } from "@/features/shipments/types";
import type { DragEndEvent } from "@dnd-kit/core";
import {
  DndContext,
  KeyboardSensor,
  PointerSensor,
  closestCenter,
  useSensor,
  useSensors,
} from "@dnd-kit/core";
import {
  SortableContext,
  arrayMove,
  sortableKeyboardCoordinates,
  verticalListSortingStrategy,
} from "@dnd-kit/sortable";
import AltRouteRoundedIcon from "@mui/icons-material/AltRouteRounded";
import {
  Alert,
  Box,
  Chip,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Snackbar,
  Stack,
  Typography,
} from "@mui/material";
import { useState } from "react";

interface DriverRouteListProps {
  shipments: Shipment[];
}

export function DriverRouteList({ shipments }: DriverRouteListProps) {
  const dispatch = useAppDispatch();
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(5);
  const [failureShipment, setFailureShipment] = useState<Shipment | null>(null);
  const [notice, setNotice] = useState<string | null>(null);
  const sensors = useSensors(
    useSensor(PointerSensor, { activationConstraint: { distance: 8 } }),
    useSensor(KeyboardSensor, {
      coordinateGetter: sortableKeyboardCoordinates,
    }),
  );
  const pageCount = Math.max(1, Math.ceil(shipments.length / rowsPerPage));
  const visiblePage = Math.min(page, pageCount - 1);
  const pageShipments = shipments.slice(
    visiblePage * rowsPerPage,
    (visiblePage + 1) * rowsPerPage,
  );

  function handleDragEnd(event: DragEndEvent) {
    const { active, over } = event;
    if (!over || active.id === over.id) return;

    const oldIndex = shipments.findIndex(
      (shipment) => shipment.id === active.id,
    );
    const newIndex = shipments.findIndex((shipment) => shipment.id === over.id);
    if (oldIndex < 0 || newIndex < 0) return;

    const reordered = arrayMove(shipments, oldIndex, newIndex);
    dispatch(
      driverRouteReordered({
        driverId: env.driverUid,
        shipmentIds: reordered.map((shipment) => shipment.id),
      }),
    );
    setNotice(
      `${reordered[newIndex].trackingId} moved to stop ${newIndex + 1}.`,
    );
  }

  function markDelivered(shipment: Shipment) {
    dispatch(shipmentDelivered(shipment.id));
    setNotice(`${shipment.trackingId} marked delivered.`);
  }

  function saveFailure(shipment: Shipment, reason: string) {
    dispatch(shipmentDeliveryFailed({ id: shipment.id, reason }));
    setFailureShipment(null);
    setNotice(`${shipment.trackingId} marked failed. Note saved.`);
  }

  return (
    <Paper
      component="section"
      elevation={0}
      aria-labelledby="driver-route-title"
      sx={{
        p: { xs: 1.5, sm: 2.25, lg: 2.75 },
        borderRadius: 2.25,
        bgcolor: "#ffffff",
        border: "1px solid #e2e9e6",
      }}
    >
      <Stack
        direction="row"
        spacing={1.5}
        sx={{ alignItems: "center", justifyContent: "space-between", mb: 2.1 }}
      >
        <Stack
          direction="row"
          spacing={1.2}
          sx={{ alignItems: "center", minWidth: 0 }}
        >
          <Box
            aria-hidden="true"
            sx={{
              width: 40,
              height: 40,
              flex: "0 0 auto",
              display: "grid",
              placeItems: "center",
              borderRadius: 1.4,
              bgcolor: "#e8f4ef",
              color: "#117a64",
            }}
          >
            <AltRouteRoundedIcon />
          </Box>
          <Box sx={{ minWidth: 0 }}>
            <Typography
              id="driver-route-title"
              component="h2"
              variant="h2"
              sx={{
                color: "#1b3042",
                fontSize: { xs: "1rem", sm: "1.25rem" },
                letterSpacing: "-0.02em",
              }}
            >
              My route sequence
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 0.2, fontSize: { xs: "0.76rem", sm: "0.82rem" } }}
            >
              Drag stops to change the order.
            </Typography>
          </Box>
        </Stack>
        <Chip
          label={`${shipments.length} ${shipments.length === 1 ? "stop" : "stops"}`}
          size="small"
          sx={{
            bgcolor: "#edf4f1",
            color: "#356457",
            borderRadius: 1.2,
            fontWeight: 650,
            height: 30,
            flexShrink: 0,
          }}
        />
      </Stack>

      <DndContext
        sensors={sensors}
        collisionDetection={closestCenter}
        onDragEnd={handleDragEnd}
      >
        <SortableContext
          items={pageShipments.map((shipment) => shipment.id)}
          strategy={verticalListSortingStrategy}
        >
          <Stack
            component="ol"
            spacing={1.25}
            sx={{ listStyle: "none", p: 0, m: 0 }}
          >
            {pageShipments.map((shipment, pageIndex) => {
              const index = visiblePage * rowsPerPage + pageIndex;
              return (
                <DriverStopCard
                  key={shipment.id}
                  shipment={shipment}
                  position={index + 1}
                  onDelivered={markDelivered}
                  onFailure={setFailureShipment}
                />
              );
            })}
          </Stack>
        </SortableContext>
      </DndContext>

      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={1.25}
        sx={{
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
          mt: 2,
          pt: 1.5,
          borderTop: "1px solid #e7eeeb",
        }}
      >
        <Stack
          direction="row"
          spacing={1.5}
          sx={{
            alignItems: "center",
            justifyContent: { xs: "space-between", sm: "flex-start" },
          }}
        >
          <Stack direction="row" spacing={0.5} sx={{ alignItems: "center" }}>
            <Typography variant="caption" color="text.secondary">
              Stops
            </Typography>
            <Select
              size="small"
              variant="standard"
              disableUnderline
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(Number(event.target.value));
                setPage(0);
              }}
              inputProps={{ "aria-label": "Stops per page" }}
              sx={{
                "& .MuiSelect-select": {
                  py: 0.5,
                  pl: 0.5,
                  pr: 2.5,
                  fontSize: "0.8rem",
                  fontWeight: 650,
                },
              }}
            >
              {[5, 10, 25].map((option) => (
                <MenuItem key={option} value={option}>
                  {option}
                </MenuItem>
              ))}
            </Select>
          </Stack>
          <Typography
            variant="caption"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums", whiteSpace: "nowrap" }}
          >
            {shipments.length === 0
              ? "0–0 of 0 stops"
              : `${visiblePage * rowsPerPage + 1}–${Math.min((visiblePage + 1) * rowsPerPage, shipments.length)} of ${shipments.length} stops`}
          </Typography>
        </Stack>
        {pageCount > 1 && (
          <Pagination
            count={pageCount}
            page={visiblePage + 1}
            onChange={(_, nextPage) => setPage(nextPage - 1)}
            siblingCount={0}
            boundaryCount={1}
            size="small"
            shape="rounded"
            aria-label="Driver route pages"
            sx={{
              alignSelf: { xs: "center", sm: "auto" },
              "& .MuiPaginationItem-root": {
                minWidth: 36,
                height: 36,
                borderRadius: 1.2,
                color: "#526257",
                fontWeight: 600,
              },
              "& .MuiPaginationItem-root.Mui-selected": {
                bgcolor: "#416454",
                color: "#fff",
                "&:hover": { bgcolor: "#345443" },
              },
            }}
          />
        )}
      </Stack>

      <FailureNoteDialog
        key={failureShipment?.id ?? "closed"}
        shipment={failureShipment}
        onClose={() => setFailureShipment(null)}
        onSave={saveFailure}
      />
      <Snackbar
        open={Boolean(notice)}
        autoHideDuration={3000}
        anchorOrigin={{ vertical: "top", horizontal: "right" }}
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
    </Paper>
  );
}
