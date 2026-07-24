let search_param = new URLSearchParams(window.location.search);
let projname = search_param.get("c");
ace.require("ace/ext/language_tools");
var editor = ace.edit("editor");
editor.focus();
editor.resize(true);
let canvas = document.querySelector("#canvas_of_paint");
let ctx = canvas.getContext("2d");
let borderwidth = 0;
let l_w = 10;
let s_s = "black";
let is_interacted = false;
editor.setTheme("ace/theme/custom");
editor.session.setMode("ace/mode/html");
editor.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false
});
var notepad = ace.edit("notepad_txt");
notepad.setTheme("ace/theme/custom");
notepad.session.setMode("ace/mode/markdown");
notepad.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false
});
var postman_json = ace.edit("postman_json");
postman_json.setTheme("ace/theme/custom");
postman_json.session.setMode("ace/mode/json");
postman_json.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false
});
var postman_fecth = ace.edit("postman_fecth");
postman_fecth.setTheme("ace/theme/custom");
postman_fecth.session.setMode("ace/mode/javascript");
postman_fecth.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false,
  readOnly:true,
});
var postman_res = ace.edit("postman_result");
postman_res.setTheme("ace/theme/custom");
postman_res.session.setMode("ace/mode/json");
postman_res.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false,
  readOnly:true
});

let jscode = ace.edit("jscode");
jscode.setTheme("ace/theme/custom");
jscode.session.setMode("ace/mode/javascript");
jscode.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false
});

let devtoolcss = ace.edit("devtoolcss");
devtoolcss.setTheme("ace/theme/custom");
devtoolcss.session.setMode("ace/mode/css");

function syncDataToServer(){
  if(localStorage.getItem("projects") !== null){
    db.doc(`user_data/${auth.currentUser.uid}`).update({
        data:localStorage.getItem("projects")
    }).then(function (doc) {
  
    })
  }
}

devtoolcss.setOptions({
  enableBasicAutocompletion: true,
  enableLiveAutocompletion: true,
  enableSnippets: true,
  tooltipFollowsMouse: true,
  useWorker: true,
  displayIndentGuides: true,
  highlightGutterLine: true,
  animatedScroll: true,
  autoScrollEditorIntoView: true,
  mergeUndoDeltas: true,
  behavioursEnabled: true,
  wrapBehavioursEnabled: true,
  indentedSoftWrap: false,
  hScrollBarAlwaysVisible: false,
  vScrollBarAlwaysVisible: false
});

devtoolcss.on("input", () => {
  let iframe = document.querySelector("#code_frame").contentWindow.document
  if (iframe.querySelector(`style[intergrated-name="devtoolstyle"]`) == null) {
      let style_element = `<style intergrated-name="devtoolstyle">
        ${devtoolcss.getValue()}
      </style>`
      iframe.querySelectorAll("html")[iframe.querySelectorAll("html").length-1].insertAdjacentHTML("beforeend",style_element)
  } else {
      iframe.querySelector(`style[intergrated-name="devtoolstyle"]`).innerText = devtoolcss.getValue()
  }
})

notepad.on("input", showMarkdownOutput)

document.querySelector("title").innerText = projname != null ? projname : "Editor"
document.querySelector("#code_frame").srcdoc = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#f92672; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Loading...</div>`;
let runswitch = 1;

function run() {
  if (runswitch == 1) {
    document.querySelector("#code_frame_output").style.zIndex = "12";
    document.querySelector("#run span").innerText = "code"
    document.querySelector("title").innerText = getDocTitle(editor.getValue())
    document.querySelector("#doc_header").innerHTML = MinimizeText(getDocTitle(editor.getValue()), 7).replace(/ /g, "&nbsp")
    document.querySelector("#geteditinfo_elements").innerHTML = ""
    runswitch = 2;
    setTimeout(() => {
      document.querySelector("#code_frame").srcdoc = editor.getValue().replace(/localStorage/g,"locаlStorage");
    }, 250);
  } else if (runswitch == 2) {
    document.querySelector("#code_frame_output").style.zIndex = "-1";
    document.querySelector("#run span").innerText = "play_arrow"
    document.querySelector("#code_frame").srcdoc = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#f92672; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Loading...</div>`;
    document.querySelector("title").innerText = projname
    document.querySelector("#geteditinfo_elements").innerHTML = ""
    devtoolcss.setValue("")
    runswitch = 1;
  }
}

function refreshWindow(){
  document.querySelector("#doc_refresh > span").innerText = "close"
  document.querySelector("#code_frame").srcdoc = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#f92672; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Refreshing...</div>`;
  devtoolcss.setValue("")
  document.querySelector("#geteditinfo_elements").innerHTML = ""
  document.querySelector("#geteditinfo_query_input").value = ""
  setTimeout(() => {
    document.querySelector("#code_frame").srcdoc = editor.getValue().replace(/localStorage/g,"locаlStorage");
    document.querySelector("#code_frame").onload = () => {
      setTimeout(()=>{
        document.querySelector("#doc_refresh > span").innerText = "refresh"
      },500)
    }
  }, 250);
}

function MinimizeText(str, max) {
  if (str.length > max) {
    return str.substr(0, max) + "..."
  } else {
    return str
  }
}

function getDocTitle(str) {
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
      return "Document"
    } else {
      return item[0]
    }
  } else {
    return elem.querySelector("title").innerText == "" ? "Document" : elem.querySelector("title").innerText;
  }
}

async function exporter() {
  // let a = document.createElement("a");
  // a.href = `data:application/octet-stream, ` + encodeURIComponent(`${editor.getValue()}`);
  // a.download = (document.querySelector("#file_name").value == ""? MinimizeText(getDocTitle(editor.getValue()),22): document.querySelector("#file_name").value) + ".html"
  // a.click();
  let txt = (document.querySelector("#file_name").value.trim() == ""? MinimizeText(getDocTitle(editor.getValue()),22): document.querySelector("#file_name").value) + ".html"
  const opts = {
    types: [{
      description: 'Exportable',
      accept: {
        'text/*': ['.html', '.htm', '.xml', '.txt']
      },
    }],
    excludeAcceptAllOption: true,
    multiple: false,
    suggestedName: txt
  };
  // create a new handle
  const newHandle = await window.showSaveFilePicker(opts);
  const writableStream = await newHandle.createWritable();
  await writableStream.write(editor.getValue());
  await writableStream.close();
}

function save() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      projects[i][1] = editor.getValue()
    }
  }
  localStorage.setItem("projects", JSON.stringify(projects))
  syncDataToServer()
}

function saveall() {
  save()
  savenote()
  savesketch()
}

function savenote() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      projects[i][2] = notepad.getValue()
    }
  }
  localStorage.setItem("projects", JSON.stringify(projects))
  syncDataToServer()
}

function savesketch() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      projects[i][3] = canvas.toDataURL()
    }
  }
  localStorage.setItem("projects", JSON.stringify(projects))
  syncDataToServer()
}

function loadnote() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  let found = false;
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      notepad.setValue(`${projects[i][2]}`)
      found = true
    }
  }
  if (!found) {
    notepad.setValue("404 ERROR CANNOT FIND NOTE \n \nYOU ALSO CANNOT SAVE THE NOTE \n \nYOU CAN ONLY RUN YOUR CODE IN THIS CASE")
    document.querySelector("#savenote").disabled = "true"
    document.querySelector("#savesketch").disabled = "true"
    document.querySelector("#saveall").disabled = "true"
    document.querySelector("#save").disabled = "true"
    document.querySelector("#deploy_btn").disabled = "true"
  }
}

function loadsketch() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  let found = false;
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      let dataURL = projects[i][3];
      let img = new Image;
      img.src = dataURL;
      img.onload = function () {
        ctx.drawImage(img, 0, 0);
      };
      found = true;
    }
  }
  if (!found) {
    ctx.font = "30px Arial";
    ctx.fillText("404 ERROR CANNOT FIND SKETCH \n \nYOU ALSO CANNOT SAVE THE SKETCH \n \nYOU CAN ONLY RUN YOUR CODE IN THIS CASE", 10, 50)
    document.querySelector("#savenote").disabled = "true"
    document.querySelector("#savesketch").disabled = "true"
    document.querySelector("#saveall").disabled = "true"
    document.querySelector("#save").disabled = "true"
    document.querySelector("#deploy_btn").disabled = "true"
  }
}

function loadcode() {
  let projects = JSON.parse(localStorage.getItem("projects"))
  let found = false;
  for (let i = 0; i < projects.length; i++) {
    if (projects[i][0] == projname) {
      editor.setValue(`${projects[i][1]}`)
      found = true
    }
  }
  if (!found) {
    editor.setValue("404 ERROR CANNOT FIND CODE \n \nYOU ALSO CANNOT SAVE THE CODE \n \nYOU CAN ONLY RUN YOUR CODE IN THIS CASE")
    document.querySelector("#savenote").disabled = "true"
    document.querySelector("#savesketch").disabled = "true"
    document.querySelector("#saveall").disabled = "true"
    document.querySelector("#save").disabled = "true"
    document.querySelector("#deploy_btn").disabled = "true"
  }
}

