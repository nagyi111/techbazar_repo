import axios from 'axios'
import imageCompression from 'browser-image-compression'

const API_URL = "http://127.0.0.1:5000/api/"

const convertToBase64 = (file) => {
    return new Promise((resolve, reject) => {
        const reader = new FileReader()

        reader.onload = () => resolve(reader.result)

        reader.onerror = (error) => reject(error)

        reader.readAsDataURL(file)
    })
}

export const uploadImage = async (file) => {
    try {
        const compressed = await imageCompression(file, {
            maxSizeMB: 1,
            maxWidthOrHeight: 800,
            useWebWorker: true
        })

        const base64 = await convertToBase64(compressed)

        const resp = await axios.post(
            API_URL + "uploadImage",
            { image: base64 }
        )

        return resp.data

    } catch (error) {
        console.log("Upload failed:", error)
        return null
    }
}