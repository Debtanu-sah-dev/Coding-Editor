document.querySelector("#search_txt").focus()

function getDocTitle(str, fallback = "Document") {
    let elem = document.createElement("div");
    elem.innerHTML = str
    if (elem.querySelector("title") == (null || undefined)) {
      let found = false
      let item = []
      Array.from(elem.querySelectorAll("*")).forEach((element) => {
        if (element.innerHTML != "") {
          if (element.innerText != "") {
            item.push(element.innerText)
            found = true
          } else {
            if (found != true) {
              found = false
            }
          }
        } else if (element.hasAttribute("value")) {
          if (element.value != "") {
            item.push(element.value)
            found = true
          } else {
            if (found != true) {
              found = false
            }
          }
        } else {
          if (found != true) {
            found = false
          }
        }
      });
      if (!found) {
        return fallback
      } else {
        return item[0]
      }
    } else {
      return elem.querySelector("title").innerText == "" ? fallback : elem.querySelector("title").innerText;
    }
  }

function syncDataToServer(){
    db.doc(`user_data/${auth.currentUser.uid}`).update({
        data:localStorage.getItem("projects")
    }).then(function (doc) {

    })
}

function MinimizeText(str, max) {
    if (str.length > max) {
        return str.substr(0, max) + "..."
    } else {
        return str
    }
}

function project_generator(nameofproj, code, note, img) {
    if (nameofproj !== null) {
        let projects = localStorage.getItem("projects") == null ? (function () {
            localStorage.setItem("projects", "[]")
            return (localStorage.getItem("projects"))
        })() : localStorage.getItem("projects");
        let projobj = projects == "" ? [] : JSON.parse(projects);
        for (let i = 0; i < projobj.length; i++) {
            if (projobj[i][0] == nameofproj) {
                alert("Cannot accept this name because you already have a project with the name of " + nameofproj)
                return;
            }
        }
        let idofcode = ""
        db.collection("codes").add({
                code: code,
                author: auth.currentUser.email,
                note: note
            }).then(function (response) {
                idofcode = (response.id);
                projobj.push([nameofproj, code, note, img, idofcode, [auth.currentUser.displayName, auth.currentUser.photoURL, auth.currentUser.email]]);
                localStorage.setItem("projects", JSON.stringify(projobj))
                syncDataToServer()
                render()
            })
            .catch(function (error) {
                console.error(error)
            });
    }
}

function getSiblings(event, selector) {
    let elem = event.target.parentElement.parentElement.querySelector(selector)
    return elem;
}

function copyHigh(copy_text_id, id) {
    let copy_text = getSiblings(copy_text_id, id);
    copy_text.select();
    document.execCommand("Copy");
}

function setInputLink(event,txt, mate){
    if(mate == true){
        event.target.parentElement.parentElement.querySelector(".link").value = `<iframe width="889" height="500" frameborder="0" src="${txt}"></iframe>`
    }else{
        event.target.parentElement.parentElement.querySelector(".link").value = txt
    }
}

let which_link = true;

