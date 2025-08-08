

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc  } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
const firebaseConfig = {
    apiKey: "AIzaSyDgn1X6LhWXn3Kg9_y8vRhQZcRosrgnCLQ",
    authDomain: "todo-application-7b8f6.firebaseapp.com",
    projectId: "todo-application-7b8f6",
    storageBucket: "todo-application-7b8f6.firebasestorage.app",
    messagingSenderId: "778942385948",
    appId: "1:778942385948:web:1473eabf5045518e54b4d9"
};

const app = initializeApp(firebaseConfig);
const db = getFirestore(app);



let btn = document.getElementById("add")
let show = document.getElementById("showtask")

btn.addEventListener('click', async() => {

    let taskinput = document.getElementById("todo").value

    try {
        const docRef = await addDoc(collection(db, "Tasks"), {
            taskinput,
        });
        taskinput = ''
        console.log("Document written with ID: ", docRef.id);
        
    } catch (e) {
        console.error("Error adding document: ", e);
        taskinput = ""
    
    }
    
})



