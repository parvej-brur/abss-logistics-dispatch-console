import { fetchDummyJson } from '@/lib/dummyJson'
import {
  mapCartsToShipments,
  type DummyJsonCart,
  type DummyJsonUser,
  type ShipmentSeedResult,
} from '@/features/shipments/shipmentMapper'

interface UsersResponse {
  users: DummyJsonUser[]
}

interface CartsResponse {
  carts: DummyJsonCart[]
}

export async function fetchInitialShipments(driverUid: string): Promise<ShipmentSeedResult> {
  const [usersResponse, cartsResponse] = await Promise.all([
    fetchDummyJson<UsersResponse>('/users?limit=25'),
    fetchDummyJson<CartsResponse>('/carts?limit=20'),
  ])

  if (!Array.isArray(usersResponse.users) || !Array.isArray(cartsResponse.carts)) {
    throw new Error('DummyJSON returned an unexpected users or carts response.')
  }

  return mapCartsToShipments(usersResponse.users, cartsResponse.carts, driverUid)
}
