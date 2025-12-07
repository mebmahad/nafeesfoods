const conf = {
    appwriteUrl: String(import.meta.env.VITE_APPWRITE_URL),
    appwriteProjectId: String(import.meta.env.VITE_APPWRITE_PROJECT_ID),
    appwriteDatabaseId: String(import.meta.env.VITE_APPWRITE_DATABASE_ID),
    appwriteItemsCollectionId: String(import.meta.env.VITE_APPWRITE_ITEMS_COLLECTION_ID),
    appwriteSnacksCollectionId: String(import.meta.env.VITE_APPWRITE_SNACKS_COLLECTION_ID),
}

export default conf
