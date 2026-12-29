import { db } from './firebase.js';
import { doc, getDoc, getDocs, increment, collection, query, orderBy } from 'https://www.gstatic.com/firebasejs/12.7.0/firebase-firestore.js';

const profileBody = document.getElementById("profileBody");

export const setupProfile = async (auth, db, uid) => {
    console.log("setupProfile running");
    var html = ``;
    if (uid == null) {
        html = `
            <h2>Login to view profile</h2>
            <a href="../login.html">Login</a>
        `;
    } else {
        const userRef = doc(db, 'users', uid);
        const userSnap = await getDoc(userRef);

        if (userSnap.exists()) {
            const name = userSnap.data().name;
            const email = userSnap.data().email;
            const netid = userSnap.data().netid;
            const committee = userSnap.data().committee;

            html = `
                <h2>User: ${name}</h2>
                <h4>Email: ${email}</h4>
                <h4>Netid: ${netid}</h4>
                <h4>Committee: ${committee}</h4>

                <button id="logout">Logout</button>
            `; 
        } else {
            html = `
                <h2>Couldn't fetch your profile</h2>
            `;
        }
    }

    profileBody.innerHTML = html;

    const logout = document.getElementById("logout");
    console.log("new: " + logout);
    if (logout != null) {
        logout.addEventListener('click', (e) => {
            e.preventDefault();
            auth.signOut().then(() => {
                window.location.href = "../index.html";
            })
        })
    }
}