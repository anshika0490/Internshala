import { auth } from "./firebase.js";

import {
 createUserWithEmailAndPassword
} from "https://www.gstatic.com/firebasejs/10.12.2/firebase-auth.js";

window.register = function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    createUserWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Registration Successful");
        })
        .catch((error) => {
            alert(error.message);
        });
};