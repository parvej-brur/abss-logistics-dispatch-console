import type { Shipment } from "@/features/shipments/types";
import { useSortable } from "@dnd-kit/sortable";
import { CSS } from "@dnd-kit/utilities";
import DragIndicatorRoundedIcon from "@mui/icons-material/DragIndicatorRounded";
import ExpandLessRoundedIcon from "@mui/icons-material/ExpandLessRounded";
import ExpandMoreRoundedIcon from "@mui/icons-material/ExpandMoreRounded";
import PhoneOutlinedIcon from "@mui/icons-material/PhoneOutlined";
import PlaceOutlinedIcon from "@mui/icons-material/PlaceOutlined";
import ReportProblemOutlinedIcon from "@mui/icons-material/ReportProblemOutlined";
import TaskAltRoundedIcon from "@mui/icons-material/TaskAltRounded";
import {
  Box,
  Button,
  Chip,
  Collapse,
  IconButton,
  Paper,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  Tooltip,
  Typography,
} from "@mui/material";
import { useState } from "react";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

interface DriverStopCardProps {
  shipment: Shipment;
  position: number;
  onDelivered: (shipment: Shipment) => void;
  onFailure: (shipment: Shipment) => void;
}

function statusTone(status: Shipment["status"]) {
  if (status === "Delivered") return { color: "#2e694b", bgcolor: "#e5f0e7" };
  if (status === "Failed") return { color: "#923d38", bgcolor: "#f7e9e5" };
  return { color: "#315678", bgcolor: "#e8edf2" };
}

function priorityTone(priority: Shipment["priority"]) {
  if (priority === "Express") return { color: "#965c1d", bgcolor: "#f6ecda" };
  if (priority === "Fragile") return { color: "#655582", bgcolor: "#eeebf4" };
  return { color: "#526257", bgcolor: "#e9ece7" };
}

function recipientName(shipment: Shipment) {
  return (
    `${shipment.recipient.firstName} ${shipment.recipient.lastName}`.trim() ||
    "Unknown recipient"
  );
}

