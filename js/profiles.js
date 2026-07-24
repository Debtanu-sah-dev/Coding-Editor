function comp() {
    Nav(["", "", "", ""])
    Footer()
}

function digitalQuantityConverter() {
    return Math.round(([...arguments].reduce((a, c) => {
        return a + c.length
    }, 0)) / 10) / 100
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

function addProjectInContainer(data) {
    let size = digitalQuantityConverter(data[1], data[2], data[3])
    document.querySelector("#projects_container").innerHTML += `<div class="projects animate__animated animate__backInLeft" style="animation-delay:100ms !important;">
    <div class="proj_info animate__animated animate__lightSpeedInLeft" style="animation-delay:600ms !important;">
        <h1 class="header">${data[0]}<div class="file_size has_tooltip" style="--txt:'${size} KB';">
            Project Size - ${size} KB
        </div></h1>
        <div class="app_link">
            <input class="link" readonly="" value="https://sxl.netlify.app?n=${data[4]}">
            <button class="btn hoverer has_tooltip" style="--txt:'App Link';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${data[4]}'); which_link = true;"><span class="material-icons">
            link
            </span></button>
            <button class="btn hoverer has_tooltip" style="--txt:'Code View Link';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${data[4]}&e=t'); which_link = false;"><span class="material-icons">
            code
            </span></button>
            <button class="btn hoverer has_tooltip" style="--txt:'Unique Code Key';" onclick="setInputLink(event,'${data[4]}'); which_link = true;"><span class="material-icons">
            vpn_key
            </span></button>
            <button class="btn hoverer has_tooltip" style="--txt:'Embed Code';" onclick="setInputLink(event,'https://sxl.netlify.app?n=${data[4]}&e=t',true); which_link = false;"><span class="material-icons">
            developer_mode
            </span></button>
        </div>
    </div>
<div class="action animate__zoomIn animate__animated" style="animation-delay:300ms !important;">
    <button class="btn hoverer has_tooltip" style="--txt:'Copy App Link Of ${data[0]}';" onclick="copyHigh(event,'.link')"><span class="material-icons material-icons-custom-size">content_copy</span>Copy</button>
    <button class="btn hoverer has_tooltip" style="--txt:'Open ${data[0]} In New Window To View It/App Link';" onclick="window.open(which_link == false ?'https://sxl.netlify.app?n=${data[4]}e=t':'https://sxl.netlify.app?n=${data[4]}','_blank')"><span class="material-icons material-icons-custom-size">open_in_new</span>Open</button>
</div>
</div>`
}

let nname = new URLSearchParams(location.search).get("u");
let user_data = {}
db.doc("user_data/" + nname).get().then(function (doc) {
        document.querySelectorAll(".name").forEach((element) => {
            element.innerText = doc.data().user_data[0]
        })
        document.querySelectorAll(".email").forEach((element) => {
            element.innerText = doc.data().user_data[2]
        })
        document.querySelectorAll(".image").forEach((element) => {
            element.src = doc.data().user_data[1]
        })
        user_data = {
            data: JSON.parse(doc.data().data),
            user_data: doc.data().user_data
        };

        for (element of user_data.data) {
            addProjectInContainer(element)
        }
        adjustFooter()
    })
    .catch(function (error) {
        document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">404 Please Enter A Valid Profile Link</div>`
    })