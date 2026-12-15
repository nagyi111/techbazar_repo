import {
    collection,
    getDocs,
    serverTimestamp,
    addDoc,
    doc,
    getDoc,
    setDoc
} from "firebase/firestore"

import { db } from "./firebase"

export const getCategories = async () => {
    try {
        const result = await getDocs(collection(db, "categories"))
        if (!result.empty) {
            const categList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return categList
        }
    } catch (error) {

        console.log(error.code)
        console.log(error.message)

    }
}

export const saveUser = async (user) => {
    const userRef = doc(db, "users", user.uid)
    const userDoc = await getDoc(userRef)

    if (!userDoc.exists()) {
        await setDoc(userRef, {
            name: user.displayName,
            email: user.email,
            photoURL: user.photoURL,
            role: "user",
            createAt: serverTimestamp()
        })
    }

    return true
}

export const getConditions = async () => {
    try {
        const result = await getDocs(collection(db, "conditions"))
        if (!result.empty) {
            const conditionList = result.docs.map(doc => ({ id: doc.id, ...doc.data() }))
            return conditionList
        }
    } catch (error) {

        console.log(error.code)
        console.log(error.message)

    }
}

export const addProduct = async (product) => {
    const docRef = await addDoc(
        collection(db, "products"),
        {
            ...product,
            createdAt: serverTimestamp()
        }
    )

    return docRef
}

export const getProducts = async () => {
    const result = await getDocs(collection(db, "products"))
    return result.docs.map(productDoc => ({
        id: productDoc.id,
        ...productDoc.data()
    }))
}

