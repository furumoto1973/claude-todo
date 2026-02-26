import { describe, it, expect, beforeEach } from 'vitest'
import { loadFromStorage, saveToStorage } from '../../utils/storage'

describe('storage', () => {
  beforeEach(() => {
    localStorage.clear()
  })

  describe('saveToStorage / loadFromStorage', () => {
    it('文字列を保存・読み込みできる', () => {
      saveToStorage('test-key', 'hello')
      expect(loadFromStorage('test-key', '')).toBe('hello')
    })

    it('オブジェクトを保存・読み込みできる', () => {
      const data = { name: 'テスト', items: [1, 2, 3] }
      saveToStorage('test-key', data)
      expect(loadFromStorage('test-key', {})).toEqual(data)
    })

    it('キーが存在しない場合はデフォルト値を返す', () => {
      expect(loadFromStorage('nonexistent', 'default')).toBe('default')
    })

    it('無効なJSONの場合はデフォルト値を返す', () => {
      localStorage.setItem('bad-json', '{invalid json}')
      expect(loadFromStorage('bad-json', 'fallback')).toBe('fallback')
    })
  })
})
