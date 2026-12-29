import type { RootState } from "@/app/store/store";
import { fetchInitialShipments } from "@/features/shipments/shipmentsApi";
import type {
  Shipment,
  ShipmentPriority,
  ShipmentStatus,
} from "@/features/shipments/types";
import {
  createAsyncThunk,
  createEntityAdapter,
  createSelector,
  createSlice,
  type PayloadAction,
} from "@reduxjs/toolkit";

type ShipmentLoadStatus = "idle" | "loading" | "succeeded" | "failed";

const shipmentsAdapter = createEntityAdapter<Shipment>();

const initialState = shipmentsAdapter.getInitialState({
  status: "idle" as ShipmentLoadStatus,
  error: null as string | null,
  warning: null as string | null,
});

export const loadInitialShipments = createAsyncThunk<
  Awaited<ReturnType<typeof fetchInitialShipments>>,
  string,
  { state: RootState; rejectValue: string }
>(
  "shipments/loadInitial",
  async (driverUid, { rejectWithValue }) => {
    try {
      return await fetchInitialShipments(driverUid);
    } catch (error) {
      return rejectWithValue(
        error instanceof Error ? error.message : "Unable to load shipments.",
      );
    }
  },
  {
    condition: (_, { getState }) => {
      const state = getState();
      return (
        state.shipments.status !== "loading" &&
        state.shipments.status !== "succeeded"
      );
    },
  },
);

const shipmentsSlice = createSlice({
  name: "shipments",
  initialState,
  reducers: {
    shipmentPriorityUpdated(
      state,
      action: PayloadAction<{ id: string; priority: ShipmentPriority }>,
    ) {
      const shipment = state.entities[action.payload.id];
      if (shipment) shipment.priority = action.payload.priority;
    },
    shipmentStatusUpdated(
      state,
      action: PayloadAction<{ id: string; status: ShipmentStatus }>,
    ) {
      const shipment = state.entities[action.payload.id];
      if (!shipment) return;

      shipment.status = action.payload.status;
      if (action.payload.status === "Unassigned") {
        shipment.assignedDriverId = null;
        shipment.routeOrder = 0;
      }
    },
    shipmentAssigned(
      state,
      action: PayloadAction<{ id: string; driverId: string }>,
    ) {
      const shipment = state.entities[action.payload.id];
      if (!shipment || !action.payload.driverId || shipment.assignedDriverId)
        return;

      const assignedCount = Object.values(state.entities).filter(
        (item) => item?.assignedDriverId === action.payload.driverId,
      ).length;
      shipment.assignedDriverId = action.payload.driverId;
      shipment.routeOrder = assignedCount;
      shipment.status = "Out for Delivery";
    },
    driverRouteReordered(
      state,
      action: PayloadAction<{ driverId: string; shipmentIds: string[] }>,
    ) {
      const seenIds = new Set<string>();
      let routeOrder = 0;
      action.payload.shipmentIds.forEach((id) => {
        const shipment = state.entities[id];
        if (
          !shipment ||
          shipment.assignedDriverId !== action.payload.driverId ||
          seenIds.has(id)
        )
          return;

        shipment.routeOrder = routeOrder;
        routeOrder += 1;
        seenIds.add(id);
      });
    },
    shipmentDelivered(state, action: PayloadAction<string>) {
      const shipment = state.entities[action.payload];
      if (
        shipment?.assignedDriverId &&
        shipment.status === "Out for Delivery"
      ) {
        shipment.status = "Delivered";
      }
    },
    shipmentDeliveryFailed(
      state,
      action: PayloadAction<{ id: string; reason: string }>,
    ) {
      const shipment = state.entities[action.payload.id];
      const reason = action.payload.reason.trim();
      if (
        !shipment?.assignedDriverId ||
        shipment.status !== "Out for Delivery" ||
        !reason
      )
        return;

      shipment.status = "Failed";
      shipment.driverNote = reason;
    },
  },
  extraReducers: (builder) => {
    builder
      .addCase(loadInitialShipments.pending, (state) => {
        state.status = "loading";
        state.error = null;
        state.warning = null;
      })
      .addCase(loadInitialShipments.fulfilled, (state, action) => {
        shipmentsAdapter.setAll(state, action.payload.shipments);
        state.status = "succeeded";
        state.error = null;
        state.warning =
          action.payload.skippedCartCount > 0
            ? `${action.payload.skippedCartCount} cart(s) were skipped because no matching user was returned.`
            : null;
      })
      .addCase(loadInitialShipments.rejected, (state, action) => {
        state.status = "failed";
        state.error =
          action.payload ?? action.error.message ?? "Unable to load shipments.";
      });
  },
});

const adapterSelectors = shipmentsAdapter.getSelectors<RootState>(
  (state) => state.shipments,
);

export const {
  shipmentPriorityUpdated,
  shipmentStatusUpdated,
  shipmentAssigned,
  driverRouteReordered,
  shipmentDelivered,
  shipmentDeliveryFailed,
} = shipmentsSlice.actions;

export const selectAllShipments = adapterSelectors.selectAll;
export const selectShipmentById = adapterSelectors.selectById;
export const selectShipmentIds = adapterSelectors.selectIds;
export const selectShipmentLoadStatus = (state: RootState) =>
  state.shipments.status;
export const selectShipmentLoadError = (state: RootState) =>
  state.shipments.error;
export const selectShipmentMappingWarning = (state: RootState) =>
  state.shipments.warning;

export const selectUnassignedShipments = createSelector(
  [selectAllShipments],
  (shipments) =>
    shipments.filter((shipment) => shipment.assignedDriverId === null),
);

export const selectShipmentsForDriver = createSelector(
  [selectAllShipments, (_state: RootState, driverId: string) => driverId],
  (shipments, driverId) =>
    shipments
      .filter((shipment) => shipment.assignedDriverId === driverId)
      .sort((left, right) => left.routeOrder - right.routeOrder),
);

export const selectDriverRouteSummary = createSelector(
  [
    (state: RootState, driverId: string) =>
      selectShipmentsForDriver(state, driverId),
  ],
  (shipments) => ({
    assignedStops: shipments.length,
    completedDeliveries: shipments.filter(
      (shipment) => shipment.status === "Delivered",
    ).length,
    remainingCod: shipments.reduce(
      (total, shipment) =>
        shipment.status === "Delivered" ? total : total + shipment.codAmount,
      0,
    ),
  }),
);

export default shipmentsSlice.reducer;
