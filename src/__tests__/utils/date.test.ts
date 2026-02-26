import { describe, it, expect, vi, afterEach } from 'vitest'
import { formatDate, formatDateTime, isOverdue, getTodayString } from '../../utils/date'

describe('formatDate', () => {
  it('ISO文字列を日本語の日付形式にフォーマットする', () => {
    const result = formatDate('2025-03-15T10:30:00.000Z')
    expect(result).toMatch(/2025/)
    expect(result).toMatch(/3/)
    expect(result).toMatch(/15/)
  })
})

describe('formatDateTime', () => {
  it('ISO文字列を日本語の日時形式にフォーマットする', () => {
    const result = formatDateTime('2025-03-15T10:30:00.000Z')
    expect(result).toMatch(/2025/)
    expect(result).toMatch(/3/)
    expect(result).toMatch(/15/)
  })
})

describe('isOverdue', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('nullの場合はfalseを返す', () => {
    expect(isOverdue(null)).toBe(false)
  })

  it('過去の日付は期限切れ(true)を返す', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00'))
    expect(isOverdue('2025-06-10')).toBe(true)
  })

  it('今日の日付は期限切れではない(false)を返す', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00'))
    expect(isOverdue('2025-06-15')).toBe(false)
  })

  it('未来の日付は期限切れではない(false)を返す', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-06-15T12:00:00'))
    expect(isOverdue('2025-06-20')).toBe(false)
  })
})

describe('getTodayString', () => {
  afterEach(() => {
    vi.useRealTimers()
  })

  it('YYYY-MM-DD形式の文字列を返す', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-03-05T12:00:00'))
    expect(getTodayString()).toBe('2025-03-05')
  })

  it('月・日が1桁の場合はゼロパディングされる', () => {
    vi.useFakeTimers()
    vi.setSystemTime(new Date('2025-01-09T12:00:00'))
    expect(getTodayString()).toBe('2025-01-09')
  })
})
