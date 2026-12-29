export type ShipmentStatus = 'Unassigned' | 'Out for Delivery' | 'Delivered' | 'Failed'
export type ShipmentPriority = 'Standard' | 'Express' | 'Fragile'

export interface ShipmentRecipient {
  firstName: string
  lastName: string
  phone: string
  companyName: string
}

export interface ShipmentAddress {
  address: string
  city: string
  state: string
  postalCode: string
}

export interface ShipmentItem {
  title: string
  quantity: number
  price: number
}

export interface Shipment {
  id: string
  recipient: ShipmentRecipient
  address: ShipmentAddress
  items: ShipmentItem[]
  codAmount: number
  trackingId: string
  assignedDriverId: string | null
  routeOrder: number
  status: ShipmentStatus
  priority: ShipmentPriority
  driverNote: string
}
