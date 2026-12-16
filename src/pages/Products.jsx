import { useContext, useEffect, useState } from 'react'
import { getProducts } from '../api'
import { CategContext } from '../context/CategContext'
import { SearchBar } from '../components/SearchBar'


export const Products = () => {
  const { categories } = useContext(CategContext)
  const [products, setProducts] = useState([])
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const [searchTerm, setSearchTerm] = useState('')
  const [selectedCategory, setSelectedCategory] = useState('')
  const [showCategories, setShowCategories] = useState(false)
  const [selectedProduct, setSelectedProduct] = useState(null)

  console.log(selectedProduct)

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
        <SearchBar
          searchTerm={searchTerm}
          setSearchTerm={setSearchTerm}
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
                <p>
                  {
                    product.description.length > 100
                      ? product.description.slice(0, 100) + "..."
                      : product.description
                  }
                </p>
                <p className="font-bold">
                  {Number(product.price).toLocaleString('hu-HU')} Ft
                </p>

                <button className='btn btn-primary'
                  onClick={() => setSelectedProduct(product)}>
                  Érdekel
                </button>

              </div>
            </article>
          ))}
        </div>

      )}
      {selectedProduct && (
        <div className="modal modal-open">
          <div className="modal-box">
            <h2 className="text-xl font-bold pb-3 flex justify-center">
              {selectedProduct.title}
            </h2>
            {selectedProduct.images?.[0]?.url && (
              <figure>
                <img src={selectedProduct.images[0].url}
                  alt={selectedProduct.title}
                  className='h-64 w-full object-contain'>
                </img>
              </figure>
            )}
            <p className='pt-3'>{selectedProduct.description}</p>

            <p className="font-bold pb-3 flex justify-center">
              {Number(selectedProduct.price).toLocaleString('hu-HU')} Ft
            </p>

            <div className='flex justify-center'>
              <button
                className="btn flex justify-center"
                onClick={() => setSelectedProduct(null)}
              >
                Bezárás
              </button>
            </div>
          </div>
        </div>
      )}

    </section>
  )
}

