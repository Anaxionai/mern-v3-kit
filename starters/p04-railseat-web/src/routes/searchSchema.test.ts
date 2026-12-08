import { describe, it } from 'vitest'

// Unit tests for searchSchema. Run them with: npm test
// TODO(task 11): import searchSchema from './searchSchema', write each case,
// and change `it.skip` to `it` as you go.
describe('searchSchema', () => {
  it.skip('accepts a valid search', () => {
    throw new Error('TODO(task 11): parse NDLS to BCT on a future date and expect success')
  })

  it.skip('trims and uppercases station codes', () => {
    throw new Error('TODO(task 11): parse " ndls " and expect "NDLS"')
  })

  it.skip('refuses the same station twice', () => {
    throw new Error('TODO(task 11): expect a failure with a message on the "to" field')
  })

  it.skip('refuses yesterday', () => {
    throw new Error('TODO(task 11): expect a failure for the date before today')
  })

  it.skip('refuses a date that does not exist', () => {
    throw new Error('TODO(task 11): expect a failure for 2026-02-30')
  })

  it.skip('refuses an empty To', () => {
    throw new Error('TODO(task 11): expect a failure with a message on the "to" field')
  })
})
