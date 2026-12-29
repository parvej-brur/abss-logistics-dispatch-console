import type { Shipment } from "@/features/shipments/types";
import CloseRoundedIcon from "@mui/icons-material/CloseRounded";
import {
  Button,
  Dialog,
  DialogActions,
  DialogContent,
  DialogTitle,
  IconButton,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { useState, type FormEvent } from "react";

interface FailureNoteDialogProps {
  shipment: Shipment | null;
  onClose: () => void;
  onSave: (shipment: Shipment, reason: string) => void;
}

export function FailureNoteDialog({
  shipment,
  onClose,
  onSave,
}: FailureNoteDialogProps) {
  const [reason, setReason] = useState("");

  function handleSubmit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const cleanedReason = reason.trim();
    if (!shipment || !cleanedReason) return;

    onSave(shipment, cleanedReason);
    setReason("");
  }

  function handleClose() {
    setReason("");
    onClose();
  }

  return (
    <Dialog
      open={Boolean(shipment)}
      onClose={handleClose}
      fullWidth
      maxWidth="xs"
      aria-labelledby="failure-note-title"
      sx={{
        "& .MuiDialog-container": {
          alignItems: "flex-end",
          justifyContent: "flex-end",
          p: { xs: 1.5, sm: 3 },
        },
        "& .MuiDialog-paper": { m: 0, borderRadius: 2.5 },
      }}
    >
      <form onSubmit={handleSubmit}>
        <DialogTitle id="failure-note-title" sx={{ pr: 7, pb: 1 }}>
          Report failed delivery
          <IconButton
            aria-label="Close failure note"
            onClick={handleClose}
            sx={{ position: "absolute", top: 12, right: 12 }}
          >
            <CloseRoundedIcon />
          </IconButton>
        </DialogTitle>
        <DialogContent>
          <Stack spacing={1.75} sx={{ pt: 0.75 }}>
            <Typography variant="body2" color="text.secondary">
              Add a brief reason for {shipment?.trackingId ?? "this stop"}. This
              note will be saved with the shipment.
            </Typography>
            <TextField
              autoFocus
              required
              fullWidth
              multiline
              minRows={3}
              maxRows={5}
              label="Failure reason"
              placeholder="For example: customer unavailable"
              value={reason}
              onChange={(event) => setReason(event.target.value.slice(0, 240))}
              helperText={`${reason.length}/240 characters`}
              slotProps={{
                htmlInput: { maxLength: 240, "aria-label": "Failure reason" },
              }}
            />
          </Stack>
        </DialogContent>
        <DialogActions sx={{ px: 3, pb: 2.5, gap: 1 }}>
          <Button
            onClick={handleClose}
            sx={{ minHeight: 44, textTransform: "none" }}
          >
            Cancel
          </Button>
          <Button
            type="submit"
            variant="contained"
            color="error"
            disabled={!reason.trim()}
            sx={{
              minHeight: 44,
              px: 2,
              textTransform: "none",
              fontWeight: 700,
              boxShadow: "none",
              "&:hover": { boxShadow: "none" },
            }}
          >
            Save failure note
          </Button>
        </DialogActions>
      </form>
    </Dialog>
  );
}
