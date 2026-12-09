
import React from 'react'
import { useContext, useEffect } from 'react'
import { CategContext } from '../context/CategContext'
import { useForm } from 'react-hook-form'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router'
import { addProduct } from '../api'

export const AddProduct = () => {

  const navigate = useNavigate()
  const { user, isLoggedIn } = useContext(UserContext)

  useEffect(() => {
    if (!isLoggedIn) navigate('/')
  }, [isLoggedIn, navigate])

  const { categories, conditions } = useContext(CategContext)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  console.log(categories, conditions)

  const addNewProduct = async (data) => {
    console.log(data)
    const newProduct = { ...data, uidghg, images: [] }
    try {
      await addProduct(newProduct)
      console.log("sikeres hozzáadás")
    } catch (error) {
      console.log(error)
      Swal.fire({
        icon: "error",
        title: "Oops...",
        text: "Something went wrong!",
        footer: "<a href=\"#\">Why do I have this issue?</a>"
      });
    }
  }

  return (
    <div>
      <h1>Hirdetés Feladása</h1>
      <form onSubmit={handleSubmit(addNewProduct)}>

        <fieldset className="fieldset">
          <label className="label">Termék neve *</label>
          <input type="text" {...register('title', { required: "A termék nevének megadása kötelező" })} id="name" className="input" />
          {errors.title && <p className='text-sm text-error'>{errors.title.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label">Kategória *</label>
          <select className='select' {...register('categoryId', { required: "Válassz kategóriát!" })}>
            <option value="">Válassz kategóriát...</option>
            {categories?.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
          </select>
          {errors.categoryId && <p className='text-sm text-error'>{errors.categoryId.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label">Állapot *</label>
          <select className='select' {...register('conditionId', { required: "Válaszd ki a termék állapotát!" })}>
            <option value="">Válassz állapotot...</option>
            {conditions?.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
          </select>
          {errors.conditionId && <p className='text-sm text-error'>{errors.conditionId.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label">Termék ára *</label>
          <input type="number" {...register('price', { required: "A termék árának megadása kötelező", min: { value: 1, message: "Az ár legalább 1 Ft legyen" } })} className="input" />
          {errors.price && <p className='text-sm text-error'>{errors.price.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label">Termék leírás *</label>
          <textarea {...register('description', { required: "A termék árának megadása kötelező", minLength: { value: 10, message: "Legalább 10 karaktert adjál meg" } })} className="textarea" />
          {errors.description && <p className='text-sm text-error'>{errors.description.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label">Termékképek *</label>
          <div>képfeltöltés később Cloudinaryval...</div>
        </fieldset>

        <div>
          <button type="submit" className='btn btn-primary'>Hirdetés közzététele</button>
          <button type="button" className='btn btn-error' onClick={() => reset()}>Törlés</button>
        </div>
      </form>
    </div>
  )
}
