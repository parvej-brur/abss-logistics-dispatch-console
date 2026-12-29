import { useEffect } from 'react'
import { useAppDispatch } from '@/app/store/hooks'
import { env } from '@/config/env'
import { useAuth } from '@/features/auth/AuthProvider'
import { loadInitialShipments } from '@/features/shipments/shipmentsSlice'

export function ShipmentBootstrap() {
  const authState = useAuth()
  const dispatch = useAppDispatch()

  useEffect(() => {
    if (authState.status === 'authenticated') {
      dispatch(loadInitialShipments(env.driverUid))
    }
  }, [authState.status, dispatch])

  return null
}
