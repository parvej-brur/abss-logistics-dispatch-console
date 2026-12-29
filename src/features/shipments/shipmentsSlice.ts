import { createEntityAdapter, createSlice } from '@reduxjs/toolkit'
import type { Shipment } from '@/features/shipments/types'

const shipmentsAdapter = createEntityAdapter<Shipment>()

const shipmentsSlice = createSlice({
  name: 'shipments',
  initialState: shipmentsAdapter.getInitialState(),
  reducers: {},
})

export default shipmentsSlice.reducer
