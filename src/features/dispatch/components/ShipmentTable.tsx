import { useAppDispatch } from "@/app/store/hooks";
import { env } from "@/config/env";
import { ShipmentDetailsDialog } from "@/features/dispatch/components/ShipmentDetailsDialog";
import {
  shipmentAssigned,
  shipmentPriorityUpdated,
  shipmentStatusUpdated,
} from "@/features/shipments/shipmentsSlice";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "@/features/shipments/types";
import { useDebounce } from "@/hooks/useDebounce";
import RestartAltRoundedIcon from "@mui/icons-material/RestartAltRounded";
import SearchOffOutlinedIcon from "@mui/icons-material/SearchOffOutlined";
import SearchRoundedIcon from "@mui/icons-material/SearchRounded";
import {
  Box,
  Button,
  FormControl,
  IconButton,
  InputAdornment,
  InputLabel,
  MenuItem,
  Pagination,
  Paper,
  Select,
  Stack,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TableRow,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import type { SelectChangeEvent } from "@mui/material/Select";
import { useMemo, useState } from "react";

const priorities: ShipmentPriority[] = ["Express", "Standard", "Fragile"];
const statuses: ShipmentStatus[] = [
  "Unassigned",
  "Out for Delivery",
  "Delivered",
  "Failed",
];
const money = new Intl.NumberFormat("en-US", {
  style: "currency",
  currency: "USD",
});
const headerCell = {
  bgcolor: "#e8e7df",
  color: "#58645a",
  fontSize: "0.68rem",
  fontWeight: 750,
  letterSpacing: "0.065em",
  textTransform: "uppercase" as const,
  whiteSpace: "nowrap" as const,
};

function inlineSelectSx(background: string, color: string, minWidth: number) {
  return {
    minWidth,
    bgcolor: background,
    color,
    borderRadius: 1,
    fontWeight: 650,
    fontSize: "0.78rem",
    "& .MuiSelect-select": { py: 0.7, pl: 1.1, pr: 3.4 },
    "& .MuiOutlinedInput-notchedOutline": { borderColor: "transparent" },
    "&:hover .MuiOutlinedInput-notchedOutline": {
      borderColor: "rgba(20,43,68,0.16)",
    },
    "&.Mui-focused .MuiOutlinedInput-notchedOutline": {
      borderColor: "primary.main",
      borderWidth: 1,
    },
  };
}

interface ShipmentTableProps {
  shipments: Shipment[];
}

function recipientName(shipment: Shipment) {
  return (
    `${shipment.recipient.firstName} ${shipment.recipient.lastName}`.trim() ||
    "Unknown recipient"
  );
}

function manifestSummary(shipment: Shipment) {
  if (shipment.items.length === 0) return "No manifest items";
  return shipment.items
    .map((item) => `${item.title || "Unnamed item"} ×${item.quantity}`)
    .join(", ");
}

export function ShipmentTable({ shipments }: ShipmentTableProps) {
  const dispatch = useAppDispatch();
  const [query, setQuery] = useState("");
  const [statusFilter, setStatusFilter] = useState<ShipmentStatus | "">("");
  const [priorityFilter, setPriorityFilter] = useState<ShipmentPriority | "">(
    "",
  );
  const [cityFilter, setCityFilter] = useState("");
  const [details, setDetails] = useState<Shipment | null>(null);
  const [page, setPage] = useState(0);
  const [rowsPerPage, setRowsPerPage] = useState(10);
  const debouncedQuery = useDebounce(query, 300);

  const cities = useMemo(
    () =>
      [
        ...new Set(
          shipments
            .map((shipment) => shipment.address.city.trim())
            .filter(Boolean),
        ),
      ].sort(),
    [shipments],
  );
  const filteredShipments = useMemo(() => {
    const normalizedQuery = debouncedQuery.trim().toLowerCase();
    return shipments.filter((shipment) => {
      const matchesQuery =
        !normalizedQuery ||
        [
          shipment.trackingId,
          shipment.recipient.firstName,
          shipment.recipient.lastName,
          shipment.recipient.companyName,
        ]
          .join(" ")
          .toLowerCase()
          .includes(normalizedQuery);
      return (
        matchesQuery &&
        (!statusFilter || shipment.status === statusFilter) &&
        (!priorityFilter || shipment.priority === priorityFilter) &&
        (!cityFilter || shipment.address.city === cityFilter)
      );
    });
  }, [shipments, debouncedQuery, statusFilter, priorityFilter, cityFilter]);
  const hasFilters = Boolean(
    query || statusFilter || priorityFilter || cityFilter,
  );
  const pageCount = Math.max(
    1,
    Math.ceil(filteredShipments.length / rowsPerPage),
  );
  const visiblePage = Math.min(page, pageCount - 1);
  const paginatedShipments = filteredShipments.slice(
    visiblePage * rowsPerPage,
    visiblePage * rowsPerPage + rowsPerPage,
  );

  function clearFilters() {
    setQuery("");
    setStatusFilter("");
    setPriorityFilter("");
    setCityFilter("");
    setPage(0);
  }

  function changeStatus(
    shipment: Shipment,
    event: SelectChangeEvent<ShipmentStatus>,
  ) {
    const status = event.target.value as ShipmentStatus;
    if (status === "Out for Delivery" && shipment.assignedDriverId === null) {
      dispatch(shipmentAssigned({ id: shipment.id, driverId: env.driverUid }));
      return;
    }
    dispatch(shipmentStatusUpdated({ id: shipment.id, status }));
  }

  return (
    <Paper
      component="section"
      elevation={0}
      sx={{
        minWidth: 0,
        overflow: "hidden",
        borderRadius: 2.25,
        bgcolor: "#ffffff",
      }}
      aria-labelledby="shipment-table-title"
    >
      <Stack spacing={1.75} sx={{ p: { xs: 1.5, sm: 2.25 } }}>
        <Stack
          direction={{ xs: "column", sm: "row" }}
          spacing={1}
          sx={{
            justifyContent: "space-between",
            alignItems: { xs: "stretch", sm: "center" },
          }}
        >
          <Box>
            <Typography
              id="shipment-table-title"
              component="h2"
              variant="h2"
              sx={{ fontSize: "1.22rem", letterSpacing: "-0.015em" }}
            >
              Shipment register
            </Typography>
          </Box>
          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ fontVariantNumeric: "tabular-nums" }}
          >
            <Box
              component="span"
              sx={{ color: "text.primary", fontWeight: 700 }}
            >
              {filteredShipments.length}
            </Box>{" "}
            / {shipments.length} records
          </Typography>
        </Stack>

        <Box
          sx={{
            display: "grid",
            gridTemplateColumns: {
              xs: "1fr 1fr",
              md: "minmax(210px, 1.45fr) repeat(3, minmax(125px, 0.8fr)) auto",
            },
            gap: 1,
          }}
        >
          <TextField
            size="small"
            label="Search shipments"
            placeholder="Tracking ID or recipient"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setPage(0);
            }}
            sx={{
              gridColumn: { xs: "1 / -1", md: "auto" },
              "& .MuiOutlinedInput-root": {
                bgcolor: "background.paper",
                borderRadius: 1.3,
                minHeight: 44,
              },
              "& .MuiInputLabel-root": { fontSize: "0.85rem" },
            }}
            slotProps={{
              input: {
                startAdornment: (
                  <InputAdornment position="start">
                    <SearchRoundedIcon
                      sx={{ fontSize: 19, color: "text.secondary" }}
                    />
                  </InputAdornment>
                ),
              },
              htmlInput: { "aria-label": "Search tracking ID or recipient" },
            }}
          />
          <FormControl
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "background.paper",
                borderRadius: 1.3,
                minHeight: 44,
              },
              "& .MuiInputLabel-root": { fontSize: "0.85rem" },
            }}
          >
            <InputLabel id="shipment-status-filter-label">Status</InputLabel>
            <Select
              labelId="shipment-status-filter-label"
              label="Status"
              value={statusFilter}
              onChange={(event) => {
                setStatusFilter(event.target.value as ShipmentStatus | "");
                setPage(0);
              }}
            >
              <MenuItem value="">All statuses</MenuItem>
              {statuses.map((status) => (
                <MenuItem key={status} value={status}>
                  {status}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "background.paper",
                borderRadius: 1.3,
                minHeight: 44,
              },
              "& .MuiInputLabel-root": { fontSize: "0.85rem" },
            }}
          >
            <InputLabel id="shipment-priority-filter-label">
              Priority
            </InputLabel>
            <Select
              labelId="shipment-priority-filter-label"
              label="Priority"
              value={priorityFilter}
              onChange={(event) => {
                setPriorityFilter(event.target.value as ShipmentPriority | "");
                setPage(0);
              }}
            >
              <MenuItem value="">All priorities</MenuItem>
              {priorities.map((priority) => (
                <MenuItem key={priority} value={priority}>
                  {priority}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <FormControl
            size="small"
            sx={{
              "& .MuiOutlinedInput-root": {
                bgcolor: "background.paper",
                borderRadius: 1.3,
                minHeight: 44,
              },
              "& .MuiInputLabel-root": { fontSize: "0.85rem" },
            }}
          >
            <InputLabel id="shipment-city-filter-label">City</InputLabel>
            <Select
              labelId="shipment-city-filter-label"
              label="City"
              value={cityFilter}
              onChange={(event) => {
                setCityFilter(event.target.value);
                setPage(0);
              }}
            >
              <MenuItem value="">All cities</MenuItem>
              {cities.map((city) => (
                <MenuItem key={city} value={city}>
                  {city}
                </MenuItem>
              ))}
            </Select>
          </FormControl>
          <Tooltip title="Clear filters">
            <span>
              <IconButton
                aria-label="Clear shipment filters"
                disabled={!hasFilters}
                onClick={clearFilters}
                sx={{
                  height: 44,
                  width: 44,
                  borderRadius: 1.3,
                  color: "text.secondary",
                  bgcolor: "background.paper",
                  "&:hover": { color: "#416454", bgcolor: "#e4e9e1" },
                  "&.Mui-disabled": {
                    opacity: 0.45,
                    bgcolor: "background.paper",
                  },
                }}
              >
                <RestartAltRoundedIcon fontSize="small" />
              </IconButton>
            </span>
          </Tooltip>
        </Box>
      </Stack>

      <TableContainer
        sx={{
          px: { xs: 1.5, sm: 2.25 },
          maxHeight: 660,
          overflowX: "auto",
          scrollbarColor: "#b7b9ae #efeee8",
        }}
      >
        <Table
          stickyHeader
          size="small"
          aria-label="Shipment dispatch register"
          sx={{
            minWidth: 1540,
            tableLayout: "fixed",
            borderCollapse: "separate",
            borderSpacing: "0 6px",
            "& .MuiTableCell-root": { borderBottom: 0 },
            "& .MuiTableHead-root .MuiTableRow-root > .MuiTableCell-root:first-of-type":
              {
                borderTopLeftRadius: 12,
                borderBottomLeftRadius: 12,
              },
            "& .MuiTableHead-root .MuiTableRow-root > .MuiTableCell-root:last-of-type":
              {
                borderTopRightRadius: 12,
                borderBottomRightRadius: 12,
              },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(odd)": {
              bgcolor: "#faf9f4",
            },
            "& .MuiTableBody-root .MuiTableRow-root:nth-of-type(even)": {
              bgcolor: "#f2f1eb",
            },
            "& .MuiTableBody-root .MuiTableRow-root:hover": {
              bgcolor: "#e9ede5",
            },
            "& .MuiTableBody-root .MuiTableRow-root > .MuiTableCell-root:first-of-type":
              {
                borderTopLeftRadius: 12,
                borderBottomLeftRadius: 12,
              },
            "& .MuiTableBody-root .MuiTableRow-root > .MuiTableCell-root:last-of-type":
              {
                borderTopRightRadius: 12,
                borderBottomRightRadius: 12,
              },
          }}
        >
          <TableHead>
            <TableRow>
              <TableCell
                sx={{
                  width: 150,
                  position: "sticky",
                  left: 0,
                  zIndex: 4,
                  ...headerCell,
                }}
              >
                Tracking ID
              </TableCell>
              <TableCell sx={{ width: 185, ...headerCell }}>
                Recipient
              </TableCell>
              <TableCell sx={{ width: 200, ...headerCell }}>Phone</TableCell>
              <TableCell sx={{ width: 200, ...headerCell }}>
                Street address
              </TableCell>
              <TableCell sx={{ width: 160, ...headerCell }}>
                City / postal code
              </TableCell>
              <TableCell sx={{ width: 245, ...headerCell }}>Manifest</TableCell>
              <TableCell align="right" sx={{ width: 120, ...headerCell }}>
                COD
              </TableCell>
              <TableCell sx={{ width: 145, ...headerCell }}>Priority</TableCell>
              <TableCell sx={{ width: 180, ...headerCell }}>Status</TableCell>
              <TableCell
                align="right"
                sx={{
                  width: 112,
                  position: "sticky",
                  right: 0,
                  zIndex: 4,
                  ...headerCell,
                }}
              >
                Actions
              </TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {paginatedShipments.map((shipment) => {
              const address = shipment.address.address || "Address unavailable";
              const place =
                [shipment.address.city, shipment.address.postalCode]
                  .filter(Boolean)
                  .join(" / ") || "—";
              const manifest = manifestSummary(shipment);
              return (
                <TableRow key={shipment.id} hover>
                  <TableCell
                    sx={{
                      position: "sticky",
                      left: 0,
                      zIndex: 1,
                      bgcolor: "inherit",
                    }}
                  >
                    <Typography
                      variant="body2"
                      sx={{
                        fontWeight: 700,
                        fontVariantNumeric: "tabular-nums",
                      }}
                    >
                      {shipment.trackingId}
                    </Typography>
                  </TableCell>
                  <TableCell>
                    <Tooltip
                      title={
                        shipment.recipient.companyName ||
                        recipientName(shipment)
                      }
                    >
                      <Typography variant="body2" noWrap>
                        {recipientName(shipment)}
                      </Typography>
                    </Tooltip>
                    {shipment.recipient.companyName && (
                      <Typography
                        variant="caption"
                        color="text.secondary"
                        noWrap
                        sx={{ display: "block" }}
                      >
                        {shipment.recipient.companyName}
                      </Typography>
                    )}
                  </TableCell>
                  <TableCell>{shipment.recipient.phone || "—"}</TableCell>
                  <TableCell>
                    <Tooltip title={address}>
                      <Typography variant="body2" noWrap>
                        {address}
                      </Typography>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Tooltip
                      title={[
                        shipment.address.city,
                        shipment.address.state,
                        shipment.address.postalCode,
                      ]
                        .filter(Boolean)
                        .join(", ")}
                    >
                      <Typography variant="body2" noWrap>
                        {place}
                      </Typography>
                    </Tooltip>
                  </TableCell>
                  <TableCell>
                    <Tooltip title={manifest}>
                      <Typography variant="body2" noWrap>
                        {manifest}
                      </Typography>
                    </Tooltip>
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{ fontVariantNumeric: "tabular-nums" }}
                  >
                    {money.format(shipment.codAmount)}
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      variant="outlined"
                      value={shipment.priority}
                      onChange={(event) =>
                        dispatch(
                          shipmentPriorityUpdated({
                            id: shipment.id,
                            priority: event.target.value as ShipmentPriority,
                          }),
                        )
                      }
                      inputProps={{
                        "aria-label": `Priority for ${shipment.trackingId}`,
                      }}
                      sx={inlineSelectSx(
                        shipment.priority === "Express"
                          ? "#fff2df"
                          : shipment.priority === "Fragile"
                            ? "#f1efff"
                            : "#eef2f6",
                        shipment.priority === "Express"
                          ? "#8e4c0b"
                          : shipment.priority === "Fragile"
                            ? "#504091"
                            : "#43576b",
                        112,
                      )}
                    >
                      {priorities.map((priority) => (
                        <MenuItem key={priority} value={priority}>
                          {priority}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell>
                    <Select
                      size="small"
                      variant="outlined"
                      value={shipment.status}
                      onChange={(event) => changeStatus(shipment, event)}
                      inputProps={{
                        "aria-label": `Status for ${shipment.trackingId}`,
                      }}
                      sx={inlineSelectSx(
                        shipment.status === "Delivered"
                          ? "#eaf5ef"
                          : shipment.status === "Failed"
                            ? "#faeceb"
                            : shipment.status === "Unassigned"
                              ? "#fff2df"
                              : "#eaf1f9",
                        shipment.status === "Delivered"
                          ? "#2e694b"
                          : shipment.status === "Failed"
                            ? "#923d38"
                            : shipment.status === "Unassigned"
                              ? "#8e4c0b"
                              : "#315678",
                        160,
                      )}
                    >
                      {statuses.map((status) => (
                        <MenuItem key={status} value={status}>
                          {status}
                        </MenuItem>
                      ))}
                    </Select>
                  </TableCell>
                  <TableCell
                    align="right"
                    sx={{
                      position: "sticky",
                      right: 0,
                      zIndex: 1,
                      bgcolor: "inherit",
                    }}
                  >
                    <Button
                      size="small"
                      onClick={() => setDetails(shipment)}
                      aria-label={`View details for ${shipment.trackingId}`}
                      sx={{ textTransform: "none", fontWeight: 700 }}
                    >
                      View
                    </Button>
                  </TableCell>
                </TableRow>
              );
            })}
          </TableBody>
        </Table>
        {filteredShipments.length === 0 && (
          <Stack
            role="status"
            spacing={1}
            sx={{
              width: "100%",
              minHeight: 300,
              px: 2,
              py: 4,
              alignItems: "center",
              justifyContent: "center",
              textAlign: "center",
              borderRadius: 1.5,
              bgcolor: "#faf9f4",
            }}
          >
            <Box
              sx={{
                width: 54,
                height: 54,
                mb: 0.5,
                display: "grid",
                placeItems: "center",
                borderRadius: "50%",
                bgcolor: "#e9efe9",
                color: "#416454",
              }}
              aria-hidden="true"
            >
              <SearchOffOutlinedIcon sx={{ fontSize: 29 }} />
            </Box>
            <Typography variant="subtitle1" sx={{ fontWeight: 700 }}>
              No matching shipments
            </Typography>
            <Typography variant="body2" color="text.secondary">
              Change the search or filters.
            </Typography>
            <Button
              variant="contained"
              onClick={clearFilters}
              sx={{
                mt: 0.5,
                minHeight: 42,
                px: 2,
                borderRadius: 1.25,
                bgcolor: "#416454",
                color: "#ffffff",
                textTransform: "none",
                fontWeight: 650,
                boxShadow: "none",
                "&:hover": { bgcolor: "#345443", boxShadow: "none" },
              }}
            >
              Reset filters
            </Button>
          </Stack>
        )}
      </TableContainer>
      <Stack
        direction={{ xs: "column", sm: "row" }}
        spacing={{ xs: 1, sm: 2 }}
        sx={{
          px: { xs: 1.5, sm: 2.25 },
          py: 1.5,
          alignItems: { xs: "stretch", sm: "center" },
          justifyContent: "space-between",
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
          <Stack direction="row" spacing={0.75} sx={{ alignItems: "center" }}>
            <Typography
              id="shipment-rows-per-page"
              variant="caption"
              color="text.secondary"
            >
              Rows
            </Typography>
            <Select
              size="small"
              variant="standard"
              disableUnderline
              value={rowsPerPage}
              onChange={(event) => {
                setRowsPerPage(event.target.value as number);
                setPage(0);
              }}
              inputProps={{ "aria-labelledby": "shipment-rows-per-page" }}
              sx={{
                minWidth: 48,
                "& .MuiSelect-select": {
                  py: 0.5,
                  pl: 0.75,
                  pr: 2.75,
                  fontSize: "0.8rem",
                  fontWeight: 650,
                },
              }}
            >
              {[10, 25, 50].map((option) => (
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
            {filteredShipments.length === 0
              ? "0–0"
              : `${visiblePage * rowsPerPage + 1}–${Math.min((visiblePage + 1) * rowsPerPage, filteredShipments.length)}`}{" "}
            of {filteredShipments.length}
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
            aria-label="Shipment register pages"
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
      <ShipmentDetailsDialog
        shipment={details}
        onClose={() => setDetails(null)}
      />
    </Paper>
  );
}
