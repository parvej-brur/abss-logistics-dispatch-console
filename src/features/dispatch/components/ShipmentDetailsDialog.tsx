import type { Shipment } from "@/features/shipments/types";
import CloseIcon from "@mui/icons-material/Close";
import {
  Box,
  Chip,
  Dialog,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  Typography,
} from "@mui/material";

const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});

interface ShipmentDetailsDialogProps {
  shipment: Shipment | null;
  onClose: () => void;
}

function statusTone(status: Shipment["status"]) {
  if (status === "Delivered") return { color: "#2e694b", bgcolor: "#e5f0e7" };
  if (status === "Failed") return { color: "#923d38", bgcolor: "#f7e9e5" };
  if (status === "Unassigned") return { color: "#8e5b20", bgcolor: "#f6ecda" };
  return { color: "#315678", bgcolor: "#e8edf2" };
}

function priorityTone(priority: Shipment["priority"]) {
  if (priority === "Express") return { color: "#965c1d", bgcolor: "#f6ecda" };
  if (priority === "Fragile") return { color: "#655582", bgcolor: "#eeebf4" };
  return { color: "#526257", bgcolor: "#e9ece7" };
}

export function ShipmentDetailsDialog({
  shipment,
  onClose,
}: ShipmentDetailsDialogProps) {
  const address = shipment
    ? [
        shipment.address.city,
        shipment.address.state,
        shipment.address.postalCode,
      ]
        .filter(Boolean)
        .join(", ")
    : "";

  return (
    <Dialog
      open={Boolean(shipment)}
      onClose={onClose}
      fullWidth
      maxWidth="sm"
      aria-labelledby="shipment-details-title"
      sx={{
        "& .MuiDialog-paper": {
          borderRadius: 2.5,
          overflow: "hidden",
          bgcolor: "#ffffff",
        },
      }}
    >
      {shipment && (
        <>
          <DialogTitle
            id="shipment-details-title"
            sx={{
              position: "relative",
              px: { xs: 2.5, sm: 3 },
              pt: 2.5,
              pb: 2,
              bgcolor: "#ffffff",
            }}
          >
            <Typography
              variant="overline"
              sx={{
                color: "#6f796f",
                letterSpacing: "0.12em",
                fontWeight: 700,
                lineHeight: 1.3,
              }}
            >
              SHIPMENT DETAILS
            </Typography>
            <Typography
              variant="h2"
              sx={{
                mt: 0.5,
                pr: 5,
                color: "#1b3042",
                fontSize: "1.4rem",
                fontWeight: 700,
                fontVariantNumeric: "tabular-nums",
              }}
            >
              {shipment.trackingId}
            </Typography>
            <Stack
              direction="row"
              spacing={0.75}
              useFlexGap
              sx={{ mt: 1.25, flexWrap: "wrap" }}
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
            <IconButton
              onClick={onClose}
              aria-label="Close shipment details"
              sx={{
                position: "absolute",
                right: 16,
                top: 16,
                color: "#536257",
              }}
            >
              <CloseIcon />
            </IconButton>
          </DialogTitle>
          <DialogContent sx={{ px: { xs: 2.5, sm: 3 }, py: 2.5 }}>
            <Stack spacing={2.25}>
              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 1.25,
                }}
              >
                <Box sx={{ p: 1.75, borderRadius: 1.5, bgcolor: "#e9efe9" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      color: "#52685a",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 700,
                    }}
                  >
                    Cash to collect
                  </Typography>
                  <Typography
                    variant="h2"
                    sx={{
                      mt: 0.7,
                      color: "#264b36",
                      fontSize: "1.65rem",
                      fontWeight: 650,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {money.format(shipment.codAmount)}
                  </Typography>
                </Box>
                <Box sx={{ p: 1.75, borderRadius: 1.5, bgcolor: "#f4f3ee" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      color: "#70776f",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 700,
                    }}
                  >
                    Parcels
                  </Typography>
                  <Typography
                    variant="h2"
                    sx={{
                      mt: 0.7,
                      color: "#263b4b",
                      fontSize: "1.65rem",
                      fontWeight: 650,
                      fontVariantNumeric: "tabular-nums",
                    }}
                  >
                    {shipment.items.length}
                  </Typography>
                </Box>
              </Box>

              <Box
                sx={{
                  display: "grid",
                  gridTemplateColumns: {
                    xs: "1fr",
                    sm: "repeat(2, minmax(0, 1fr))",
                  },
                  gap: 1.25,
                }}
              >
                <Box sx={{ p: 1.75, borderRadius: 1.5, bgcolor: "#f7f7f3" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.65,
                      color: "#70776f",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 700,
                    }}
                  >
                    Recipient
                  </Typography>
                  <Typography
                    variant="subtitle1"
                    sx={{ color: "#1b3042", fontWeight: 700, lineHeight: 1.35 }}
                  >
                    {`${shipment.recipient.firstName} ${shipment.recipient.lastName}`.trim() ||
                      "Unknown recipient"}
                  </Typography>
                  {shipment.recipient.companyName && (
                    <Typography
                      variant="body2"
                      color="text.secondary"
                      sx={{ mt: 0.3 }}
                    >
                      {shipment.recipient.companyName}
                    </Typography>
                  )}
                  {shipment.recipient.phone && (
                    <Typography
                      variant="body2"
                      sx={{ mt: 0.7, color: "#315844", fontWeight: 650 }}
                    >
                      {shipment.recipient.phone}
                    </Typography>
                  )}
                </Box>
                <Box sx={{ p: 1.75, borderRadius: 1.5, bgcolor: "#f7f7f3" }}>
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      mb: 0.65,
                      color: "#70776f",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 700,
                    }}
                  >
                    Delivery address
                  </Typography>
                  <Typography
                    variant="body2"
                    sx={{ color: "#1b3042", fontWeight: 650, lineHeight: 1.5 }}
                  >
                    {shipment.address.address || "Address unavailable"}
                  </Typography>
                  <Typography
                    variant="body2"
                    color="text.secondary"
                    sx={{ mt: 0.25, lineHeight: 1.5 }}
                  >
                    {address || "Location unavailable"}
                  </Typography>
                </Box>
              </Box>

              <Box>
                <Stack
                  direction="row"
                  sx={{
                    alignItems: "baseline",
                    justifyContent: "space-between",
                    mb: 1,
                  }}
                >
                  <Typography
                    variant="subtitle1"
                    sx={{ color: "#1b3042", fontWeight: 700 }}
                  >
                    Manifest
                  </Typography>
                  <Typography variant="caption" color="text.secondary">
                    {shipment.items.length}{" "}
                    {shipment.items.length === 1 ? "item" : "items"}
                  </Typography>
                </Stack>
                {shipment.items.length === 0 ? (
                  <Typography variant="body2" color="text.secondary">
                    No manifest items returned.
                  </Typography>
                ) : (
                  <Stack spacing={0.75}>
                    {shipment.items.map((item, index) => (
                      <Stack
                        key={`${item.title}-${index}`}
                        direction="row"
                        spacing={2}
                        sx={{
                          alignItems: "center",
                          justifyContent: "space-between",
                          py: 1.15,
                          px: 1.25,
                          borderRadius: 1.25,
                          bgcolor: "#f4f3ee",
                        }}
                      >
                        <Box sx={{ minWidth: 0 }}>
                          <Typography
                            variant="body2"
                            sx={{ color: "#263b4b", fontWeight: 600 }}
                          >
                            {item.title || "Unnamed item"}
                          </Typography>
                          <Typography variant="caption" color="text.secondary">
                            Qty {item.quantity} × {money.format(item.price)}
                          </Typography>
                        </Box>
                        <Typography
                          variant="body2"
                          sx={{
                            color: "#263b4b",
                            fontWeight: 650,
                            fontVariantNumeric: "tabular-nums",
                            whiteSpace: "nowrap",
                          }}
                        >
                          {money.format(item.quantity * item.price)}
                        </Typography>
                      </Stack>
                    ))}
                  </Stack>
                )}
              </Box>
              {shipment.driverNote && (
                <Box
                  sx={{
                    p: 1.5,
                    borderRadius: 1.5,
                    bgcolor: "#faf0de",
                    color: "#74511f",
                  }}
                >
                  <Typography
                    variant="caption"
                    sx={{
                      display: "block",
                      textTransform: "uppercase",
                      letterSpacing: "0.08em",
                      fontWeight: 700,
                    }}
                  >
                    Driver note
                  </Typography>
                  <Typography variant="body2" sx={{ mt: 0.4 }}>
                    {shipment.driverNote}
                  </Typography>
                </Box>
              )}
            </Stack>
          </DialogContent>
        </>
      )}
    </Dialog>
  );
}
