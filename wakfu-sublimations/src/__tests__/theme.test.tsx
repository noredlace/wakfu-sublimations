import { describe, it, expect, beforeEach } from 'vitest'
import { renderHook, act } from '@testing-library/react'
import { THEME_STORAGE_KEY, useThemeMode } from '../theme'

describe('useThemeMode', () => {
  beforeEach(() => {
    localStorage.clear()
    document.documentElement.className = ''
  })

  it('defaults to dark mode when nothing is saved', () => {
    const { result } = renderHook(() => useThemeMode())

    expect(result.current[0]).toBe('dark')
    expect(document.documentElement).toHaveClass('cds--g100')
  })

  it('restores the last saved mode', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'light')
    const { result } = renderHook(() => useThemeMode())

    expect(result.current[0]).toBe('light')
    expect(document.documentElement).toHaveClass('cds--white')
    expect(document.documentElement).not.toHaveClass('cds--g100')
  })

  it('toggles the mode, updates the page theme and remembers the choice', () => {
    const { result } = renderHook(() => useThemeMode())

    act(() => result.current[1]())
    expect(result.current[0]).toBe('light')
    expect(document.documentElement).toHaveClass('cds--white')
    expect(document.documentElement).not.toHaveClass('cds--g100')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('light')

    act(() => result.current[1]())
    expect(result.current[0]).toBe('dark')
    expect(document.documentElement).toHaveClass('cds--g100')
    expect(localStorage.getItem(THEME_STORAGE_KEY)).toBe('dark')
  })

  it('ignores an invalid saved value', () => {
    localStorage.setItem(THEME_STORAGE_KEY, 'purple')
    const { result } = renderHook(() => useThemeMode())

    expect(result.current[0]).toBe('dark')
  })
})
