import type { Shipment, ShipmentPriority, ShipmentStatus } from '@/features/shipments/types'

export interface DummyJsonUser {
  id: number
  firstName?: string
  lastName?: string
  phone?: string
  company?: { name?: string }
  address?: {
    address?: string
    city?: string
    state?: string
    postalCode?: string
  }
}

export interface DummyJsonCartProduct {
  title?: string
  quantity?: number
  price?: number
}

export interface DummyJsonCart {
  id: number
  userId?: number
  products?: DummyJsonCartProduct[]
  total?: number
  discountedTotal?: number
}

export interface ShipmentSeedResult {
  shipments: Shipment[]
  skippedCartCount: number
}

const INITIAL_ASSIGNED_STOP_COUNT = 3
const priorities: ShipmentPriority[] = ['Express', 'Standard', 'Fragile']

function finiteNumber(value: number | undefined, fallback = 0) {
  return typeof value === 'number' && Number.isFinite(value) ? value : fallback
}

export function mapCartsToShipments(
  users: DummyJsonUser[],
  carts: DummyJsonCart[],
  driverUid: string,
): ShipmentSeedResult {
  const usersById = new Map(users.map((user) => [user.id, user]))
  let skippedCartCount = 0
  let matchedCartCount = 0

  const shipments = carts.flatMap((cart) => {
    const user = cart.userId === undefined ? undefined : usersById.get(cart.userId)

    if (!user) {
      skippedCartCount += 1
      return []
    }

    const routeOrder = matchedCartCount
    matchedCartCount += 1
    const isInitiallyAssigned = routeOrder < INITIAL_ASSIGNED_STOP_COUNT
    const status: ShipmentStatus = isInitiallyAssigned ? 'Out for Delivery' : 'Unassigned'

    return [{
      id: String(cart.id),
      recipient: {
        firstName: user.firstName ?? '',
        lastName: user.lastName ?? '',
        phone: user.phone ?? '',
        companyName: user.company?.name ?? '',
      },
      address: {
        address: user.address?.address ?? '',
        city: user.address?.city ?? '',
        state: user.address?.state ?? '',
        postalCode: user.address?.postalCode ?? '',
      },
      items: (cart.products ?? []).map((product) => ({
        title: product.title ?? '',
        quantity: finiteNumber(product.quantity),
        price: finiteNumber(product.price),
      })),
      codAmount: finiteNumber(cart.discountedTotal, finiteNumber(cart.total)),
      trackingId: `TRK-${String(1000 + cart.id).padStart(4, '0')}`,
      assignedDriverId: isInitiallyAssigned ? driverUid : null,
      routeOrder: isInitiallyAssigned ? routeOrder : 0,
      status,
      priority: priorities[routeOrder % priorities.length],
      driverNote: '',
    }]
  })

  return { shipments, skippedCartCount }
}