let device_size_s = true

function toogle_device_size_s() {
  if (device_size_s == true) {
    document.querySelector("#code_frame_container").style.resize = "both"
    document.querySelector("#code_frame").style.width = "calc(100% - 17px)"
    document.querySelector("#code_frame").style.height = "calc(100% - 17px)"
    document.querySelector("#code_frame_width").style.display = "block"
    document.querySelector("#code_frame_height").style.display = "block"
    device_size_s = false
  }
  else if (device_size_s == false) {
    document.querySelector("#code_frame_container").style.resize = "none"
    document.querySelector("#code_frame_container").style.width = "100%"
    document.querySelector("#code_frame_container").style.height = "100%"
    document.querySelector("#code_frame").style.width = "100%"
    document.querySelector("#code_frame").style.height = "100%"
    document.querySelector("#code_frame_width").style.display = "none"
    document.querySelector("#code_frame_height").style.display = "none"
    device_size_s = true
  }
}
let browser_s = true

function toogle_browser() {
  if (browser_s == true) {
    document.querySelector("#code_browser_ribbon").style.display = "flex"
    document.querySelector("#code_frame_div").style.height = "calc(100% - 7vh)"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    browser_s = false
  }
  else if (browser_s == false) {
    document.querySelector("#code_browser_ribbon").style.display = "none"
    document.querySelector("#code_frame_div").style.height = "100%"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    browser_s = true
  }
}
let query_s = true

function toogle_query() {
  if (query_s == true) {
    document.querySelector("#geteditinfo").style.display = "flex"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    query_s = false
  }
  else if (query_s == false) {
    document.querySelector("#geteditinfo").style.display = "none"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    query_s = true
  }
}
let code_css = true

function toogle_code_css() {
  if (code_css == true) {
    document.querySelector("#devtoolcss").style.display = "block"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    code_css = false
  }
  else if (code_css == false) {
    document.querySelector("#devtoolcss").style.display = "none"
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
    code_css = true
  }
}
// if (localStorage.getItem("Code") == null) {
//   localStorage.setItem("Code", `<!DOCTYPE html>
// <html lang="en">
// <head>
//     <meta charset="UTF-8">
//     <meta http-equiv="X-UA-Compatible" content="IE=edge">
//     <meta name="viewport" content="width=device-width, initial-scale=1.0">
//     <meta name="description" content="description">
//     <meta name="author" content="author">
//     <title>Document</title>
//     <style>

//     </style>
// </head>
// <body>
//     <script>

//     </script>
// </body>
// </html>`)
// }

document.querySelector("#upload_section").innerHTML = sessionStorage.getItem("project")

function whiteTheme() {
  editor.setTheme("ace/theme/chrome")
  devtoolcss.setTheme("ace/theme/chrome")
  notepad.setTheme("ace/theme/chrome")
  postman_json.setTheme("ace/theme/chrome")
  postman_fecth.setTheme("ace/theme/chrome")
  postman_res.setTheme("ace/theme/chrome")
  jscode.setTheme("ace/theme/chrome")
  document.querySelector("#postman_json").style.filter = "invert(0)"
  document.querySelector("#postman_fecth").style.filter = "invert(0)"
  document.querySelector("#postman_result").style.filter = "invert(0)"
  document.querySelector("#postman_urlbox").style.filter = "invert(1)"
  document.querySelector("#importer").style.filter = "invert(1)"
  document.querySelector("#postman_tabs").style.filter = "invert(1)"
  document.querySelector("#postman_contenttype").style.background = "#CFCFCF"
  document.querySelector("#editor").style.filter = "invert(0)"
  document.querySelector("#devtoolcss").style.filter = "invert(0)"
  document.querySelector("#notepad_txt").style.filter = "invert(0)"
  document.querySelector("#notepad_heading").style.filter = "invert(1)"
  document.querySelector("#notepad").style.background = "#fff"
  document.querySelector("header").style.filter = "invert(1)"
  document.querySelector("#editor_tools").style.filter = "invert(1)"
  document.querySelector("#container").style.background = "#CFCFCF"
  document.querySelector("#main_js_output").style.filter = "invert(1)"
  document.querySelector("#uploader").style.filter = "invert(1)"
  document.querySelector("#stopwatch").style.filter = "invert(1)"
  document.querySelector("#Bootstrapp_tabs").style.filter = "invert(1)"
  document.querySelector("#dropletsforcode").style.filter = "invert(1)"
  document.querySelector("#copythebootlinkpage").style.filter = "invert(1)"
  document.querySelector("#copythebootlinkpage").style.backdropFilter = "invert(1)"
  document.querySelector("#container > span").style.filter = "invert(1)"
  document.querySelector("#markdown_preview").style.filter = "invert(1)"
  document.querySelector("#container > .pcr-app").style.background = "#fff"
  document.querySelector("#theme_s .material-icons").innerText = "light_mode"
  for (let i = 0; i < document.querySelectorAll("#scratch_pad > *").length; i++) {
    const elem = document.querySelectorAll("#scratch_pad > *")[i];
    elem.style.filter = "invert(1)"
  }
  document.querySelector("#code_browser_ribbon").style.filter = "invert(1)"
  document.querySelector("#geteditinfo").style.filter = "invert(1)"
  document.querySelector("#code_frame_height").style.color = "black"
  document.querySelector("#code_frame_height").style.backgroundColor = "#eee"
  document.querySelector("#code_frame_width").style.color = "black"
  document.querySelector("#code_frame_width").style.backgroundColor = "#eee"
  document.querySelector("#code_frame_container").style.backgroundColor="#CFCFCF"
  document.querySelector("#code_frame_div").style.backgroundColor ="#888"
  document.querySelector("#canvas_of_paint").style.filter = "none"
  document.querySelector("#width_previewer").style.filter = "none"
  document.querySelector("#s_s_value").style.filter = "none"
}

function darkTheme() {
  editor.setTheme("ace/theme/custom")
  devtoolcss.setTheme("ace/theme/custom")
  notepad.setTheme("ace/theme/custom")
  postman_json.setTheme("ace/theme/custom")
  postman_fecth.setTheme("ace/theme/custom")
  postman_res.setTheme("ace/theme/custom")
  jscode.setTheme("ace/theme/custom")
  document.querySelector("#jscode").style.filter = "invert(0)"
  document.querySelector("#postman_json").style.filter = "invert(0)"
  document.querySelector("#postman_fecth").style.filter = "invert(0)"
  document.querySelector("#postman_result").style.filter = "invert(0)"
  document.querySelector("#postman_urlbox").style.filter = "invert(0)"
  document.querySelector("#importer").style.filter = "invert(0)"
  document.querySelector("#postman_tabs").style.filter = "invert(0)"
  document.querySelector("#postman_contenttype").style.background = "#232323"
  document.querySelector("#editor").style.filter = "invert(0)"
  document.querySelector("#devtoolcss").style.filter = "invert(0)"
  document.querySelector("#notepad_txt").style.filter = "invert(0)"
  document.querySelector("#notepad_heading").style.filter = "invert(0)"
  document.querySelector("#notepad").style.background = "rgb(48, 48, 48)"
  document.querySelector("header").style.filter = "invert(0)"
  document.querySelector("#editor_tools").style.filter = "invert(0)"
  document.querySelector("#container").style.background = "#303030"
  document.querySelector("#main_js_output").style.filter = "invert(0)"
  document.querySelector("#uploader").style.filter = "invert(0)"
  document.querySelector("#stopwatch").style.filter = "invert(0)"
  document.querySelector("#Bootstrapp_tabs").style.filter = "invert(0)"
  document.querySelector("#dropletsforcode").style.filter = "invert(0)"
  document.querySelector("#copythebootlinkpage").style.filter = "invert(0)"
  document.querySelector("#copythebootlinkpage").style.backdropFilter = "invert(0)"
  document.querySelector("#container > span").style.filter = "invert(0)"
  document.querySelector("#container > .pcr-app").style.background = "#191919"
  document.querySelector("#container").style.filter = "invert(0)"
  document.querySelector("#markdown_preview").style.filter = "invert(0)"
  document.querySelector("#theme_s .material-icons").innerText = "light_mode"
  for (let i = 0; i < document.querySelectorAll("#scratch_pad > *").length; i++) {
    const elem = document.querySelectorAll("#scratch_pad > *")[i];
    elem.style.filter = "invert(0)"
  }
  document.querySelector("#code_browser_ribbon").style.filter = "invert(0)"
  document.querySelector("#geteditinfo").style.filter = "invert(0)"
  document.querySelector("#code_frame_height").style.color = "white"
  document.querySelector("#code_frame_height").style.backgroundColor = "rgb(68, 68, 68)"
  document.querySelector("#code_frame_width").style.color = "white"
  document.querySelector("#code_frame_width").style.backgroundColor = "rgb(68, 68, 68)"
  document.querySelector("#code_frame_container").style.backgroundColor="rgb(51, 51, 51)"
  document.querySelector("#code_frame_div").style.backgroundColor="rgb(32, 32, 32)"
  document.querySelector("#canvas_of_paint").style.filter = "none"
  document.querySelector("#width_previewer").style.filter = "none"
  document.querySelector("#s_s_value").style.filter = "none"
}

