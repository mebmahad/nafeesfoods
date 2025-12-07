import conf from '../conf/conf.js';
import { Client, ID, Databases, Query } from "appwrite";

export class Service {
    client = new Client();
    databases;
    bucket;

    constructor() {
        this.client
            .setEndpoint(conf.appwriteUrl)
            .setProject(conf.appwriteProjectId);
        this.databases = new Databases(this.client);
    }

    // ITEMS METHODS

    async createItem({ name, rate }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteItemsCollectionId,
                ID.unique(),
                {
                    name,
                    rate,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createItem :: error", error);
            return false
        }
    }

    async updateItem(slug, { name, rate }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteItemsCollectionId,
                slug,
                {
                    name,
                    rate,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updateItem :: error", error);
            return false
        }
    }

    async deleteItem(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteItemsCollectionId,
                slug,
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteItem :: error", error);
            return false
        }
    }

    async getItem(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteItemsCollectionId,
                slug,
            )
        } catch (error) {
            console.log("Appwrite service :: getItem :: error", error);
            return false
        }
    }

    async getItems(queries = []) { // Removed default status query
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteItemsCollectionId,
                queries,
            )
        } catch (error) {
            console.log("Appwrite service :: getItems :: error", error);
            return false
        }
    }

    // SNACKS METHODS

    async createSnack({ name, items }) {
        try {
            return await this.databases.createDocument(
                conf.appwriteDatabaseId,
                conf.appwriteSnacksCollectionId,
                ID.unique(),
                {
                    name,
                    items, // Expecting a JSON string of items: [{itemId, name, rate, quty}]
                }
            )
        } catch (error) {
            console.log("Appwrite service :: createSnack :: error", error);
            return false
        }
    }

    async updateSnack(slug, { name, items }) {
        try {
            return await this.databases.updateDocument(
                conf.appwriteDatabaseId,
                conf.appwriteSnacksCollectionId,
                slug,
                {
                    name,
                    items,
                }
            )
        } catch (error) {
            console.log("Appwrite service :: updateSnack :: error", error);
            return false
        }
    }

    async deleteSnack(slug) {
        try {
            await this.databases.deleteDocument(
                conf.appwriteDatabaseId,
                conf.appwriteSnacksCollectionId,
                slug,
            )
            return true
        } catch (error) {
            console.log("Appwrite service :: deleteSnack :: error", error);
            return false
        }
    }

    async getSnack(slug) {
        try {
            return await this.databases.getDocument(
                conf.appwriteDatabaseId,
                conf.appwriteSnacksCollectionId,
                slug,
            )
        } catch (error) {
            console.log("Appwrite service :: getSnack :: error", error);
            return false
        }
    }

    async getSnacks(queries = []) {
        try {
            return await this.databases.listDocuments(
                conf.appwriteDatabaseId,
                conf.appwriteSnacksCollectionId,
                queries,
            )
        } catch (error) {
            console.log("Appwrite service :: getSnacks :: error", error);
            return false
        }
    }
}

const service = new Service()
export default service
