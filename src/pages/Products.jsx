import { useContext, useEffect, useState } from 'react'
import { getProducts } from '../api'
import { CategContext } from '../context/CategContext'


export const Products = () => {
  const { categories } = useContext(CategContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showCategories, setShowCategories] = useState(false)
  
  useEffect(() => {
    const loadProducts = async () => {
      try {
        const productList = await getProducts()
        setProducts(productList)
      } catch (error) {
        console.error('Termékek betöltési hiba:', error)
        setError('Nem sikerült betölteni a termékeket.')
      } finally {
        setLoading(false)
      }
    }

    loadProducts()
  }, [])

  const searchText = searchTerm.trim().toLocaleLowerCase('hu-HU')

  const filteredProducts = products.filter(product => {
    const matchesSearch = (product.title ?? '')
      .toLocaleLowerCase('hu-HU')
      .includes(searchText)

    const matchesCategory =
      selectedCategory === '' || product.categoryId === selectedCategory

    return matchesSearch && matchesCategory
  })

  if (loading) {
    return <p className="p-4">Termékek betöltése...</p>
  }

  if (error) { 
    return <p className="p-4 text-error">{error}</p>
  }

  return (
    <section className='bg-amber-50 min-h-screen p-4'>
      <h1 className="mb-4 text-2xl font-bold text-black">Hirdetések</h1>
      <div className="mb-4 flex items-start justify-center gap-2">
        <input
          type="search"
          placeholder="Keresés terméknév alapján..."
          className="input input-bordered w-full max-w-md"
          value={searchTerm}
          onChange={event => setSearchTerm(event.target.value)}
        />

        <div className="relative">
          <button
            type="button"
            className="btn"
            onClick={() => setShowCategories(!showCategories)}
          >
            Kategóriák
          </button>

          {showCategories && (
            <div className="absolute right-0 z-10 mt-2 max-h-60 w-56 overflow-y-auto rounded-box bg-base-100 p-3 shadow">
              <label className="flex items-center gap-2">
                <input  
                  type="radio"
                  name="category"
                  className="radio"
                  checked={selectedCategory === ''}
                  onChange={() => setSelectedCategory('')}
                />
                <span>Összes kategória</span>
              </label>

              {categories.map(category => (
                <label key={category.id} className="flex items-center gap-2">
                  <input
                    type="radio"
                    name="category"
                    className="radio"
                    checked={selectedCategory === category.id}
                    onChange={() => setSelectedCategory(category.id)}
                  />
                  <span>{category.name}</span>
                </label>
              ))}
            </div>
          )}
        </div>
      </div>
      {filteredProducts.length === 0 ? (
        <p>
          {products.length === 0
            ? 'Még nincs megjeleníthető termék.'
            : 'Nincs a keresési feltételeknek megfelelő termék.'}
        </p>
      ) : (
        <div className="grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {filteredProducts.map(product => (
            <article key={product.id} className="card bg-base-100 shadow">
              {product.images?.[0]?.url && (
                <figure>
                  <img
                    src={product.images[0].url}
                    alt={product.title}
                    className="h-48 w-full object-cover"
                  />
                </figure>
              )}
              <div className="card-body">
                <h2 className="card-title">{product.title}</h2>
                <p>
                  Kategória: {categories.find(category => category.id === product.categoryId)?.name}
                </p>
                <p>{product.description}</p>
                <p className="font-bold">
                  {Number(product.price).toLocaleString('hu-HU')} Ft
                </p>
              </div>
            </article>
          ))}
        </div>
      )}
    </section>
  )
}