function solarTheme() {
  editor.setTheme("ace/theme/solarized_light")
  devtoolcss.setTheme("ace/theme/solarized_light")
  notepad.setTheme("ace/theme/solarized_light")
  postman_json.setTheme("ace/theme/solarized_light")
  postman_fecth.setTheme("ace/theme/solarized_light")
  postman_res.setTheme("ace/theme/solarized_light")
  jscode.setTheme("ace/theme/solarized_light")
  document.querySelector("#postman_urlbox").style.filter = "sepia(1)"
  document.querySelector("#importer").style.filter = "sepia(1)"
  document.querySelector("#postman_tabs").style.filter = "sepia(1)"
  document.querySelector("#postman_contenttype").style.background = "rgb(41, 37, 28)"
  document.querySelector("#notepad_heading").style.filter = "sepia(1)"
  document.querySelector("#notepad").style.background = "#413a2d"
  document.querySelector("header").style.filter = "sepia(1)"
  document.querySelector("#editor_tools").style.filter = "sepia(1)"
  document.querySelector("#container").style.background = "rgb(41, 37, 28)"
  document.querySelector("#main_js_output").style.filter = "sepia(1)"
  document.querySelector("#uploader").style.filter = "sepia(1)"
  document.querySelector("#stopwatch").style.filter = "sepia(1)"
  document.querySelector("#Bootstrapp_tabs").style.filter = "sepia(1)"
  document.querySelector("#dropletsforcode").style.filter = "sepia(1)"
  document.querySelector("#copythebootlinkpage").style.filter = "sepia(1)"
  document.querySelector("#copythebootlinkpage").style.backdropFilter = "sepia(1)"
  document.querySelector("#container > span").style.filter = "sepia(1)"
  document.querySelector("#markdown_preview").style.filter = "sepia(1)"
  document.querySelector("#container > .pcr-app").style.background = "rgb(27, 24, 18)"
  document.querySelector("#theme_s .material-icons").innerText = "dark_mode"
  for (let i = 0; i < document.querySelectorAll("#scratch_pad > *").length; i++) {
    const elem = document.querySelectorAll("#scratch_pad > *")[i];
    elem.style.filter = "sepia(1)"
  }
  document.querySelector("#code_browser_ribbon").style.filter = "sepia(1)"
  document.querySelector("#geteditinfo").style.filter = "sepia(1)"
  document.querySelector("#code_frame_height").style.color = "white"
  document.querySelector("#code_frame_height").style.backgroundColor = "rgb(92, 82, 64)"
  document.querySelector("#code_frame_width").style.color = "white"
  document.querySelector("#code_frame_width").style.backgroundColor = "rgb(92, 82, 64)"
  document.querySelector("#code_frame_container").style.backgroundColor="rgb(65, 58, 45)"
  document.querySelector("#code_frame_div").style.backgroundColor="rgb(34, 30, 24)"
  document.querySelector("#canvas_of_paint").style.filter = "none"
  document.querySelector("#width_previewer").style.filter = "none"
  document.querySelector("#s_s_value").style.filter = "none"
}

function solarDarkTheme() {
  editor.setTheme("ace/theme/solarized_light")
  devtoolcss.setTheme("ace/theme/solarized_light")
  notepad.setTheme("ace/theme/solarized_light")
  postman_json.setTheme("ace/theme/solarized_light")
  postman_fecth.setTheme("ace/theme/solarized_light")
  postman_res.setTheme("ace/theme/solarized_light")
  jscode.setTheme("ace/theme/solarized_light")
  document.querySelector("#postman_json").style.filter = "invert(1)"
  document.querySelector("#jscode").style.filter = "invert(1)"
  document.querySelector("#postman_fecth").style.filter = "invert(1)"
  document.querySelector("#postman_result").style.filter = "invert(1)"
  document.querySelector("#postman_urlbox").style.filter = "sepia(1) invert(1)"
  document.querySelector("#importer").style.filter = "sepia(1) invert(1)"
  document.querySelector("#postman_tabs").style.filter = "sepia(1) invert(1)"
  document.querySelector("#postman_contenttype").style.background = "rgb(190, 197, 210)"
  document.querySelector("#editor").style.filter = "invert(1)"
  document.querySelector("#devtoolcss").style.filter = "invert(1)"
  document.querySelector("#notepad_txt").style.filter = "invert(1)"
  document.querySelector("#notepad_heading").style.filter = "sepia(1) invert(1)"
  document.querySelector("#notepad").style.background = "rgb(190, 197, 210)"
  document.querySelector("header").style.filter = "sepia(1) invert(1)"
  document.querySelector("#editor_tools").style.filter = "sepia(1) invert(1)"
  document.querySelector("#container").style.background = "rgb(190, 197, 210)"
  document.querySelector("#main_js_output").style.filter = "sepia(1) invert(1)"
  document.querySelector("#uploader").style.filter = "sepia(1) invert(1)"
  document.querySelector("#stopwatch").style.filter = "sepia(1) invert(1)"
  document.querySelector("#Bootstrapp_tabs").style.filter = "sepia(1) invert(1)"
  document.querySelector("#dropletsforcode").style.filter = "sepia(1) invert(1)"
  document.querySelector("#copythebootlinkpage").style.filter = "sepia(1) invert(1)"
  document.querySelector("#copythebootlinkpage").style.backdropFilter = "sepia(1) invert(1)"
  document.querySelector("#container > span").style.filter = 'sepia(1) invert(1)'
  document.querySelector("#markdown_preview").style.filter = 'sepia(1) invert(1)'
  document.querySelector("#container > .pcr-app").style.background = "rgb(115, 122, 134)"
  document.querySelector("#theme_s .material-icons").innerText = "dark_mode"
  for (let i = 0; i < document.querySelectorAll("#scratch_pad > *").length; i++) {
    const elem = document.querySelectorAll("#scratch_pad > *")[i];
    elem.style.filter = "sepia(1) invert(1)"
  }
  document.querySelector("#code_browser_ribbon").style.filter = "sepia(1) invert(1)"
  document.querySelector("#geteditinfo").style.filter = "sepia(1) invert(1)"
  document.querySelector("#code_frame_height").style.color = "black"
  document.querySelector("#code_frame_height").style.backgroundColor = "rgb(163, 173, 191)"
  document.querySelector("#code_frame_width").style.color = "black"
  document.querySelector("#code_frame_width").style.backgroundColor = "rgb(163, 173, 191)"
  document.querySelector("#code_frame_container").style.backgroundColor="rgb(186, 194, 207)"
  document.querySelector("#code_frame_div").style.backgroundColor="rgb(72, 80, 92)"
  document.querySelector("#canvas_of_paint").style.filter = "none"
  document.querySelector("#width_previewer").style.filter = "none"
  document.querySelector("#s_s_value").style.filter = "none"
}

function customTheme(deg, theme, c1, c2, c3) {
  editor.setTheme("ace/theme/solarized_light")
  devtoolcss.setTheme("ace/theme/solarized_light")
  notepad.setTheme("ace/theme/solarized_light")
  postman_json.setTheme("ace/theme/solarized_light")
  postman_fecth.setTheme("ace/theme/solarized_light")
  postman_res.setTheme("ace/theme/solarized_light")
  jscode.setTheme("ace/theme/solarized_light")
  document.querySelector("#postman_json").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#jscode").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#postman_fecth").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#postman_result").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#postman_urlbox").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#importer").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#postman_tabs").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#postman_contenttype").style.background = c1
  document.querySelector("#editor").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#devtoolcss").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#notepad_txt").style.filter = `invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#notepad_heading").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#notepad").style.background = c1
  document.querySelector("header").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#editor_tools").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#container").style.background = c1
  document.querySelector("#main_js_output").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#uploader").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#stopwatch").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#Bootstrapp_tabs").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#dropletsforcode").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#copythebootlinkpage").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#copythebootlinkpage").style.backdropFilter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#container > span").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#markdown_preview").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#container > .pcr-app").style.background = c2
  document.querySelector("#theme_s .material-icons").innerText = theme + "_mode"
  for (let i = 0; i < document.querySelectorAll("#scratch_pad > *").length; i++) {
    const elem = document.querySelectorAll("#scratch_pad > *")[i];
    elem.style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  }
  document.querySelector("#code_browser_ribbon").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#geteditinfo").style.filter = `sepia(1) invert(1) hue-rotate(${deg}deg)`
  document.querySelector("#code_frame_height").style.color = theme == "light" ? "#000" : "#fff"
  document.querySelector("#code_frame_height").style.backgroundColor = c2
  document.querySelector("#code_frame_width").style.color = theme == "light" ? "#000" : "#fff"
  document.querySelector("#code_frame_width").style.backgroundColor = c2
  document.querySelector("#code_frame_container").style.backgroundColor= c1
  document.querySelector("#code_frame_div").style.backgroundColor= c3
  document.querySelector("#canvas_of_paint").style.filter = "none"
  document.querySelector("#width_previewer").style.filter = "none"
  document.querySelector("#s_s_value").style.filter = "none"
}
let theme_swicth = 1;

