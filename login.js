import { auth } from "../firebase.js";

import {
 signInWithEmailAndPassword
} from "firebase/auth";

window.login = function () {

    const email = document.getElementById("email").value;
    const password = document.getElementById("password").value;

    signInWithEmailAndPassword(auth, email, password)
        .then(() => {
            alert("Login Successful");
            window.location.href = "profile.html";
        })
        .catch((error) => {
            alert(error.message);
        });
};