// One order's page, live (task 19). You will need: useEffect and useState from
// 'react', WS_URL from './config.ts', connectLive from '../../ws/src/client.ts',
// and STEPS, LABELS and applyStatus from './timeline.ts'.
import type { ReactNode } from 'react'

/**
 * Read the id from ?order=<id> with URLSearchParams. In an effect, connectLive to
 * `${WS_URL}/ws/orders/<id>` and stop it in the clean-up.
 * On { type: 'snapshot', order }: take the status and each step's time from
 * order.timeline. On { type: 'status', status, at }: use applyStatus, and keep the time.
 * Render an <ol> with one <li> per step, using LABELS: done steps with their time,
 * the current one in bold, later ones grey.
 *
 * TODO(task 19): write it.
 */
export function OrderTracker(): ReactNode {
  throw new Error('TODO(task 19): show the order timeline')
}