function render() {
    document.querySelector("#projects_container").innerHTML = ""
    let projects = JSON.parse(localStorage.getItem("projects"))
    let index = -1;
    for (let i = 0; i < projects.length; i++) {
        if (true) {
            index++
            document.querySelector("#projects_container").innerHTML += `<div class="projects animate__animated ${index % 2 == 0 ? "animate__backInLeft":"animate__backInRight"}" style="animation-delay:${(index + 1)*100}ms !important;">
            <div class="head animate__fadeIn animate__animated" style="animation-delay:${(index + 1)*300}ms !important;">
                <div class="proj_info animate__animated ${index % 2 == 0 ? "animate__lightSpeedInLeft":"animate__lightSpeedInRight"}" style="animation-delay:${(index + 1)*300 + 300}ms !important;">
                    <h1 class="header">${projects[i][0]}</h1>
                    <div class="app_link">
                        <input class="link" readonly value="https://sxl.netlify.app?n=${projects[i][4]}">
                        <button class="btn hoverer has_tooltip" style="--txt:'App Link';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${projects[i][4]}'); which_link = true;"><span class="material-icons">
                        link
                        </span></button>
                        <button class="btn hoverer has_tooltip" style="--txt:'Code View Link';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${projects[i][4]}&e=t'); which_link = false;"><span class="material-icons">
                        code
                        </span></button>
                        <button class="btn hoverer has_tooltip" style="--txt:'Unique Code Key';" onclick="setInputLink(event,'${projects[i][4]}'); which_link = true;"><span class="material-icons">
                        vpn_key
                        </span></button>
                        <button class="btn hoverer has_tooltip" style="--txt:'Embed Code';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${projects[i][4]}&e=t',true); which_link = false;"><span class="material-icons">
                        developer_mode
                        </span></button>
                    </div>
                </div>
                <div class="more_info animate__rotateIn animate__animated" style="animation-delay:${(index + 1)*300 + 300}ms !important;">
                    <div class="owner_account">
                        <div class="text_info">
                            <div class="account_name">${MinimizeText(projects[i][5][0],10)}</div>
                            <div class="account_email">${MinimizeText(projects[i][5][2],25)}</div>
                        </div>
                        <img src="${projects[i][5][1]}" />
                    </div>
                    <div class="file_size has_tooltip" style="--txt:'${Math.round((projects[i][1].length + projects[i][2].length + projects[i][3].length)/10)/100} KB';">
                        Project Size - ${Math.round((projects[i][1].length + projects[i][2].length + projects[i][3].length)/10)/100} KB
                    </div>
                </div>
            </div>
            <div class="action animate__zoomIn animate__animated" style="animation-delay:${(index + 1)*300}ms !important;">
                <button class="btn hoverer has_tooltip" style="--txt:'Deletes ${projects[i][0]} Permanentely From Servers';" onclick="delete_proj(event)" ><span class="material-icons material-icons-custom-size">delete</span>Delete</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Duplicates ${projects[i][0]} With Providing A Different App Link';" onclick="duplicate_proj(event)"><span class="material-icons material-icons-custom-size">control_point_duplicate</span> Remix</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Rename ${projects[i][0]} Publically';" onclick="rename_proj(event,prompt('Your new name', get_header_Text(event)))"><span class="material-icons material-icons-custom-size">drive_file_rename_outline</span>Rename</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Edit ${projects[i][0]} With CODING EDITOR';" onclick="window.location.assign('editor.html?c=${projects[i][0]}')"><span class="material-icons material-icons-custom-size">edit</span>Edit</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Copy App Link Of ${projects[i][0]}';" onclick="copyHigh(event,'.link')"><span class="material-icons material-icons-custom-size">content_copy</span>Copy</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Open ${projects[i][0]} In New Window To View It/App Link';" onclick="window.open(which_link == false ?'https://sxl.netlify.app?n=${projects[i][4]}&e=t':'https://sxl.netlify.app?n=${projects[i][4]}','_blank')"><span class="material-icons material-icons-custom-size">open_in_new</span>Open</button>
                <button class="btn hoverer has_tooltip" style="--txt:'Deploy ${projects[i][0]} To Servers';" onclick="deploy(event)"><span class="material-icons material-icons-custom-size">cloud_upload</span>Deploy</button>
            </div>
        </div>`
        }
    }
}

function delete_proj(event) {
    let projname = event.target.parentElement.parentElement.querySelector(".header").innerText;
    let projcode = ""
    let projects = JSON.parse(localStorage.getItem("projects"));
    let ii = 0;
    for (let i = 0; i < projects.length; i++) {
        if (projects[i][0] == projname) {
            projcode = projects[i][4]
            ii = i;
        }
    }
    db.doc("codes/" + projcode).get().then(function (doc) {
            if (doc.data().author == auth.currentUser.email) {
                let got = prompt("Are You Sure You Want To Delete This Project Please Type The Project Name To Confirm");
                if (got.toLowerCase() == projname.toLowerCase()) {
                    event.target.parentElement.parentElement.remove()
                    db.doc(`codes/${projcode}`).delete().then(function (doc) {
                        projects.splice(ii, 1)
                        localStorage.setItem("projects", JSON.stringify(projects))
                        syncDataToServer()
                        render()
                    })
                    .catch(function (error) {
                        
                    })
                } else {
                    alert(`The Projects Name Was "${projname}" But Your Input Was "${got}"`)
                }
            } else {
                alert(`Sign In With "${doc.data().author}" To Delete "${projname}"`)
            }
        })
        .catch(function (error) {

        })
}

