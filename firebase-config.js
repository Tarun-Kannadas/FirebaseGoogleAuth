import { initializeApp } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-app.js";
import { getAuth } from "https://www.gstatic.com/firebasejs/12.12.0/firebase-auth.js"

const firebaseConfig = {

};

const app = initializeApp(firebaseConfig);
export const auth = getAuth(app)