function swicthTheme() {
  if (theme_swicth == 1) {
    whiteTheme();
    theme_swicth = 2;
  } else if (theme_swicth == 2) {
    solarTheme()
    theme_swicth = 3;
  } else if (theme_swicth == 3) {
    solarDarkTheme();
    theme_swicth = 4
  } else if (theme_swicth == 4) {
    customTheme(180, "dark", "#cbc4b7", "#716a5d","rgb(84, 74, 56)")
    theme_swicth = 5
  } else if (theme_swicth == 5) {
    darkTheme();
    theme_swicth = 1
  }
}
let color_swicth = 1;

function swicthColor() {
  if (color_swicth == 1) {
    document.querySelector("#container").style.display = "block"
    color_swicth = 2;
  } else if (color_swicth == 2) {
    document.querySelector("#container").style.display = "none"
    color_swicth = 1;
  }
}
const pickr = new Pickr({
  el: '.color-picker',
  container: 'body',
  theme: 'classic',
  closeOnScroll: true,
  appClass: 'custom-class',
  useAsButton: false,
  padding: 8,
  inline: true,
  autoReposition: true,
  sliders: 'v',
  disabled: false,
  outputPrecision: 0,
  comparison: true,
  default: '#42445a',
  swatches: null,
  defaultRepresentation: 'HEX',
  showAlways: true,
  position: 'bottom-middle',

  adjustableNumbers: true,
  swatches: [
    'rgb(244, 67, 54,)',
    'rgb(233, 30, 99, )',
    'rgb(156, 39, 176,)',
    'rgb(103, 58, 183, )',
    'rgb(63, 81, 181,)',
    'rgb(33, 150, 243, )',
    'rgb(3, 169, 244,)',
    'rgb(0, 188, 212)',
    'rgb(0, 150, 136,)',
    'rgb(76, 175, 80)',
    'rgb(139, 195, 74)',
    'rgb(205, 220, 57)',
    'rgb(255, 235, 59)',
    'rgb(255, 193, 7)'
  ],
  components: {
    palette: true,

    preview: true,
    opacity: true,
    hue: true,


    interaction: {

      hex: true,
      rgba: true,
      rgb: true,
      hsla: true,
      hsl: true,
      hsva: true,
      cmyk: true,
      input: true,
      cancel: false,
      clear: false,
      save: true,
    },
  },
});
let bruher = 1;

function bruh() {
  if (bruher == 1) {
    bruher = 2;
    document.querySelector("#mani").style.display = "flex"
  } else if (bruher == 2) {
    bruher = 1;
    document.querySelector("#mani").style.display = "none"
  }
}

function load_file(event) {
  let file_name = document.querySelector("#upload").value.substr(12, document.querySelector("#upload").value.length);
  if (file_name.length > 36) {
    file_name = file_name.substr(0, 33) + "..."
  }
  let container = document.querySelector("#upload_section");
  container.innerHTML += `
    <div class="upload_content">
        <span class="material-icons">
            description
        </span>
        <div class="another">
            <h5>${file_name}</h5>
            <div class="another_child">
                <input type="text" value="${URL.createObjectURL(event.target.files[0])}" readonly/>
            </div>
        </div>
    </div>
    `
  setTimeout(() => {
    sessionStorage.setItem("project", `${document.querySelector("#upload_section").innerHTML}`)
  }, 0)
}
let toggle_uploader = 1;

function toogle_function() {
  if (toggle_uploader == 1) {
    document.querySelector("#uploader").style.display = "block";
    toggle_uploader = 2;
  } else if (toggle_uploader == 2) {
    document.querySelector("#uploader").style.display = "none";
    toggle_uploader = 1;
  }
}



function runcode() {
  function stop_exec(){
    iframe.remove()
  }
      iframe = document.createElement("iframe");
      document.body.append(iframe)
      try{
      delete iframe.contentWindow.localStorage
      let codes = iframe.contentWindow.eval(jscode.getValue().replace(/console\.log/g,""));
      document.querySelector("#output").innerHTML += `<div class="suc">•> <pre>${`${typeof(codes) == "object"? Array.isArray(codes) == false ? JSON.stringify(codes,null,4): JSON.stringify(codes):codes}`.replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/\n/g, "<br>")}</pre></div>`
    }
    catch(err){
      if(err.toString().includes("TypeError: Converting circular structure to JSON")){
        document.querySelector("#output").innerHTML += `<div class="suc">•> [Circular Object] - Unable To Parse JSON</div>`
      }
      else{
        document.querySelector("#output").innerHTML += `<div class="err">&times; <pre>Uncaught ${err}</pre></div>`
      }
    }
    stop_exec()
}
let toggle_console = 1;

function toogle_console() {
  if (toggle_console == 1) {
    document.querySelector(".console").style.display = "flex";
    toggle_console = 2;
  } else if (toggle_console == 2) {
    document.querySelector(".console").style.display = "none";
    toggle_console = 1;
  }
}

function _(name) {
  return (document.querySelector(name))
}
let bootstrapp_css = _("#bootstrapp_css_link")
bootstrapp_css.value = `<link href="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/css/bootstrap.min.css" rel="stylesheet" integrity="sha384-1BmE4kWBq78iYhFldvKuhfTAU6auU8tT94WrHftjDbrCEXSU1oBoqyl2QvZ6jIW3" crossorigin="anonymous">`
let bootstrapp_js = _("#bootstrapp_js_link")
bootstrapp_js.value = `<${"scrip"}t src="https://cdn.jsdelivr.net/npm/bootstrap@5.3.2/dist/js/bootstrap.bundle.min.js" integrity="sha384-ka7Sk0Gln4gmtz2MlQnikT1wXgYsOg+OMhuP+IlRH9sENBO0LRn5q+8nbTov4+1p" crossorigin="anonymous"></${"script"}>`
let bootstrapp_icon_css_link = _("#bootstrapp_icon_css_link")
bootstrapp_icon_css_link.value = `<link rel="stylesheet" href="https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css">`
let bootstrapp_icon_import_link = _("#bootstrapp_icon_import_link")
bootstrapp_icon_import_link.value = `@import url("https://cdn.jsdelivr.net/npm/bootstrap-icons@1.11.1/font/bootstrap-icons.css");`

function copy(copy_text_id) {
  let copy_text = _(copy_text_id);
  copy_text.select();
  document.execCommand("Copy");
}

function Bootstrapp_cdn() {
  let bootstrap_links = _("#bootstrap_links");
  bootstrap_links.style.alignItems = "normal"
  _("#Bootstrapp_component_link").style.display = "none"
  _("#copythebootlinkpage").style.display = "block"
  let Bootstrapp_cdner = _("#Bootstrapp_cdner");
  let Bootstrapp_component = _("#Bootstrapp_component")
  let Bootstrapp_icon = _("#Bootstrapp_icon")
  Bootstrapp_cdner.className = "active_bootstrapp_tab"
  Bootstrapp_icon.className = ""
  Bootstrapp_component.className = ""
}

function Bootstrapp_component() {
  let bootstrap_links = _("#bootstrap_links");
  bootstrap_links.style.alignItems = "center"
  _("#Bootstrapp_component_link").style.display = "block"
  _("#copythebootlinkpage").style.display = "none"
  let Bootstrapp_cdner = _("#Bootstrapp_cdner");
  let Bootstrapp_component = _("#Bootstrapp_component")
  let Bootstrapp_icon = _("#Bootstrapp_icon")
  Bootstrapp_cdner.className = ""
  Bootstrapp_icon.className = ""
  Bootstrapp_component.className = "active_bootstrapp_tab"
  _("#Bootstrapp_component_link").src = "https://getbootstrap.com/docs/5.1/components/accordion/"
}

