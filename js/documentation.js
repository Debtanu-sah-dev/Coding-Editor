function comp(){
    Nav(["", "" , "", "activated_link"])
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

let documentation = [
    {
        name:"Get Started",
        markdown:`# Get Started With ![Coding Editor](image/Coding%20editor.png ": width:8vh;") **Coding Editor**
------------------------------------
### Features
* **Custom Code Control**
* **Local And Online Code Saving Compatabilty**
* **\`Exports\` And \`Import\` Feature**
    * **Import From Server With Unique Project Key \`ID\`**
* **Projects Page For Online Code Presence Control**
* **Default Code Storage Online**
* **5 Code Editor \`Themes\`**
* **Code Blocks Supporting \`HTML\` \`CSS\` \`JS\` Languages**
* **Markdown Editor In-Built**
* **Sketch Pad For Interactive Idea Visualization**
* **In-Built Timer**
* **In-Built Web Browser And Search Bar So You Can Solve Your Querys Easily**
* **In-Built Api Handeler \`Postman\` Supporting \`GET\` \`POST\` \`PUT\` \`PATCH\` \`DELETE\`**
* **Js Playground In-Built**
* **Temporary \`File\` Upload Panel**
* **Bootstrap Navigator And Cdn Imports Panel**
* **In-Built \`Color Picker\`**
* **Devtools In Preview Mode**
    * **Element Search Panel**
    * **\`Css\` Code Panel**
    * **Browser Mode**
    * **Preview Size \`Resizer\`**
* **Documentation For Help Purposes**
* **Update Log**
* **System App Install \`Pwa\` Support With Guide**
* **And Much More ...**
-----------------------

### **Coding Editor**

![Code Editor](image/editor.png ": width:100%; border-radius:2vh;")

You Can See The Layout Is Very Simple The Editor Theme Of The Dark Mode Is Inspired By \`Monokai\` or \`Okiadia\` and Dark Mode Is \`Prefered\`
The Editor We Use Is Ace Cloud9 Editor Which Is Kind Of Old Looking But Coding Editor Has Changed It So Much It Gives A Blazing Coding \`Experience\`
We Have Improved The Color Part By Highlighting The Color Behind The Text Making The Auto Compeletion Panel More Futurastic\

### **Projects Page**

![Code Editor](image/projects%20page.png ": width:100%; border-radius:2vh;")

Projects Page Is Like A \`File Explorer\` Where You Can Store Unlimited Projects Which In Background Is Saved In Your Computer Which Makes Your Projects Secured And Private You Can Any Time \`Delete\` \`Dupilicate\` \`Rename\` \`Edit\` Etc ... Your Projects With One Click.Here You Can Also Install Our Whole App As A Desktop Program.`
    }
]

let exeObj = documentation[parseInt(new URLSearchParams(location.search).get("t") || "0")]

window.Prism = window.Prism || {};
Prism.manual = true;
function showMarkdownOutput(){
	document.querySelector("#markdown_preview").innerHTML = DOMPurify.sanitize(marked.parse(exeObj.markdown));
  setTimeout(() => {
    for(a of document.querySelectorAll("#markdown_preview a")){
      a.target = "_blank"
    }
  },1000)
	Prism.highlightAllUnder(document.querySelector("#markdown_preview"))
}

let optionHtml = documentation.reduce((accumilator,current,currentIndex) => {
  return accumilator + `<li class="documentation_navigation_link_container"><a href="documentation.html?t=${currentIndex}">${currentIndex+1}. ${current.name}</a></li>`
}, "")

document.querySelector("#documentation_navigator").innerHTML = optionHtml

showMarkdownOutput()