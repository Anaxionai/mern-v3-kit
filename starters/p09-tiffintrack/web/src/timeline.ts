// The order timeline's rules (task 19), kept apart from the page so Vitest can test them.

/** The four statuses, in order. */
export const STEPS = ['placed', 'picked_up', 'nearby', 'delivered'] as const
export type Step = (typeof STEPS)[number]

/**
 * The text shown for each status: the UI contract's texts.
 * TODO(task 19): picked_up is shown as "picked up"; the others as they are.
 */
export const LABELS: Record<Step, string> = {
  placed: 'TODO',
  picked_up: 'TODO',
  nearby: 'TODO',
  delivered: 'TODO',
}

/**
 * Return next only if it comes later in STEPS than current; otherwise return
 * current. A repeated or late status event changes nothing.
 * TODO(task 19): write it.
 */
export function applyStatus(current: Step, next: Step): Step {
  void current
  void next
  throw new Error('TODO(task 19): write applyStatus')
}