function Bootstrapp_icon() {
  let bootstrap_links = _("#bootstrap_links");
  bootstrap_links.style.alignItems = "center"
  _("#Bootstrapp_component_link").style.display = "block"
  _("#copythebootlinkpage").style.display = "none"
  let Bootstrapp_cdner = _("#Bootstrapp_cdner");
  let Bootstrapp_component = _("#Bootstrapp_component")
  let Bootstrapp_icon = _("#Bootstrapp_icon")
  Bootstrapp_cdner.className = ""
  Bootstrapp_icon.className = "active_bootstrapp_tab"
  Bootstrapp_component.className = ""
  _("#Bootstrapp_component_link").src = "https://icons.getbootstrap.com/"
}

let bootstrap = _("#Bootstrapp");
let toogle_bootstrap_toolboxer = 1;

function toogle_bootstrap_toolbox() {
  if (toogle_bootstrap_toolboxer == 1) {
    bootstrap.style.display = "flex"
    toogle_bootstrap_toolboxer = 2;
  } else if (toogle_bootstrap_toolboxer == 2) {
    bootstrap.style.display = "none"
    toogle_bootstrap_toolboxer = 1;
  }
}

const pickerOpts = {
  types: [
    {
      description: 'Importable',
      accept: {
        'text/*': ['.html', '.htm', '.xml', '.txt']
      }
    },
  ],
  excludeAcceptAllOption: true,
  multiple: false
};

let fileHandle;

var loadFiler = async function (event) {
  // var frame = document.getElementById('openerframe');
  // frame.src = URL.createObjectURL(event.target.files[0]);
  // open file picker
  [fileHandle] = await window.showOpenFilePicker(pickerOpts);
  const fileData = await fileHandle.getFile();
  document.querySelector("#importer > .spinner-border").style.opacity = "1"
  document.querySelector("#importer > #importload").style.opacity = "1"
  document.querySelector("#importer").style.width = "100vw"
  document.querySelector("#importer").style.display = "flex"
    await editor.setValue(await fileData.text())
    document.querySelector("#save_locally").disabled = false
    setTimeout(() => {
      document.querySelector("#importer > .spinner-border").style.opacity = "0"
      document.querySelector("#importer > #importload").style.opacity = "0"
      setTimeout(() => {
        document.querySelector("#importer").style.width = "0vw"
        setTimeout(() => {
          document.querySelector("#importer").style.display = "none"
        }, 1000);
      }, 1000);
    },2000)
};

async function save_locally(){
  let stream = await fileHandle.createWritable();
  await stream.write(editor.getValue())
  await stream.close();
}

function importCodeFromServer(){
  let key = prompt("Enter 'Unique Key Code' Of The Project You Want To Import")
  if(key != null && key.trim() != ""){
    document.querySelector("#importer > .spinner-border").style.opacity = "1"
  document.querySelector("#importer > #importload").style.opacity = "1"
  document.querySelector("#importer").style.width = "100vw"
  document.querySelector("#importer").style.display = "flex"
    db.doc(`codes/${key}`).get().then(function (doc) {
      editor.setValue(doc.data().code)
      document.querySelector("#importer > .spinner-border").style.opacity = "0"
      document.querySelector("#importer > #importload").style.opacity = "0"
      setTimeout(() => {
        document.querySelector("#importer").style.width = "0vw"
        setTimeout(() => {
          document.querySelector("#importer").style.display = "none"
        }, 1000);
      }, 1000);
    })
    .catch(function (error) {
      document.querySelector("#importer > .spinner-border").style.opacity = "0"
      document.querySelector("#importer > #importload").innerText = `'${key}' Is Invalid Key`
      document.querySelector("#importer > #importload").style.opacity = "0"
      setTimeout(() => {
        document.querySelector("#importer").style.width = "0vw"
        setTimeout(() => {
          document.querySelector("#importer").style.display = "none"
          document.querySelector("#importer > #importload").innerText = `Importing`
        }, 1000);
      }, 1000);
    })
  }
}
let b_swicth = 1;

function s_block() {
  if (b_swicth == 1) {
    setTimeout(() => {
      document.querySelector("#dropletsforcode").style.display = "none"
    }, 200);
    document.querySelector("#editor").style.width = "100vw"
    b_swicth = 0;
  } else {
    document.querySelector("#dropletsforcode").style.display = "flex"
    document.querySelector("#editor").style.width = "80vw"
    b_swicth = 1;
  }
}
let ctype_postman = "json"
let indexpost = 1;

function hideparam() {
  document.querySelector("#postman_cparambox").style.display = "none";
  document.querySelector("#postman_jsonbox").style.display = "block";
  document.querySelector("#postman_fecthbox").style.display = "none";
  ctype_postman = "json"
}

function hidejson() {
  document.querySelector("#postman_cparambox").style.display = "block";
  document.querySelector("#postman_jsonbox").style.display = "none";
  document.querySelector("#postman_fecthbox").style.display = "none";
  ctype_postman = "param"
}

function hidefecth() {
  document.querySelector("#postman_cparambox").style.display = "none";
  document.querySelector("#postman_jsonbox").style.display = "none";
  document.querySelector("#postman_fecthbox").style.display = "block";
}

function addparam() {
  let param = document.createElement("div");
  param.classList.add("postman_param")
  param.innerHTML = `<div class="postmna_param">
                            <input class="postman_input postman_param_input postman_param_keys" id="postman_key${indexpost}" placeholder="Key ${indexpost}"/>
                            <input class="postman_input postman_param_input postman_param_values" id="postman_value${indexpost}" placeholder="Value ${indexpost}"/>
                            <button class="postman_cparamremover postman_button" onclick="deleteparam(event)">-</button>
                        </div>`
  document.querySelector("#postman_params").appendChild(param)
  indexpost++;
}
hideparam()

function deleteparam(event) {
  let elem = event.target
  elem.parentElement.remove()
}

function jsonify() {
  let data = {};
  for (i = 0; i < document.querySelectorAll(".postman_param_keys").length; i++) {
    if (document.querySelectorAll(".postman_param_keys")[i] != null) {
      let keys = document.querySelectorAll(".postman_param_keys")[i].value
      let values = document.querySelectorAll(".postman_param_values")[i].value
      data[keys] = values
    }
  }
  return (JSON.stringify(data));
}

function showresponse() {
  let selecter = document.querySelector("#postman_requesttype").value
  let url = document.querySelector("#postman_url").value
  if (selecter == "GET") {
    postman_res.setValue("Please Wait...")
    fetch(url, {
        method: 'GET',
      })
      .then(response => response.text())
      .then((text) => {
        let datad = JSON.parse(text)
        let adata = JSON.stringify(datad, null, 4);
        postman_res.setValue(adata)
        postman_fecth.setValue(`fetch("${url}", {
  method: 'GET',
})
.then(response => response.text())
.then((text) => {
  let data = JSON.parse(text)
});`);
      });
  } else if (selecter == "POST") {
    postman_res.setValue("Please Wait...")
    let data;

    if (ctype_postman == "json") {
      data = `${postman_json.getValue()}`;
    } else if (ctype_postman == "param") {
      data = jsonify()
    }

    fetch(url, {
        method: 'POST',
        body: data,
        headers: {
          "Content-type": "application/json; charset=UTF-8"
        }
      })
      .then(response => response.text())
      .then((text) => {
        let datad = JSON.parse(text)
        let adata = JSON.stringify(datad, null, 4);
        postman_res.setValue(adata)
        postman_fecth.setValue(`fetch("${url}", {
  method: 'POST',
  body: JSON.stringify(${data}),
  headers: {
    "Content-type": "application/json; charset=UTF-8"
  }
})
.then(response => response.text())
.then((text) => {
  let data = JSON.parse(text)
});`);
      });
  } else if (selecter == "PUT") {
    postman_res.setValue("Please Wait...")
    let data;

    if (ctype_postman == "json") {
      data = `${postman_json.getValue()}`;
    } else if (ctype_postman == "param") {
      data = jsonify()
    }

    fetch(url, {
        method: 'PUT',
        body: data,
        headers: {
          "Content-type": "application/json; charset=UTF-8"
        }
      })
      .then(response => response.text())
      .then((text) => {
        let datad = JSON.parse(text)
        let adata = JSON.stringify(datad, null, 4);
        postman_res.setValue(adata)
        postman_fecth.setValue(`fetch("${url}", {
  method: 'PUT',
  body: JSON.stringify(${data}),
  headers: {
    "Content-type": "application/json; charset=UTF-8"
  }
})
.then(response => response.text())
.then((text) => {
  let data = JSON.parse(text)
});`);
      });
  } else if (selecter == "PATCH") {
    postman_res.setValue("Please Wait...")
    let data;

    if (ctype_postman == "json") {
      data = `${postman_json.getValue()}`;
    } else if (ctype_postman == "param") {
      data = jsonify()
    }

    fetch(url, {
        method: 'PATCH',
        body: data,
        headers: {
          "Content-type": "application/json; charset=UTF-8"
        }
      })
      .then(response => response.text())
      .then((text) => {
        let datad = JSON.parse(text)
        let adata = JSON.stringify(datad, null, 4);
        postman_res.setValue(adata)
        postman_fecth.setValue(`fetch("${url}", {
  method: 'PATCH',
  body: JSON.stringify(${data}),
  headers: {
    "Content-type": "application/json; charset=UTF-8"
  }
})
.then(response => response.text())
.then((text) => {
  let data = JSON.parse(text)
});`);
      });
  } else if (selecter == "DELETE") {
    postman_res.setValue("Please Wait...")
    let data;

    if (ctype_postman == "json") {
      data = `${postman_json.getValue()}`;
    } else if (ctype_postman == "param") {
      data = jsonify()
    }

    fetch(url, {
        method: 'DELETE'
      })
      .then(response => response.text())
      .then((text) => {
        let datad = JSON.parse(text)
        let adata = JSON.stringify(datad, null, 4);
        postman_res.setValue(adata)
        postman_fecth.setValue(`fetch("${url}", {
  method: 'DELETE'
})
.then(response => response.text())
.then((text) => {
  let data = JSON.parse(text)
});`);
      });
  }
}
let post_switch = 1;

