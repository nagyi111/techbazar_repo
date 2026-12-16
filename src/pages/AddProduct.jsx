import React, { useContext, useState } from 'react'
import { CategContext } from '../context/CategContext'
import { useForm } from 'react-hook-form'
import { UserContext } from '../context/UserContext'
import { useNavigate } from 'react-router'
import { addProduct } from '../api'
import { uploadImage } from '../cloudinaryUtils'
import Swal from 'sweetalert2'


export const AddProduct = () => {

  const [images, setImages] = useState([])
  const [uploading, setUploading] = useState(false)

const navigate = useNavigate()
const { user } = useContext(UserContext)
const { categories, conditions } = useContext(CategContext)


  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm()

  console.log(categories, conditions)

  const addNewProduct = async (data) => {

    if (!user || uploading) return

    if (images.length === 0) {
        Swal.fire({
            icon: "warning",
            title: "Tölts fel legalább egy képet!"
        })
        return
    }

    const newProduct = {
        ...data,
        uid: user.uid,
        images: images
    }

    try {
        await addProduct(newProduct)

        Swal.fire({
            icon: "success",
            title: "Sikeres hirdetésfeladás!"
        })

        reset()
        setImages([])
        navigate('/products')

    } catch (error) {
        console.log(error)

        Swal.fire({
            icon: "error",
            title: "Sikertelen hirdetésfeladás!"
        })
    }
}

  const handleImageUpload = async (e) => {

    const file = e.target.files[0]

    if (!file) return

    setUploading(true)

    try {
      const result = await uploadImage(file)

      if (!result) {
        throw new Error("Sikertelen képfeltöltés!")
      }

      setImages(prev => [
        ...prev,
        {
          url: result.url,
          public_id: result.public_id
        }
      ])

    } catch (error) {
      Swal.fire({
        icon: "error",
        title: "Sikertelen képfeltöltés!"
      })

    } finally {
      setUploading(false)
      e.target.value = ""
    }
  }

  return (
    <div className='mx-5'>
      <h1>Hirdetés Feladása</h1>
      <form onSubmit={handleSubmit(addNewProduct)}>

        <fieldset className="fieldset">
          <label className="label font-bold text-black">Termék neve *</label>
          <input type="text" {...register('title', { required: "A termék nevének megadása kötelező" })} id="name" className="input" />
          {errors.title && <p className='text-sm text-error'>{errors.title.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label font-bold text-black">Kategória *</label>
          <select className='select' {...register('categoryId', { required: "Válassz kategóriát!" })}>
            <option value="" >Válassz kategóriát...</option>
            {categories?.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
          </select>
          {errors.categoryId && <p className='text-sm text-error'>{errors.categoryId.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label text-black font-bold">Állapot *</label>
          <select className='select' {...register('conditionId', { required: "Válaszd ki a termék állapotát!" })}>
            <option value="">Válassz állapotot...</option>
            {conditions?.map(obj => <option key={obj.id} value={obj.id}>{obj.name}</option>)}
          </select>
          {errors.conditionId && <p className='text-sm text-error'>{errors.conditionId.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label font-bold text-black">Termék ára *</label>
          <input type="number" {...register('price', { required: "A termék árának megadása kötelező", min: { value: 1, message: "Az ár legalább 1 Ft legyen" } })} className="input" />
          {errors.price && <p className='text-sm text-error'>{errors.price.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label font-bold text-black">Termék leírás *</label>
          <textarea {...register('description', { required: "A termék árának megadása kötelező", minLength: { value: 10, message: "Legalább 10 karaktert adjál meg" } })} className="textarea" />
          {errors.description && <p className='text-sm text-error'>{errors.description.message}</p>}
        </fieldset>

        <fieldset className="fieldset">
          <label className="label font-bold text-black">Termékképek *</label>

          <input
            type="file"
            accept="image/*"
            className="file-input"
            onChange={handleImageUpload}
            disabled={uploading}
          />

          {uploading && <p>Kép feltöltése...</p>}

          <div className="flex flex-wrap gap-2">
            {images.map(image => (
              <img
                key={image.public_id}
                src={image.url}
                alt="Termékkép"
                className="w-24 h-24 object-cover rounded-md"
              />
            ))}
          </div>
        </fieldset>

        <div>
          <button type="submit" className='btn btn-primary'>Hirdetés közzététele</button>
          <button type="button" className='btn btn-error' onClick={() => reset()}>Törlés</button>
        </div>
      </form>
    </div>
  )
}