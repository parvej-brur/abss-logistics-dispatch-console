import { configureStore } from '@reduxjs/toolkit'
import { afterEach, describe, expect, it, vi } from 'vitest'
import shipmentsReducer, {
  loadInitialShipments,
  selectShipmentsForDriver,
  shipmentAssigned,
  shipmentDeliveryFailed,
  shipmentDelivered,
  shipmentPriorityUpdated,
  driverRouteReordered,
} from '@/features/shipments/shipmentsSlice'

function response(body: unknown, status = 200): Response {
  return {
    ok: status >= 200 && status < 300,
    status,
    statusText: status === 200 ? 'OK' : 'Service Unavailable',
    json: async () => body,
  } as Response
}

function createTestStore() {
  return configureStore({ reducer: { shipments: shipmentsReducer } })
}

afterEach(() => {
  vi.unstubAllGlobals()
})

describe('shipments data flow', () => {
  it('loads both DummyJSON resources and stores mapped shipments', async () => {
    const fetchMock = vi.fn()
      .mockResolvedValueOnce(response({ users: [{ id: 4, firstName: 'Ada' }] }))
      .mockResolvedValueOnce(response({
        carts: [{ id: 5, userId: 4, products: [], discountedTotal: 25 }],
      }))
    vi.stubGlobal('fetch', fetchMock)

    const store = createTestStore()
    await store.dispatch(loadInitialShipments('driver-uid'))

    expect(fetchMock).toHaveBeenCalledTimes(2)
    expect(fetchMock).toHaveBeenNthCalledWith(1, 'https://dummyjson.com/users?limit=25', undefined)
    expect(fetchMock).toHaveBeenNthCalledWith(2, 'https://dummyjson.com/carts?limit=20', undefined)
    expect(store.getState().shipments.status).toBe('succeeded')
    expect(selectShipmentsForDriver(store.getState(), 'driver-uid')).toMatchObject([
      { id: '5', trackingId: 'TRK-1005', codAmount: 25, status: 'Out for Delivery' },
    ])

    await store.dispatch(loadInitialShipments('driver-uid'))
    expect(fetchMock).toHaveBeenCalledTimes(2)
  })

  it('stores API errors for the page to display', async () => {
    vi.stubGlobal('fetch', vi.fn().mockResolvedValue(response({}, 503)))
    const store = createTestStore()

    await store.dispatch(loadInitialShipments('driver-uid'))

    expect(store.getState().shipments.status).toBe('failed')
    expect(store.getState().shipments.error).toContain('503 Service Unavailable')
  })

  it('keeps assignment and delivery transitions in Redux', async () => {
    vi.stubGlobal('fetch', vi.fn()
      .mockResolvedValueOnce(response({ users: [
        { id: 4, firstName: 'Ada' },
        { id: 5, firstName: 'Grace' },
        { id: 6, firstName: 'Lin' },
        { id: 7, firstName: 'Margaret' },
      ] }))
      .mockResolvedValueOnce(response({ carts: [
        { id: 5, userId: 4, discountedTotal: 25 },
        { id: 6, userId: 5, discountedTotal: 30 },
        { id: 7, userId: 6, discountedTotal: 35 },
        { id: 8, userId: 7, discountedTotal: 40 },
      ] })))
    const store = createTestStore()
    await store.dispatch(loadInitialShipments('driver-uid'))

    store.dispatch(shipmentDelivered('5'))
    store.dispatch(shipmentDeliveryFailed({ id: '6', reason: '  Customer unavailable  ' }))
    store.dispatch(shipmentAssigned({ id: '8', driverId: 'driver-uid' }))
    store.dispatch(shipmentPriorityUpdated({ id: '8', priority: 'Fragile' }))
    store.dispatch(driverRouteReordered({
      driverId: 'driver-uid',
      shipmentIds: ['missing-id', '8', '8', '6', '5', '7'],
    }))

    const driverShipments = selectShipmentsForDriver(store.getState(), 'driver-uid')
    expect(driverShipments).toEqual([
      expect.objectContaining({ id: '8', status: 'Out for Delivery', priority: 'Fragile', routeOrder: 0 }),
      expect.objectContaining({ id: '6', status: 'Failed', driverNote: 'Customer unavailable', routeOrder: 1 }),
      expect.objectContaining({ id: '5', status: 'Delivered', routeOrder: 2 }),
      expect.objectContaining({ id: '7', status: 'Out for Delivery', routeOrder: 3 }),
    ])
  })
})