function deploy(event) {
    let projname = event.target.parentElement.parentElement.querySelector(".header").innerText;
    let projcode = ""
    let projects = JSON.parse(localStorage.getItem("projects"));
    for (let i = 0; i < projects.length; i++) {
        if (projects[i][0] == projname) {
            projcode = projects[i][4]
        }
    }
    db.doc("codes/" + projcode).get().then(function (doc) {
            if (doc.data().author == auth.currentUser.email) {
                if (confirm("Are You Sure You Want To Deploy This Project")) {
                    let projlink = event.target.parentElement.parentElement.querySelector(".link");
                    for (let i = 0; i < projects.length; i++) {
                        if (projects[i][0] == projname) {
                            db
                                .doc(`codes/${projcode}`)
                                .update({
                                    code:`${projects[i][1]}`,
                                    note:`${projects[i][2]}`
                                })
                                .then(function (doc) {
                                    console.log(doc.data())
                                    projlink.value = `https://sxl.netlify.app?n=${projects[i][4]}`
                                })
                                .catch(function (error) {

                                })
                        }
                    }
                }

            } else {
                alert(`Sign In With "${doc.data().author}" To Deploy "${projname}"`)
            }
        })
        .catch(function (error) {

        })
}

function duplicate_proj(event) {
    let projname = event.target.parentElement.parentElement.querySelector(".header").innerText;
    if (confirm(`Are You Sure You Want To Remix The Project "${projname}"`)) {
        let code;
        let note;
        let img;
        let projects = JSON.parse(localStorage.getItem("projects"));
        for (let i = 0; i < projects.length; i++) {
            if (projects[i][0] == projname) {
                code = projects[i][1]
                note = projects[i][2]
                img = projects[i][3]
            }
        }
        project_generator(projname + "_Remixed", code, note, img)
    }
}

function add() {
    project_generator(prompt('Project name'), `<!DOCTYPE html>
<html lang="en">
<head>
    <meta charset="UTF-8">
    <meta http-equiv="X-UA-Compatible" content="IE=edge">
    <meta name="viewport" content="width=device-width, initial-scale=1.0">
    <meta name="description" content="description">
    <meta name="author" content="author">
    <title>Document</title>
    <style type="text/css">

    </style>
</head>
<body>
    <script type="text/javascript">

    </script>
</body>
</html>`, "Your note", "data:image/gif;base64,R0lGODlhAQABAIAAAP7//wAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==");
}

function rename_proj(event, name) {
    if (name !== null) {
        let projname = event.target.parentElement.parentElement.querySelector(".header").innerText;
        let projects = JSON.parse(localStorage.getItem("projects"));
        for (i = 0; i < projects.length; i++) {
            if (projects[i][0] == projname) {
                projects[i][0] = name
                event.target.parentElement.parentElement.querySelector(".header").innerText = name
            }
        }
        localStorage.setItem("projects", JSON.stringify(projects))
        syncDataToServer()
    }
    render()
}

function get_header_Text(event) {
    let projname = event.target.parentElement.parentElement.querySelector(".header").innerText;
    return projname;
}
if (localStorage.getItem("projects") == null) {
    localStorage.setItem("projects", "[]")
}
let search = document.querySelector("#search_btn");
let search_txt = document.querySelector("#search_txt")
search.addEventListener("click", function () {
    let inputVal = search_txt.value.toLowerCase();
    let projects = document.querySelectorAll(".projects");
    Array.from(projects).forEach(function (element) {
        let projname = element.querySelector("h1").innerText.toLowerCase();
        if (projname.includes(inputVal)) {
            element.style.display = "flex";
        } else {
            element.style.display = "none";
        }
    })
    search_txt.value = ""
})
search_txt.addEventListener("keydown", function (event) {
    if (event.key == "Enter") {
        let inputVal = search_txt.value.toLowerCase();
        let projects = document.querySelectorAll(".projects");
        Array.from(projects).forEach(function (element) {
            let projname = element.querySelector("h1").innerText.toLowerCase();
            if (projname.includes(inputVal)) {
                element.style.display = "flex";
            } else {
                element.style.display = "none";
            }
        })
        search_txt.value = ""
    }
})


if ('serviceWorker' in navigator) {
    navigator.serviceWorker.register('sw.js').then(function (reg) {}).catch(function (err) {});
}

let deferredPrompt;
window.addEventListener('beforeinstallprompt', (e) => {
    e.preventDefault();
    deferredPrompt = e;
    document.querySelector("#install_c").style.display = "flex"
    document.querySelector("#search").style.width = "80%"
    for (let i = 0; i < document.querySelectorAll("#install_12,#install_nav").length; i++) {
        document.querySelectorAll("#install_12,#install_nav")[i].style.display = "flex"
    }
    document.querySelector("#installer").style.justifyContent = "space-between"
    document.querySelector("#install_h").innerHTML = 'Welcome, Your Going To Make The Best Decision By Installing Coding Editor'
});

