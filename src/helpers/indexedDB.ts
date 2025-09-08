
const DB_NAME = "App-data";
const DB_VERSION = 1;

// opens the indexdb
export function openDB(storeName: string): Promise<IDBDatabase> {
    return new Promise((resolve, reject) => {
        const request = indexedDB.open(DB_NAME, DB_VERSION);

        request.onerror = () => reject("Failed to open IndexedDB");

        request.onsuccess = () => {
            resolve(request.result);
        };

        request.onupgradeneeded = () => {
            const db = request.result;
            if (!db.objectStoreNames.contains(storeName)) {
                db.createObjectStore(storeName, { keyPath: "id", autoIncrement: true });
            }
        };
    });
};

// add new entries
export async function addData(data: any, storeName: string) {
    const db = await openDB(storeName);
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        const request = store.add(data);

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject("Failed to add data");
    });
};

// fetch all data for a stroe
export async function getAllData(storeName: string) {
    const db = await openDB(storeName);
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readonly");
        const store = tx.objectStore(storeName);
        const request = store.getAll();

        request.onsuccess = () => resolve(request.result);
        request.onerror = () => reject("Failed to fetch data");
    });
};

// delete data from store
export async function deleteData(id: number, storeName: string) {
    const db = await openDB(storeName);
    return new Promise((resolve, reject) => {
        const tx = db.transaction(storeName, "readwrite");
        const store = tx.objectStore(storeName);
        const request = store.delete(id);

        request.onsuccess = () => resolve(true);
        request.onerror = () => reject("Failed to delete data");
    });
};
