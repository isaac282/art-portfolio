import { getByCategory, getById } from './artwork'

describe('getByCategory', () => {
  it('returns only items with category painting', () => {
    const results = getByCategory('painting')
    expect(results.length).toBeGreaterThan(0)
    expect(results.every(item => item.category === 'painting')).toBe(true)
  })

  it('returns only items with category clothing', () => {
    const results = getByCategory('clothing')
    expect(results.length).toBeGreaterThan(0)
    expect(results.every(item => item.category === 'clothing')).toBe(true)
  })
})

describe('getById', () => {
  it('returns the correct item', () => {
    const item = getById('painting-001')
    expect(item).toBeDefined()
    expect(item?.id).toBe('painting-001')
  })

  it('returns undefined for a missing id', () => {
    expect(getById('does-not-exist')).toBeUndefined()
  })
})
