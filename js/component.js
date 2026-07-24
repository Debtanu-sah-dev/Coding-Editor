//Component Defination
let navBuiltState = false;
let footerBuiltState = false;
function Nav(activation){
    console.log("fired")
    if (navBuiltState){
        return;
    }
    navBuiltState = true;
    document.body.innerHTML = `<header>
    <div id="logo">
    <img src="image/Coding editor transparent.png" draggable="false" style="height:5vh; user-select: none;">
        <!--<span>C</span>odeing-->
    </div>
    <ul id="navigation">
        <li class="link_holder ${activation[0]}"><a target="_blank" href="index.html" class="links"><span class="material-icons">
                    home
                </span> Home</a></li>
        <li class="link_holder ${activation[1]}"><a target="_blank" href="installation.html" class="links"><span class="material-icons">
                    get_app
                </span> Installation</a></li>
        <li class="link_holder ${activation[2]}"><a target="_blank" href="updates.html" class="links"><span class="material-icons">
                    update
                </span>
                Update Logs</a></li>
        <li class="link_holder ${activation[3]}"><a target="_blank" href="documentation.html" class="links"><span class="material-icons">
        description
                </span>
                Documentation</a></li>
        <li class="link_holder"><a href="project.html" target="_blank" class="links important_link"><span class="material-icons">
            dashboard
            </span> Projects</a></li>
            <li class="link_holder" style="
            margin-left: 0.25vh;
        "><a style="cursor:pointer;"  id="login_button" class="links important_link"></a></li>
        <img src="image/account%20placeholder.svg" draggable="false" style="user-select:none;" id="account_img" onclick="toogle_profile_option()">
        <ul id="profile_options">
            <li id="myprofile" class="profile_options" onclick="window.open('profiles.html?u=${auth.currentUser === null ? "" : auth.currentUser.uid}')">My Profile</li>
        </ul>
    </ul>
    <button id="navigator" class="style_button" onclick="switch_navigation_state(event);"><span class="material-icons">menu</span></button>
</header>
<a id="go_up" href="#">
        <span class="material-icons">
        arrow_upward
        </span>
</a>` + document.body.innerHTML
}

function Footer() {
    if (footerBuiltState){
        return;
    }
    footerBuiltState = true;
    document.body.innerHTML += `<footer>
        <ul class="footer_navigation">
            <li class="link_holder "><a target="_blank" href="index.html" class="links"><span class="material-icons">
                home
            </span> Home</a></li>
    <li class="link_holder "><a target="_blank" href="installation.html" class="links"><span class="material-icons">
                get_app
            </span> Installation</a></li>
    <li class="link_holder "><a  target="_blank" href="updates.html" class="links"><span class="material-icons">
                update
            </span>
            Update Logs</a></li>
    <li class="link_holder "><a  target="_blank" href="documentation.html" class="links"><span class="material-icons">
                description
            </span>
            Documentation</a></li>
        </ul>
    
        <div class="footer_text">
            Coding Editor | All Rights Reserved &copy;
        </div>
    </footer>`
}

let div = document.createElement("div")
div.innerHTML = `<div id="loadering">
<div id="loader">
  <div id="loader_inside">

  </div>
</div>
<h1 id="loader_header">Loading</h1>
</div>`

document.querySelector("body").append(div)