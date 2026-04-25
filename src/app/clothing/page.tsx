import ArtworkGrid from '@/components/ArtworkGrid'
import { getByCategory } from '@/lib/artwork'

export const metadata = { title: 'Clothing — Artist Portfolio' }

export default function ClothingPage() {
  const clothing = getByCategory('clothing')
  return (
    <>
      <div className="pt-14 pb-4 text-center px-6">
        <h1 className="font-serif text-4xl md:text-5xl">Clothing</h1>
      </div>
      <ArtworkGrid items={clothing} />
    </>
  )
}