function s_post() {
  if (post_switch == 1) {
    document.querySelector("#postman").style.display = "block"
    post_switch = 0
  } else if (post_switch == 0) {
    document.querySelector("#postman").style.display = "none"
    post_switch = 1
  }
}
editor.setAutoScrollEditorIntoView(true);
// reference
let stopwatch = document.querySelector("#stopwatch");
let stopwatch_record_time = document.querySelector("#stopwatch_record_time");
let stopwatch_time = document.querySelector("#stopwatch_time")
let stopwatch_toggle = true;
let stop_loop;
function reset() {
  stopwatch_time.innerText = "0"
}

function start() {
  if(stop_loop == null){
    stop_loop = setInterval(() => {
      stopwatch_time.innerText = `${parseInt(stopwatch_time.innerText) + 1}`
    }, 1000)
    document.querySelector("#stop").addEventListener("click", function () {
      clearInterval(stop_loop)
      stop_loop = null
    })
    document.querySelector("#reset").addEventListener("click", function () {
      clearInterval(stop_loop)
      stop_loop = null
      reset()
    })
  }
}

function recordt() {
  stopwatch_record_time.innerHTML += `<div class="stopwatch_timestamp" ondblclick="removeme(event)">
            ${stopwatch_time.innerText}
        </div>`
}

function removeme(event) {
  event.target.remove()
}

function stop_s() {
  if (stopwatch_toggle == true) {
    stopwatch.style.display = "flex"
    stopwatch_toggle = false;
  } else if (stopwatch_toggle == false) {
    stopwatch.style.display = "none"
    stopwatch_toggle = true;
  }
}
let sn = 0

function swicth_notepad() {
  if (sn == 0) {
    document.querySelector("#notepad").style.display = "block"
    sn = 1;
  } else if (sn == 1) {
    document.querySelector("#notepad").style.display = "none"
    sn = 0;
  }
}

let ssp = 0

function swicth_scratchpad() {
  if (ssp == 0) {
    document.querySelector("#scratch_pad").style.display = "flex"
    ssp = 1;
  } else if (ssp == 1) {
    document.querySelector("#scratch_pad").style.display = "none"
    ssp = 0;
  }
}
canvas.height = ((78.396072 / 100) * window.innerHeight);
canvas.width = window.innerWidth;

