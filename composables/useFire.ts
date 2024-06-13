import { query, updateDoc, where, getDocs, arrayUnion, addDoc, writeBatch, setDoc, deleteDoc, doc, Timestamp, collection, arrayRemove, QueryDocumentSnapshot } from "firebase/firestore";
import type { DocumentData } from "firebase/firestore";
import { initializeApp } from "firebase/app";
import { getFirestore } from "firebase/firestore";
import { getAuth } from "firebase/auth";

export const useFirebase = () => {
    const firebaseConfig = {
        apiKey: "AIzaSyCblM0XpBBSzVxQPYklxuKiAWYLB8ANAyQ",
        authDomain: "canvas-8a450.firebaseapp.com",
        projectId: "canvas-8a450",
        storageBucket: "canvas-8a450.appspot.com",
        messagingSenderId: "852576444751",
        appId: "1:852576444751:web:09f49329442ce64331653a",
        measurementId: "G-W0S9S1YJ45"
    };

    const firebaseApp = initializeApp(firebaseConfig);
    const firestore = getFirestore(firebaseApp);
    const auth = getAuth(firebaseApp);


    const createTile = async (x: number, y: number, color: string) => {
        const { firestore } = useFirebase();

        const q = query(collection(firestore, 'tileData'), where('row', '==', x), where('col', '==', y));
        const querySnapshot = await getDocs(q);

        if (!querySnapshot.empty) {
            querySnapshot.forEach(async (document) => {
                await updateDoc(doc(firestore, 'tileData', document.id), {
                    row: x, col: y, color: color
                });
            });

            return;
        }

        const docRef = collection(firestore, "tileData");
        addDoc(docRef, { row: x, col: y, color: color })
    }

    async function deleteCollection() {
        const colRef = collection(firestore, "tileData");
        const querySnapshot = await getDocs(colRef);
    
        const batchSize = 500;
        let batch = writeBatch(firestore);
    
        querySnapshot.docs.forEach((doc: QueryDocumentSnapshot<DocumentData>, index: number) => {
            batch.delete(doc.ref);
    
            if ((index + 1) % batchSize === 0) {
                batch.commit();
                batch = writeBatch(firestore);
            }
        });
    
        if (querySnapshot.docs.length % batchSize !== 0) {
            await batch.commit();
        }
    }


    return {
        firebaseApp,
        firestore,
        createTile,
        deleteCollection
    }
}