function ParcelManifest({
  shipment,
  open,
}: {
  shipment: Shipment;
  open: boolean;
}) {
  return (
    <Collapse
      in={open}
      timeout="auto"
      unmountOnExit
      sx={{
        gridColumn: "1 / -1",
        gridRow: { xs: 3, sm: 2 },
        mb: { xs: "6px", sm: 0 },
      }}
    >
      <Box id={`manifest-${shipment.id}`} sx={{ pt: 0.5 }}>
        <Typography
          variant="caption"
          sx={{
            display: "block",
            mb: 0.8,
            color: "#68746d",
            fontWeight: 700,
            textTransform: "uppercase",
            letterSpacing: "0.06em",
            fontSize: { xs: "0.7rem", sm: "0.75rem" },
          }}
        >
          Parcel manifest
        </Typography>
        {shipment.items.length === 0 ? (
          <Typography variant="body2" color="text.secondary">
            No parcel items were returned.
          </Typography>
        ) : (
          <TableContainer
            component={Paper}
            elevation={0}
            sx={{
              border: "1px solid #e5ece8",
              borderRadius: 1.5,
              bgcolor: "#f8faf9",
              overflow: "hidden",
            }}
          >
            <Table
              size="small"
              aria-label={`Parcel manifest for ${shipment.trackingId}`}
              sx={{
                tableLayout: "fixed",
                "& .MuiTableCell-root": { borderColor: "#e6eeea" },
              }}
            >
              <TableHead>
                <TableRow sx={{ bgcolor: "#eef4f1" }}>
                  <TableCell
                    sx={{
                      color: "#61746d",
                      fontSize: "0.67rem",
                      fontWeight: 750,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Item
                  </TableCell>
                  <TableCell
                    align="center"
                    sx={{
                      width: { xs: 54, sm: 70 },
                      color: "#61746d",
                      fontSize: "0.67rem",
                      fontWeight: 750,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Qty
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      width: { xs: 120, sm: 126 },
                      color: "#61746d",
                      fontSize: "0.67rem",
                      fontWeight: 750,
                      letterSpacing: "0.06em",
                      textTransform: "uppercase",
                    }}
                  >
                    Subtotal
                  </TableCell>
                </TableRow>
              </TableHead>
              <TableBody>
                {shipment.items.map((item, itemIndex) => (
                  <TableRow
                    key={`${item.title}-${itemIndex}`}
                    sx={{ "&:last-child td": { borderBottom: 0 } }}
                  >
                    <TableCell sx={{ minWidth: 0, py: 1 }}>
                      <Tooltip title={item.title || "Unnamed item"}>
                        <Typography
                          variant="body2"
                          noWrap
                          sx={{ color: "#263b4b", fontWeight: 550 }}
                        >
                          {item.title || "Unnamed item"}
                        </Typography>
                      </Tooltip>
                    </TableCell>
                    <TableCell
                      align="center"
                      sx={{
                        py: 1,
                        color: "#64736e",
                        fontSize: "0.84rem",
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {item.quantity}
                    </TableCell>
                    <TableCell
                      align="right"
                      sx={{
                        py: 1,
                        color: "#263b4b",
                        fontSize: { xs: "0.78rem", sm: "0.87rem" },
                        fontWeight: 700,
                        fontVariantNumeric: "tabular-nums",
                        whiteSpace: "nowrap",
                      }}
                    >
                      {money.format(item.quantity * item.price)}
                    </TableCell>
                  </TableRow>
                ))}
              </TableBody>
            </Table>
          </TableContainer>
        )}
      </Box>
    </Collapse>
  );
}

export function DriverStopCard({
  shipment,
  position,
  onDelivered,
  onFailure,
}: DriverStopCardProps) {
  const [manifestOpen, setManifestOpen] = useState(false);
  const {
    attributes,
    isDragging,
    listeners,
    setActivatorNodeRef,
    setNodeRef,
    transform,
    transition,
  } = useSortable({ id: shipment.id });

  const address = shipment.address.address || "Address unavailable";
  const place = [
    shipment.address.city,
    shipment.address.state,
    shipment.address.postalCode,
  ]
    .filter(Boolean)
    .join(", ");
  const isActive = shipment.status === "Out for Delivery";

  return (
    <Paper
      component="li"
      ref={setNodeRef}
      elevation={0}
      sx={{
        listStyle: "none",
        overflow: "hidden",
        border: "1px solid #e4ebe7",
        borderRadius: 2,
        bgcolor: "background.paper",
        opacity: isDragging ? 0.6 : 1,
        transform: CSS.Transform.toString(transform),
        transition,
        boxShadow: isDragging
          ? "0 12px 28px rgba(27,48,66,0.13)"
          : "0 1px 2px rgba(19,48,48,0.025)",
        "&:hover": {
          borderColor: "#cbdcd4",
          boxShadow: "0 5px 18px rgba(23,68,57,0.06)",
        },
        "@media (prefers-reduced-motion: reduce)": { transition: "none" },
      }}
    >
      <Stack spacing={{ xs: 2, sm: 2.25 }} sx={{ p: { xs: 1.5, sm: 2 } }}>
        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "40px 36px minmax(0, 1fr)",
              sm: "44px 36px minmax(0, 1fr) auto",
            },
            columnGap: { xs: 0.75, sm: 1.25 },
            rowGap: 0.75,
            alignItems: "center",
          }}
        >
          <Tooltip title={`Reorder stop ${position}`}>
            <IconButton
              ref={setActivatorNodeRef}
              aria-label={`Drag to reorder stop ${position}, ${shipment.trackingId}`}
              {...attributes}
              {...listeners}
              sx={{
                gridColumn: 1,
                gridRow: 1,
                width: 40,
                height: 40,
                color: "#83909a",
                cursor: "grab",
                touchAction: "none",
                "&:hover": { color: "primary.main", bgcolor: "#f2f5f8" },
                "&:active": { cursor: "grabbing" },
              }}
            >
              <DragIndicatorRoundedIcon />
            </IconButton>
          </Tooltip>
          <Box
            sx={{
              gridColumn: 2,
              gridRow: 1,
              width: 36,
              height: 36,
              flex: "0 0 auto",
              display: "grid",
              placeItems: "center",
              borderRadius: "50%",
              bgcolor: "#e7f4ee",
              color: "#147a63",
              fontWeight: 700,
              fontSize: "0.82rem",
              fontVariantNumeric: "tabular-nums",
            }}
            aria-label={`Stop ${position}`}
          >
            {position}
          </Box>
          <Typography
            variant="subtitle1"
            sx={{
              gridColumn: 3,
              gridRow: 1,
              minWidth: 0,
              color: "#193a3c",
              fontSize: { xs: "0.92rem", sm: "1rem" },
              fontWeight: 720,
              lineHeight: 1.3,
              letterSpacing: "-0.01em",
            }}
          >
            {shipment.trackingId}
            <Box
              component="span"
              sx={{ mx: 0.75, color: "#aab1b5", fontWeight: 400 }}
            >
              ·
            </Box>
            {recipientName(shipment)}
          </Typography>
          <Stack
            direction="row"
            spacing={0.75}
            useFlexGap
            sx={{
              gridColumn: { xs: 3, sm: 4 },
              gridRow: { xs: 2, sm: 1 },
              flexWrap: "wrap",
              justifySelf: { xs: "start", sm: "end" },
            }}
          >
            <Chip
              label={shipment.status}
              size="small"
              sx={{
                ...statusTone(shipment.status),
                borderRadius: 1,
                fontWeight: 650,
              }}
            />
            <Chip
              label={shipment.priority}
              size="small"
              sx={{
                ...priorityTone(shipment.priority),
                borderRadius: 1,
                fontWeight: 650,
              }}
            />
          </Stack>
          <Stack
            direction="column"
            spacing={0.7}
            sx={{
              gridColumn: { xs: 3, sm: "3 / 5" },
              gridRow: { xs: 3, sm: 2 },
              minWidth: 0,
              color: "#637571",
            }}
          >
            {shipment.recipient.companyName && (
              <Typography variant="caption" color="text.secondary" noWrap>
                {shipment.recipient.companyName}
              </Typography>
            )}
            <Stack
              direction={{ xs: "column", lg: "row" }}
              spacing={{ xs: 0.7, lg: 2 }}
              useFlexGap
              sx={{ minWidth: 0 }}
            >
              <Stack
                direction="row"
                spacing={0.65}
                sx={{ minWidth: 0, alignItems: "center" }}
              >
                <PlaceOutlinedIcon
                  aria-hidden="true"
                  sx={{ flex: "0 0 auto", fontSize: 17, color: "#19816a" }}
                />
                <Tooltip title={[address, place].filter(Boolean).join(", ")}>
                  <Typography variant="body2" noWrap sx={{ minWidth: 0 }}>
                    {address}
                    {place ? `, ${place}` : ""}
                  </Typography>
                </Tooltip>
              </Stack>
              {shipment.recipient.phone && (
                <Stack
                  direction="row"
                  spacing={0.65}
                  sx={{ alignItems: "center" }}
                >
                  <PhoneOutlinedIcon
                    aria-hidden="true"
                    sx={{ flex: "0 0 auto", fontSize: 16, color: "#72837d" }}
                  />
                  <Typography variant="body2" sx={{ whiteSpace: "nowrap" }}>
                    {shipment.recipient.phone}
                  </Typography>
                </Stack>
              )}
            </Stack>
          </Stack>
        </Box>

        <Stack
          spacing={0}
          sx={{
            ml: "8px",
            overflow: "hidden",
            border: "1px solid #e5ece8",
            borderRadius: 1.5,
          }}
        >
          <Box
            sx={{
              display: "grid",
              gridTemplateColumns: {
                xs: "minmax(0, 1fr)",
                sm: "minmax(0, 1fr) auto auto",
              },
              alignItems: "center",
              columnGap: 1,
              rowGap: 0.75,
              p: { xs: 1, sm: 1.1 },
              bgcolor: "#f7faf8",
            }}
          >
            <Stack
              direction="row"
              spacing={1}
              sx={{
                gridColumn: 1,
                gridRow: 1,
                alignItems: "center",
                flexWrap: "wrap",
              }}
            >
              <Typography
                variant="caption"
                color="text.secondary"
                sx={{
                  fontWeight: 650,
                  letterSpacing: "0.04em",
                  textTransform: "uppercase",
                }}
              >
                Cash on delivery
              </Typography>
              <Typography
                variant="body2"
                sx={{
                  color: "#263b4b",
                  fontWeight: 750,
                  fontVariantNumeric: "tabular-nums",
                }}
              >
                {money.format(shipment.codAmount)}
              </Typography>
            </Stack>

            <Button
              size="small"
              variant="text"
              aria-expanded={manifestOpen}
              aria-controls={`manifest-${shipment.id}`}
              onClick={() => setManifestOpen((open) => !open)}
              endIcon={
                manifestOpen ? (
                  <ExpandLessRoundedIcon />
                ) : (
                  <ExpandMoreRoundedIcon />
                )
              }
              sx={{
                gridColumn: { xs: 1, sm: 2 },
                gridRow: { xs: 2, sm: 1 },
                minHeight: 44,
                px: 1.25,
                justifyContent: { xs: "space-between", sm: "center" },
                textTransform: "none",
                color: "#345470",
                fontWeight: 650,
              }}
            >
              {manifestOpen
                ? "Hide manifest"
                : `View manifest (${shipment.items.length})`}
            </Button>
            <ParcelManifest shipment={shipment} open={manifestOpen} />
            {isActive && (
              <Stack
                direction={{ xs: "column", sm: "row" }}
                spacing={1}
                useFlexGap
                sx={{
                  gridColumn: { xs: 1, sm: 3 },
                  gridRow: { xs: 4, sm: 1 },
                  flexWrap: "wrap",
                }}
              >
                <Button
                  size="small"
                  variant="contained"
                  color="success"
                  startIcon={<TaskAltRoundedIcon />}
                  onClick={() => onDelivered(shipment)}
                  sx={{
                    minHeight: 44,
                    px: 1.6,
                    textTransform: "none",
                    fontWeight: 700,
                    borderRadius: 1.25,
                    boxShadow: "none",
                    "&:hover": { boxShadow: "none" },
                  }}
                >
                  Mark delivered
                </Button>
                <Button
                  size="small"
                  variant="outlined"
                  color="error"
                  startIcon={<ReportProblemOutlinedIcon />}
                  onClick={() => onFailure(shipment)}
                  sx={{
                    minHeight: 44,
                    px: 1.5,
                    textTransform: "none",
                    fontWeight: 650,
                    borderRadius: 1.25,
                  }}
                >
                  Report issue
                </Button>
              </Stack>
            )}
          </Box>

          {shipment.status === "Failed" && shipment.driverNote && (
            <Stack
              direction="row"
              spacing={1.1}
              sx={{
                alignItems: "flex-start",
                px: 1.25,
                py: 1.1,
                bgcolor: "#fff6e8",
                borderTop: "1px solid #f0dfc2",
              }}
            >
              <Box
                aria-hidden="true"
                sx={{
                  width: 32,
                  height: 32,
                  flex: "0 0 auto",
                  display: "grid",
                  placeItems: "center",
                  borderRadius: 1,
                  bgcolor: "#f7e7c8",
                  color: "#96601f",
                }}
              >
                <ReportProblemOutlinedIcon sx={{ fontSize: 19 }} />
              </Box>
              <Box sx={{ minWidth: 0, pt: 0.1 }}>
                <Typography
                  sx={{
                    color: "#80571f",
                    fontSize: "0.76rem",
                    fontWeight: 750,
                    lineHeight: 1.35,
                  }}
                >
                  Delivery issue
                </Typography>
                <Typography
                  variant="body2"
                  sx={{ mt: 0.2, color: "#5e5140", overflowWrap: "anywhere" }}
                >
                  {shipment.driverNote}
                </Typography>
              </Box>
            </Stack>
          )}
        </Stack>

        {shipment.status === "Delivered" && (
          <Typography
            variant="caption"
            sx={{ ml: { xs: 0, sm: 12.5 }, color: "#3e7653", fontWeight: 650 }}
          >
            Delivery completed · COD collected
          </Typography>
        )}
      </Stack>
    </Paper>
  );
}
