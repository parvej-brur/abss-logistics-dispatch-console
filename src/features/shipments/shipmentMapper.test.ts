import { describe, expect, it } from 'vitest'
import { mapCartsToShipments } from '@/features/shipments/shipmentMapper'

describe('mapCartsToShipments', () => {
  it('joins recipients by cart userId and maps shipment data', () => {
    const result = mapCartsToShipments([
      { id: 2, firstName: 'Second', address: { city: 'Portland' } },
      { id: 1, firstName: 'First', lastName: 'Recipient', phone: '555-0101', company: { name: 'Parcel Co' }, address: {
        address: '12 Main Street', city: 'Austin', state: 'Texas', postalCode: '78701',
      } },
    ], [{
      id: 8,
      userId: 1,
      products: [{ title: 'Packing tape', quantity: 2, price: 4.5 }],
      total: 9,
      discountedTotal: 8.1,
    }], 'driver-uid')

    expect(result.skippedCartCount).toBe(0)
    expect(result.shipments).toHaveLength(1)
    expect(result.shipments[0]).toMatchObject({
      id: '8',
      recipient: {
        firstName: 'First',
        lastName: 'Recipient',
        phone: '555-0101',
        companyName: 'Parcel Co',
      },
      address: {
        address: '12 Main Street',
        city: 'Austin',
        state: 'Texas',
        postalCode: '78701',
      },
      items: [{ title: 'Packing tape', quantity: 2, price: 4.5 }],
      codAmount: 8.1,
      trackingId: 'TRK-1008',
      assignedDriverId: 'driver-uid',
      routeOrder: 0,
      status: 'Out for Delivery',
      priority: 'Express',
      driverNote: '',
    })
  })

  it('skips carts without a matching user and reports the count', () => {
    const result = mapCartsToShipments([], [{ id: 1, userId: 42 }], 'driver-uid')

    expect(result.shipments).toEqual([])
    expect(result.skippedCartCount).toBe(1)
  })

  it('uses safe defaults for absent optional fields', () => {
    const result = mapCartsToShipments([{ id: 1 }], [{ id: 1, userId: 1, total: 12 }], 'driver-uid')

    expect(result.shipments[0]).toMatchObject({
      recipient: { firstName: '', lastName: '', phone: '', companyName: '' },
      address: { address: '', city: '', state: '', postalCode: '' },
      items: [],
      codAmount: 12,
    })
  })
})
