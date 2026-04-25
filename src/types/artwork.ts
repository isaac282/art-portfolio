export interface ArtworkItem {
  id: string
  title: string
  category: 'painting' | 'clothing'
  image: string
  description: string
  available: boolean
}
