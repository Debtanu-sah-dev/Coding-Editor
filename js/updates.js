function comp(){
    Nav(["", "", "activated_link",""])
    Footer()
}

let updates = [
    {
        title:"Coding Editor v1.0",
        desc:`Only One Code Is Only Saved In Browser with only few feature`,
        time: "May 19, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.1",
        desc:`Only One Code Is Only Saved In Browser with more feature like botstrapp support`,
        time: "May 31, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.2",
        desc:`Added Import Feature And Web Better Browser Compatibilty`,
        time: "June 21, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.3",
        desc:`Added Code Blocks, Postman and A Advance UI`,
        time: "Jul 19, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.4",
        desc:`Multi Project Web Saving With Projects Page Customly`,
        time: "Sept 14, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.5",
        desc:`Added Home Page With Ui Management`,
        time: "Oct 28, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.6",
        desc:`Added PWA Of The Entire App`,
        time: "Nov 17, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.7",
        desc:`Added Devtools To Code Editor`,
        time: "Dec 25, 2021",
        status:"old"
    },
    {
        title:"Coding Editor v1.8",
        desc:`Added Deploy Hosting, Now To Code You Need Google accout (ie. xyz@gmail.com)`,
        time: "Jan 04, 2022",
        status:"old"
    },
    {
        title:"Coding Editor v1.9",
        desc:`Updated Project,Home,Installation Page With Good Ui (Glassmorphism)`,
        time: "Jan 18, 2022",
        status:"old"
    },
    {
        title:"Coding Editor v2.0",
        desc:`Added Update Log Page`,
        time: "Feb 11, 2022",
        status:"old"
    },
    {
        title:"Coding Editor v2.1 - Current",
        desc:`Embed Code Snippets`,
        time: "Feb 13, 2022",
        status:"new"
    },
    {
        title:"Coding Editor v2.2 - Upcoming",
        desc:`Profiles Page`,
        time: "Started Development",
        status:"upcoming"
    },
    {
        title:"Coding Editor v2.3 - Upcoming",
        desc:`View Some Random Codes`,
        time: "Unrealeased",
        status:"upcoming"
    },
    {
        title:"Coding Editor v2.4 - Upcoming",
        desc:`An Option In Profile Page To See The Code`,
        time: "Unrealeased",
        status:"upcoming"
    }
]

for (const i of updates.reverse()) {
    document.body.innerHTML += `<div class="update_panel ${i.status}_parent">
    <img src="image/updates/${i.status}.svg" class="update_img" draggable="false">
    <div class="header">${i.title}</div>
    <div class="description">${i.desc}</div>
    <div class="date">${i.time}</div>
</div>`
}

function every(){
    for (const e of document.querySelectorAll(".update_panel")) {
        e.style.display = "flex"
    }
}

function upcoming(){
    for (const e of document.querySelectorAll(`.upcoming_parent`)) {
        e.style.display = "flex"
    }
    for (const e of document.querySelectorAll(`.new_parent`)) {
        e.style.display = "none"
    }
    for (const e of document.querySelectorAll(`.old_parent`)) {
        e.style.display = "none"
    }

    adjustFooter()
}

function current(){
    for (const e of document.querySelectorAll(`.upcoming_parent`)) {
        e.style.display = "none"
    }
    for (const e of document.querySelectorAll(`.new_parent`)) {
        e.style.display = "flex"
    }
    for (const e of document.querySelectorAll(`.old_parent`)) {
        e.style.display = "none"
    }

    adjustFooter()
}

function old(){
    for (const e of document.querySelectorAll(`.upcoming_parent`)) {
        e.style.display = "none"
    }
    for (const e of document.querySelectorAll(`.new_parent`)) {
        e.style.display = "none"
    }
    for (const e of document.querySelectorAll(`.old_parent`)) {
        e.style.display = "flex"
    }

    adjustFooter()
}
