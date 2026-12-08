import { addDoc, collection } from "firebase/firestore"
import { categories } from "./categories"
import { db } from "../firebase"

export const uploadCateg = async () => {
    try{
        for (const category of categories) {
            await addDoc(collection(db, "categories"), category)
        }
        console.log("kategóriák feltöltve!")
    } catch (error){
        console.log(error)
    }
}