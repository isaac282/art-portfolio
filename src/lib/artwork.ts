import artworkData from '@/data/artwork.json'
import type { ArtworkItem } from '@/types/artwork'

export const allArtwork: ArtworkItem[] = artworkData as ArtworkItem[]

export function getByCategory(category: 'painting' | 'clothing'): ArtworkItem[] {
  return allArtwork.filter(item => item.category === category)
}

export function getById(id: string): ArtworkItem | undefined {
  return allArtwork.find(item => item.id === id)
}