canvas.onmousedown = () => {
  ctx.beginPath()
  canvas.onmousemove = (event) => {
    ctx.lineWidth = l_w;
    ctx.strokeStyle = s_s;
    ctx.lineCap = "round";
    ctx.lineTo(event.clientX - canvas.offsetLeft - borderwidth, event.clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
    ctx.stroke()
    ctx.moveTo(event.clientX - canvas.offsetLeft - borderwidth, event.clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
  }
}

canvas.onclick = (event) => {
  ctx.beginPath()
  ctx.lineWidth = l_w;
  ctx.strokeStyle = s_s;
  ctx.lineCap = "round";
  ctx.lineTo(event.clientX - canvas.offsetLeft - borderwidth, event.clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
  ctx.stroke()
  ctx.moveTo(event.clientX - canvas.offsetLeft - borderwidth, event.clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
}

canvas.onmouseup = () => {
  canvas.onmousemove = null;
}

canvas.addEventListener("touchstart", () => {
  ctx.beginPath()
  canvas.addEventListener("touchmove", (event) => {
    ctx.lineWidth = l_w;
    ctx.strokeStyle = s_s;
    ctx.lineCap = "round";
    ctx.lineTo(event.changedTouches[0].clientX - canvas.offsetLeft - borderwidth, event.changedTouches[0].clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
    ctx.stroke()
    ctx.moveTo(event.changedTouches[0].clientX - canvas.offsetLeft - borderwidth, event.changedTouches[0].clientY - canvas.offsetTop - (parseInt(getComputedStyle(document.querySelector("#canvas_header"), null).height)))
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
  }, false)
}, false)

window.addEventListener("touchstart", function(){
  window.addEventListener("touchmove", function(){
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
  })
  window.addEventListener("touchsend", function(){
    window.addEventListener("touchend", () => {
      return (null);
    }, false)
    window.addEventListener("touchmove", () => {
      return (null);
    }, false)
  })
})

canvas.addEventListener("touchend", () => {
  canvas.addEventListener("touchmove", () => {
    return (null);
  }, false)
}, false)

function changeprevierwidth(some) {
  let prev = document.querySelector("#width_previewer")
  prev.style.width = `${some}px`
  prev.style.height = `${some}px`
  prev.style.display = "block"
  prev.style.opacity = "1";
  is_interacted = true;
}

setInterval(() => {
  let prev = document.querySelector("#width_previewer")
  if (is_interacted == false) {
    prev.style.opacity = "0";
    setTimeout(() => {
      prev.style.display = "none"
    }, 500)
  } else if (is_interacted == true) {
    prev.style.display = "block"
    prev.style.opacity = "1";
  }
}, 1000)

function updateCanvasSize() {
  let temp = ctx.getImageData(0, 0, canvas.width, canvas.height)
  canvas.height = ((78.396072 / 100) * window.innerHeight);
  canvas.width = window.innerWidth;
  ctx.putImageData(temp, 0, 0)
}
window.onresize = updateCanvasSize;

let editor_tool_s = true;

function editor_tool_switch() {
  if (editor_tool_s == true) {
    document.querySelector("#editor_tools").style.display = "flex"
    setTimeout(() => {
      document.querySelector("#editor_tools").style.opacity = "1";
    }, 0)
    document.querySelector("#dropdown_more_s").style.transform = "rotate(180deg)"
    editor_tool_s = false;
  } else if (editor_tool_s == false) {
    document.querySelector("#editor_tools").style.opacity = "0";
    setTimeout(() => {
      document.querySelector("#editor_tools").style.display = "none";
      editor_tool_s = true
    }, 250)
    document.querySelector("#dropdown_more_s").style.transform = "rotate(0deg)"
    editor_tool_s = true;
  }
}

window.onkeyup = (e) => {
  if((e.ctrlKey || e.metaKey) && (e.key == "B" || e.key == "b")){
    e.preventDefault();
    s_block()
    document.querySelector("#drop_s").classList.toggle("highlight_active")
  }
  if((e.ctrlKey || e.metaKey) && (e.key == "q" || e.key == "Q")){
    e.preventDefault();
    run()
    document.querySelector("#run").classList.toggle("highlight_active")
  }
}

function isHexColor(val) {
  var re = /#([0-9A-F]{3}){1,2}/ig;

  if (re.test(val)) {
      return true
  } else {
      return false
  }
}

function convertColor(hexa) {
  let chunks = [];
  let tmp, i;
  hexa = hexa.substr(1); // remove the pound
  if (hexa.length === 3 || hexa.length === 4) {
      tmp = hexa.split("");
      for (i = 0; i < 3; i++) {
          chunks.push(parseInt(tmp[i] + "" + tmp[i], 16));
      }
  } else if (hexa.length === 6 || hexa.length === 8) {
      tmp = hexa.match(/.{2}/g);
      for (i = 0; i < 3; i++) {
          chunks.push(parseInt(tmp[i], 16));
      }
  }
  let num = 0
  chunks.forEach((element) => {
      num += parseInt(element)
  })
  return num
}

function colourNameToHex(colour) {
  var colours = {
      "aliceblue": "#f0f8ff",
      "antiquewhite": "#faebd7",
      "aqua": "#00ffff",
      "aquamarine": "#7fffd4",
      "azure": "#f0ffff",
      "beige": "#f5f5dc",
      "bisque": "#ffe4c4",
      "black": "#000000",
      "blanchedalmond": "#ffebcd",
      "blue": "#0000ff",
      "blueviolet": "#8a2be2",
      "brown": "#a52a2a",
      "burlywood": "#deb887",
      "cadetblue": "#5f9ea0",
      "chartreuse": "#7fff00",
      "chocolate": "#d2691e",
      "coral": "#ff7f50",
      "cornflowerblue": "#6495ed",
      "cornsilk": "#fff8dc",
      "crimson": "#dc143c",
      "cyan": "#00ffff",
      "darkblue": "#00008b",
      "darkcyan": "#008b8b",
      "darkgoldenrod": "#b8860b",
      "darkgray": "#a9a9a9",
      "darkgreen": "#006400",
      "darkkhaki": "#bdb76b",
      "darkmagenta": "#8b008b",
      "darkolivegreen": "#556b2f",
      "darkorange": "#ff8c00",
      "darkorchid": "#9932cc",
      "darkred": "#8b0000",
      "darksalmon": "#e9967a",
      "darkseagreen": "#8fbc8f",
      "darkslateblue": "#483d8b",
      "darkslategray": "#2f4f4f",
      "darkturquoise": "#00ced1",
      "darkviolet": "#9400d3",
      "deeppink": "#ff1493",
      "deepskyblue": "#00bfff",
      "dimgray": "#696969",
      "dodgerblue": "#1e90ff",
      "firebrick": "#b22222",
      "floralwhite": "#fffaf0",
      "forestgreen": "#228b22",
      "fuchsia": "#ff00ff",
      "gainsboro": "#dcdcdc",
      "ghostwhite": "#f8f8ff",
      "gold": "#ffd700",
      "goldenrod": "#daa520",
      "gray": "#808080",
      "green": "#008000",
      "greenyellow": "#adff2f",
      "honeydew": "#f0fff0",
      "hotpink": "#ff69b4",
      "indianred ": "#cd5c5c",
      "indigo": "#4b0082",
      "ivory": "#fffff0",
      "khaki": "#f0e68c",
      "lavender": "#e6e6fa",
      "lavenderblush": "#fff0f5",
      "lawngreen": "#7cfc00",
      "lemonchiffon": "#fffacd",
      "lightblue": "#add8e6",
      "lightcoral": "#f08080",
      "lightcyan": "#e0ffff",
      "lightgoldenrodyellow": "#fafad2",
      "lightgrey": "#d3d3d3",
      "lightgreen": "#90ee90",
      "lightpink": "#ffb6c1",
      "lightsalmon": "#ffa07a",
      "lightseagreen": "#20b2aa",
      "lightskyblue": "#87cefa",
      "lightslategray": "#778899",
      "lightsteelblue": "#b0c4de",
      "lightyellow": "#ffffe0",
      "lime": "#00ff00",
      "limegreen": "#32cd32",
      "linen": "#faf0e6",
      "magenta": "#ff00ff",
      "maroon": "#800000",
      "mediumaquamarine": "#66cdaa",
      "mediumblue": "#0000cd",
      "mediumorchid": "#ba55d3",
      "mediumpurple": "#9370d8",
      "mediumseagreen": "#3cb371",
      "mediumslateblue": "#7b68ee",
      "mediumspringgreen": "#00fa9a",
      "mediumturquoise": "#48d1cc",
      "mediumvioletred": "#c71585",
      "midnightblue": "#191970",
      "mintcream": "#f5fffa",
      "mistyrose": "#ffe4e1",
      "moccasin": "#ffe4b5",
      "navajowhite": "#ffdead",
      "navy": "#000080",
      "oldlace": "#fdf5e6",
      "olive": "#808000",
      "olivedrab": "#6b8e23",
      "orange": "#ffa500",
      "orangered": "#ff4500",
      "orchid": "#da70d6",
      "palegoldenrod": "#eee8aa",
      "palegreen": "#98fb98",
      "paleturquoise": "#afeeee",
      "palevioletred": "#d87093",
      "papayawhip": "#ffefd5",
      "peachpuff": "#ffdab9",
      "peru": "#cd853f",
      "pink": "#ffc0cb",
      "plum": "#dda0dd",
      "powderblue": "#b0e0e6",
      "purple": "#800080",
      "rebeccapurple": "#663399",
      "red": "#ff0000",
      "rosybrown": "#bc8f8f",
      "royalblue": "#4169e1",
      "saddlebrown": "#8b4513",
      "salmon": "#fa8072",
      "sandybrown": "#f4a460",
      "seagreen": "#2e8b57",
      "seashell": "#fff5ee",
      "sienna": "#a0522d",
      "silver": "#c0c0c0",
      "skyblue": "#87ceeb",
      "slateblue": "#6a5acd",
      "slategray": "#708090",
      "snow": "#fffafa",
      "springgreen": "#00ff7f",
      "steelblue": "#4682b4",
      "tan": "#d2b48c",
      "teal": "#008080",
      "thistle": "#d8bfd8",
      "tomato": "#ff6347",
      "turquoise": "#40e0d0",
      "violet": "#ee82ee",
      "wheat": "#f5deb3",
      "white": "#ffffff",
      "whitesmoke": "#f5f5f5",
      "yellow": "#ffff00",
      "yellowgreen": "#9acd32"
  };

  if (colours[colour.toLowerCase()] != 'undefined') {
      return colours[colour.toLowerCase()];
  }

  return "#000000";
}

setInterval(() => {
  for (elem of document.querySelectorAll(".ace_color")) {
      let color = elem.innerText;
      let txt_color = convertColor(colourNameToHex(color)) >= convertColor("#ffff00") ? "#000000" :
          "#ffffff";
      elem.style.color = txt_color
      elem.style.background = color
  }
  for (elem of document.querySelectorAll(".ace_numeric")) {
      let color = elem.innerText;
      let txt_color = convertColor(color) >= convertColor("#ffff00") ? "#000000" :
          "#ffffff";
      if (isHexColor(color)) {
          elem.style.color = txt_color
          elem.style.background = color
      }
  }
}, 100);

window.onmousedown = () => {
  window.onmousemove = () => {
    document.querySelector("#code_frame_height").style.width = `calc(${window.getComputedStyle(document.querySelector("#code_frame_container")).height} - 21px)`
    document.querySelector("#code_frame_height").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).height) - 17
    document.querySelector("#code_frame_width").value = parseInt(window.getComputedStyle(document.querySelector("#code_frame_container")).width) - 17
  }
  window.onmouseup = () => {
    window.onmouseup = null
    window.onmousemove = null
  }
}

function getDomPath(el) {
  var stack = [];
  while ( el.parentNode != null ) {
    var sibCount = 0;
    var sibIndex = 0;
    for ( var i = 0; i < el.parentNode.childNodes.length; i++ ) {
      var sib = el.parentNode.childNodes[i];
      if ( sib.nodeName == el.nodeName ) {
        if ( sib === el ) {
          sibIndex = sibCount;
        }
        sibCount++;
      }
    }
    if ( el.hasAttribute('id') && el.id != '' ) {
      stack.unshift(el.nodeName.toLowerCase() + '#' + el.id);
    } else if ( sibCount > 1 ) {
      stack.unshift(el.nodeName.toLowerCase() + ':nth-child(' + (sibIndex + 1) +')');
    } else {
      stack.unshift(el.nodeName.toLowerCase());
    }
    el = el.parentNode;
  }

  return stack.join(' > ');
}

function camelCaseToHyphen(str){
    return str.replace( /([A-Z])/g, "-$1" ).toLowerCase()
}

function cssChange(event){
  let value = event.target.value
  let prop = event.target.parentElement.querySelector(".geteditinfo_element_text").innerText
  let changer = document.querySelector("#code_frame").contentWindow.document.querySelector(event.target.parentElement.parentElement.parentElement.dataset.path)
  changer.style.setProperty(prop,value)
}

function textInChange(event,boolean) {
  let value = event.target.value
  let changer = document.querySelector("#code_frame").contentWindow.document.querySelector(event.target.parentElement.parentElement.dataset.path)
  let html = event.target.parentElement.parentElement.querySelector("[data-html]")
  let text = event.target.parentElement.parentElement.querySelector("[data-text]")
  if(boolean){
    changer.innerHTML = value
    text.value = changer.textContent
  }
  else{
    changer.innerText = value
    html.value = changer.innerHTML
  }
}

function searchCss(event){
  let subcontainers = event.target.parentElement.querySelectorAll(".geteditinfo_element_subcontainer")
  for(element of subcontainers){
    if(element.querySelector(".geteditinfo_element_text").innerText.includes(event.target.value)){
      element.style.display = "flex"
    }
    else{
      element.style.display = "none"
    }
  }
}

function elementConstructor(element){

  function classHtml(array){
    let string = ""
    for(i = 0; i < array.length; i++){
      string += `<div class="geteditinfo_element_subcontainer">
      <span class="geteditinfo_element_text">${array[i]}</span>
  </div>`
    }
    return string
  }

  function styleHtml(element){
    let string = "";
    for(ele in Object.keys(element.style)){
        let prop = Object.keys(element.style)[ele]
        let value = document.querySelector("#code_frame").contentWindow.getComputedStyle(element)[prop]
        string += `<div class="geteditinfo_element_subcontainer">
        <span class="geteditinfo_element_text">${camelCaseToHyphen(prop)}</span>:
        <input class="geteditinfo_element_input" placeholder="Value" value="${value}" oninput="cssChange(event)">;
    </div>`
    }
    return string
  }

  return `<details class="geteditinfo_element" data-path="${getDomPath(element)}">
  <summary class="geteditinfo_element_tagname">${element.tagName.toUpperCase()[0] + element.tagName.toLowerCase().slice(1)} <span class="geteditinfo_element_text" style="font-size:2vh;flex:1 1 0%; margin-left:1vh; align-self:flex-end;">${MinimizeText(getDomPath(element),30)}</span><span class="material-icons">arrow_drop_down
  </span></summary>
  <div class="geteditinfo_element_container">
      <div class="geteditinfo_element_header" style="font-family: monospace;">${getDomPath(element)}</div>
  </div>
  <div class="geteditinfo_element_container">
      <div class="geteditinfo_element_header" style="font-family: monospace;">document.querySelector("${getDomPath(element)}")</div>
  </div>
  ${element.hasAttribute("id") ? `<div class="geteditinfo_element_container">
      <div class="geteditinfo_element_header">Id - ${element.id}</div>
  </div>` : ""}
  ${element.hasAttribute("class") ? `<details class="geteditinfo_element_container">
      <summary class="geteditinfo_element_option_default">Classes - ${element.classList.length} <span class="material-icons">arrow_drop_down
      </span></summary>
      ${classHtml(element.classList)}
  </details>` : ""}
  <div class="geteditinfo_element_container">
      <div class="geteditinfo_element_header">innerHTML</div>
      <textarea class="geteditinfo_element_textarea" autocomplete="off" autocapitalize="off" data-html oninput="textInChange(event,true)">${element.innerHTML.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim()}</textarea>
  </div>
  <div class="geteditinfo_element_container">
      <div class="geteditinfo_element_header">innerText</div>
      <textarea class="geteditinfo_element_textarea" autocomplete="off" autocapitalize="off" data-text oninput="textInChange(event,false)">${element.innerText.replace(/</g, "&lt;").replace(/>/g, "&gt;").trim()}</textarea>
  </div>
  <details class="geteditinfo_element_container">
      <summary class="geteditinfo_element_option_default">Css <span class="material-icons">arrow_drop_down
      </span></summary>
      <input class="geteditinfo_element_input" style=" margin:1vh 0 0 0;" placeholder="Search Property" oninput="searchCss(event)">
      ${styleHtml(element)}
  </details>
</details>`
}

async function querySearch() {
  let text = document.querySelector("#geteditinfo_query_input").value
  if(text.trim() != ""){
    try{
      document.querySelector("#geteditinfo_elements").innerHTML = ""
      let element = document.querySelector("#code_frame").contentWindow.document.querySelectorAll(text)
      for(elem of element){
        document.querySelector("#geteditinfo_elements").innerHTML += await elementConstructor(elem)
      }
    }
    catch(e){
      document.querySelector("#geteditinfo_elements").innerHTML = ""
      alert("Invalid Query Selector")
    }
  }
  else{
    document.querySelector("#geteditinfo_elements").innerHTML = ""
    alert("Please Enter A Query Selector")
  }
}

const renderer = new marked.Renderer();
renderer.heading = (text, level) => `<h${level}>${text}</h${level}>`;
renderer.code = (code, infostring) => `<p class="codehead">${infostring === null ||  infostring === undefined? "" : infostring}</p><pre class="language-${infostring}"><code class="language-${infostring}" data-prismjs-copy="Copy">${code.replace(/</g,"&lt;").replace(/>/g,"&gt;")}</code></pre>`;
renderer.image = (href, title, text) => `<img ${text != null ? `alt="${text}"` : ""} ${href != null ? `src="${href}"` : ""} ${title != null ? title[0] == ":" ? `style="${title.slice(1)}"` : `title="${title}"` : ""}>`;
marked.setOptions({renderer});
marked.use({
  pedantic: false,
  gfm: true,
  breaks: false,
  sanitize: false,
  smartLists: true,
  smartypants: true,
  xhtml: false
});

window.Prism = window.Prism || {};
Prism.manual = true;
function showMarkdownOutput(){
	document.querySelector("#markdown_preview").innerHTML = 	DOMPurify.sanitize(marked.parse(notepad.getValue()));
  setTimeout(() => {
    for(a of document.querySelectorAll("a")){
      a.target = "_blank"
    }
  },1000)
	Prism.highlightAllUnder(document.querySelector("#markdown_preview"))
}

function openappwindow(){
  let projcode = ""
  let projects = JSON.parse(localStorage.getItem("projects"));
  for(let i = 0; i < projects.length; i++){
      if(projects[i][0] == projname){
          projcode = projects[i][4]
      }
  }
  let ratio = window.innerWidth/window.innerHeight
  window.open(`https://sxl.netlify.app?n=${projcode}`, null, `height=500,width=${500*ratio},location=no`)
}

function authorAllow(){
    let projcode = ""
    let projects = JSON.parse(localStorage.getItem("projects"));
    for(let i = 0; i < projects.length; i++){
        if(projects[i][0] == projname){
            projcode = projects[i][4]
        }
    }
    db.doc("codes/"+projcode).get().then(function (doc) {
        if(doc.data().author == auth.currentUser.email){
          
        }
        else{
          document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Sign In With "${doc.data().author}" To Edit "${projname}"</div>`
        }
    })
    .catch(function (error) {

    })
}

function deploy() {
  let projcode = ""
    let projects = JSON.parse(localStorage.getItem("projects"));
    for(let i = 0; i < projects.length; i++){
        if(projects[i][0] == projname){
            projcode = projects[i][4]
        }
    }
    db.doc("codes/"+projcode).get().then(function (doc) {
        if(doc.data().author == auth.currentUser.email){
          if(confirm("Are You Sure You Want To Save & Deploy This Project")){
            save()
            let projects = JSON.parse(localStorage.getItem("projects"));
            for(let i = 0; i < projects.length; i++){
                if(projects[i][0] == projname){
                    db
                        .doc(`codes/${projects[i][4]}`)
                        .update({
                            code:`${projects[i][1]}`,
                            note:`${projects[i][2]}`
                        })
                        .then(function (doc) {
                        })
                        .catch(function (error) {
                        })
                }
            }
        }
      
        
        }
        else{
            alert(`Sign In With "${doc.data().author}" To Deploy "${projname}"`)
        }
    })
    .catch(function (error) {

    })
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
      loadnote()
      loadcode()
      s_block()
      loadsketch()
      authorAllow()
      showMarkdownOutput()
      let projects = JSON.parse(localStorage.getItem("projects"))
      for (let i = 0; i < projects.length; i++) {
        if (projects[i][0] == projname) {
          document.querySelector("#doc_link").value = `https://sxl.netlify.app?n=${projects[i][4]}`;
        }
      }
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
//   if(firebase.auth().currentUser === null){
      
//   }else{
//     var interval = setInterval(() => {
//       if(localStorage.getItem("authorizsed") == "false"){
//         document.body.innerHTML = `<div style="position:absolute; top:0; left:0; width:100vw; height:100vh; display:grid; place-items:center; background:#212121; color:white; font-family:'Segoe UI'; font-weight:500; font-size:2.5rem;">Please Sign In</div>`
//         alert("Please Sign In")
//         window.open("index.html","_blank")
//         clearInterval(interval)
//       }
//     },100)
//   }
// });

window.onload = () => {
  document.querySelector(".gsc-search-button").onclick = () => {
    setTimeout(() => {
      for(a of document.querySelectorAll("a")){
        a.target = "_blank"
      }
    },1000)
  }
}


window.addEventListener("beforeunload", function (e) {
  var confirmationMessage = "Your App Code May Not Be Saved";

  (e || window.event).returnValue = confirmationMessage; //Gecko + IE
  return confirmationMessage;                            //Webkit, Safari, Chrome
});
for(e of document.querySelectorAll("#editor_tools > button:not(#theme_s), #rundiv > button")){
  e.classList.add("highlightables")
}
let option_buttons = document.querySelectorAll(".highlightables");
for(let i = 0; i < option_buttons.length ; i++){
  option_buttons[i].addEventListener("click", () => option_buttons[i].classList.toggle("highlight_active"))
}