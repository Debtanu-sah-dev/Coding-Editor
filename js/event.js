let navigation;
let navigator_icon;

function userChange(user){
    if (user) {
        document.querySelector("#login_button").onclick = (event) => {
            firebase.auth().signOut().then(() => {
            }).catch((error) => {
            });
        }
        document.querySelector("#myprofile").onclick = () => {
            window.open(`profiles.html?u=${auth.currentUser === null ? "" : auth.currentUser.uid}`)
        }
        document.querySelector("#login_button").innerHTML = `<span class="material-icons" onclick="login(event)">
        logout
        </span> Logout`;
        document.querySelector("#account_img").style.display = "initial"
        document.querySelector("#account_img").src = auth.currentUser.photoURL
    } else {
        document.querySelector("#login_button").onclick = (event) => {
            login(event)
        }
        document.querySelector("#login_button").innerHTML = `<span class="material-icons" onclick="login(event)">
        login
        </span> Login`
        document.querySelector("#account_img").src = "image/account%20placeholder.svg"
        document.querySelector("#account_img").style.display = "none"
        localStorage.setItem("projects","[]")
    }
}
function login(event) {
    let provider = new firebase.auth.GoogleAuthProvider();
    auth.signInWithPopup(provider).then((result) => {
        db.doc(`user_data/${auth.currentUser.uid}`).get().then(function (doc) {
                localStorage.setItem("projects", doc.data().data)
        })
        .catch(function (error) {
            db.doc(`user_data/${auth.currentUser.uid}`).set({
                data:"[]",
                user_data:[auth.currentUser.displayName, auth.currentUser.photoURL, auth.currentUser.email]
            }).then(function (doc) {
        
            })
            .catch(function (error) {
        
            })
        })
    }).catch((error) => {
        
    });
}

function adjustFooter(){
    if(document.querySelector("footer").offsetTop + document.querySelector("footer").offsetHeight - window.innerHeight < 0){
        document.querySelector("footer").style.position = "fixed"
        document.querySelector("footer").style.bottom = "0"
    }
    else{
        document.querySelector("footer").style.position = "static"
    }
}
db.collection("codes").onSnapshot((doc) => {
    comp()
    firebase.auth().onAuthStateChanged(userChange);
    navigation = document.querySelector("#navigation");
    navigator_icon = document.querySelector("#navigator > span");
    window.onresize = () => {
        if(window.innerWidth > 1025){
            navigation.style.display = "flex"
            navigator_icon.innerText = "close"
            switch_nav_var = false;
            profile_switch = false;
            document.querySelector("#login_button").style.marginLeft = ".25vh"
            document.querySelector("#profile_options").style.display = "none"
        }
        if(window.innerWidth <= 1025){
            navigation.style.display = "none"
            navigator_icon.innerText = "menu"
            switch_nav_var = true;
            document.querySelector("#login_button").style.marginLeft = "2vh"
            document.querySelector("#profile_options").style.display = "flex"
        }
    }
    adjustFooter()
    window.onscroll = () => {
        adjustFooter()
        if (scrollY >= 500) {
            document.querySelector("#go_up").style.display = "flex"
        } else {
            document.querySelector("#go_up").style.display = "none"
        }
    }
    if(window.innerWidth > 1025){
        document.querySelector("#profile_options").style.display = "none"
    }
    else if(window.innerWidth <= 1025){
        document.querySelector("#profile_options").style.display = "flex"
    }
});

let switch_nav_var = true;
let profile_switch = false



function switch_navigation_state(event){
    if(switch_nav_var == true){
        navigation.style.display = "flex"
        navigator_icon.innerText = "close"
        switch_nav_var = false;
        document.querySelector("#login_button").style.marginLeft = "2vh"
    }
    else if(switch_nav_var == false){
        navigation.style.display = "none"
        navigator_icon.innerText = "menu"
        switch_nav_var = true;
        document.querySelector("#login_button").style.marginLeft = ".25vh"
    }
}


function toogle_profile_option(){
    if(window.innerWidth > 1025){
        if (profile_switch == false) {
            document.querySelector("#profile_options").style.display = "flex"
            profile_switch = true
        } else {
            document.querySelector("#profile_options").style.display = "none"
            profile_switch = false
        }
    }
}