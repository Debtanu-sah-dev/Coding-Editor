db.collection("codes").onSnapshot((doc) => {
    document.querySelector("#loadering > #loader").style.opacity = "0"
    document.querySelector("#loadering > #loader_header").style.opacity = "0"
    setTimeout(() => {
        document.querySelector("#loadering").style.width = "0vw"
        setTimeout(() => {
            document.querySelector("#loadering").style.display = "none"
        }, 1000);
    }, 1000);
});