let porceeded = false
document.querySelector("#proceed").addEventListener('click', async () => {
    document.querySelector("#install_2_txt").innerText = 'Set Uping The App...'
    document.querySelector("#install_loader").style.display = "block"
    setTimeout(() => {
        document.querySelector("#install_2_txt").innerText = 'You Are All Set, Click On "Install" Button And Just A Confirmation For You And Us, Click On Install On The Top Right Corner'
        document.querySelector("#install_loader").style.display = "none"
        document.querySelector("#install").style.display = "flex"
        document.querySelector("#proceed").style.display = "none"
        porceeded = true
    }, 5000)
});
document.querySelector("#install").addEventListener('click', async () => {
    await deferredPrompt.prompt()
    const {
        outcome
    } = await deferredPrompt.userChoice ?? "dismissed";
    console.log(`${outcome}`)
    if (outcome == "dismissed") {
        document.querySelector("#install_2_txt").innerText = 'Try! Install Again'
    } else {
        if (c.checked == false) {
            localStorage.clear();
        }
    }
    deferredPrompt = null;
});

window.addEventListener('appinstalled', () => {
    document.querySelector("#install_c").style.display = "none"
    document.querySelector("#search").style.width = "85%"
    for (let i = 0; i < document.querySelectorAll("#install_12,#install_nav").length; i++) {
        document.querySelectorAll("#install_12,#install_nav")[i].style.display = "none"
    }
    document.querySelector("#installer").style.justifyContent = "center"
    document.querySelector("#install_h").innerHTML = 'You Have Successfully Installed Coding Editor <span class="material-icons" style="font-size:inherit;">check_circle</span>'
    deferredPrompt = null;
    render()
});

function next() {
    for (let i = 0; i < document.querySelectorAll("#back,#install_2,#proceed").length; i++) {
        document.querySelectorAll("#back,#install_2,#proceed")[i].style.display = "flex"
    }
    for (let i = 0; i < document.querySelectorAll("#next,#install_1,#install_loader").length; i++) {
        document.querySelectorAll("#next,#install_1,#install_loader")[i].style.display = "none"
    }
    if (porceeded == true) {
        document.querySelector("#install").style.display = "flex"
        document.querySelector("#proceed").style.display = "none"
    }
}

function back() {
    for (let i = 0; i < document.querySelectorAll("#back,#install,#install_2,#proceed").length; i++) {
        document.querySelectorAll("#back,#install,#install_2,#proceed")[i].style.display = "none"
    }
    for (let i = 0; i < document.querySelectorAll("#next,#install_1,#install_loader").length; i++) {
        document.querySelectorAll("#next,#install_1,#install_loader")[i].style.display = "flex"
    }
}

function closeprompt() {
    document.querySelector("#installer").style.opacity = "0"
    setTimeout(() => {
        document.querySelector("#installer").style.display = "none"
    }, 500)
}

function openprompt() {
    document.querySelector("#installer").style.display = "flex"
    document.querySelector("#installer").style.opacity = "1"
}

firebase.auth().onAuthStateChanged((user) => {
    if (user) {
        db.doc(`user_data/${auth.currentUser.uid}`).get().then(function (doc) {
            localStorage.setItem("projects", doc.data().data)
            document.querySelector("#loadering > #loader").style.opacity = "0"
            document.querySelector("#loadering > #loader_header").style.opacity = "0"
            setTimeout(() => {
                document.querySelector("#loadering").style.width = "0vw"
                setTimeout(() => {
                document.querySelector("#loadering").style.display = "none"
                }, 1000);
            }, 1000);
            setTimeout(() => {
                if(localStorage.getItem("Code") != null){
                    project_generator(getDocTitle(localStorage.getItem("Code"),  "Untitled Project"), localStorage.getItem("Code") , "Your note", "data:image/gif;base64,R0lGODlhAQABAIAAAP7//wAAACH5BAAAAAAALAAAAAABAAEAAAICRAEAOw==");
                }
                render()
            }, 2100);
        })
        .catch(function (error) {
            
        })
    } else {
      document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Please Sign In</div>`
        alert("Please Sign In")
        window.open("index.html","_blank")
    }
  });

// db.collection("codes").onSnapshot((doc) => {
//     if (firebase.auth().currentUser === null) {
//         document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Please Sign In</div>`
//         alert("Please Sign In")
//         window.open("index.html", "_blank")
//     } else {
//         var interval = setInterval(() => {
//             if (localStorage.getItem("authorizsed") == "false") {
//                 document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Please Sign In</div>`
//                 alert("Please Sign In")
//                 window.open("index.html", "_blank")
//                 clearInterval(interval)
//             }
//         }, 100)
        
//     }
// });
