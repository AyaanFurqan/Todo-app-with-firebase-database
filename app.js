

import { initializeApp } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-app.js";
import { getFirestore, collection, addDoc, getDocs, doc, deleteDoc, updateDoc } from "https://www.gstatic.com/firebasejs/12.1.0/firebase-firestore.js";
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

btn.addEventListener('click', async () => {

    let taskinput = document.getElementById("todo")

    try {
        show.innerHTML = ""
        const docRef = await addDoc(collection(db, "Tasks"), {
            taskinput: taskinput.value
        });
        taskinput.value = ""
        console.log("Document written with ID: ", docRef.id);
        read()
        if (taskinput.value == "") {

        }

    } catch (e) {
        console.error("Error adding document: ", e);
        taskinput = ""

    }

})

let read = async () => {
    show.innerHTML = ""
    const querySnapshot = await getDocs(collection(db, "Tasks"));
    querySnapshot.forEach((doc) => {
        console.log(doc.data().taskinput);
        show.innerHTML += `<br> <li class = "text-center"> ${doc.data().taskinput} <button onclick = del("${doc.id}") class = "btn btn-info" id = "del">Delete</button> <button onclick = edit1("${doc.id}") class = "btn btn-danger" id = "edit">Edit</button></li> `
    });

}

read()

async function del(a) {
    show.innerHTML = ""
    await deleteDoc(doc(db, "Tasks", a));
    read()
}
window.del = del

let edit1 = async (b) => {
    show.innerHTML = ""
    let p = prompt("Enter your task")
    const cityRef = doc(db, 'Tasks', b);
    await updateDoc(cityRef, {
        taskinput: p
    });
read()

}

window.edit1 = edit1