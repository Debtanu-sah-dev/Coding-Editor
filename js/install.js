function comp(){
    Nav(["", "activated_link", "", ""])
    Footer()
    VanillaTilt.init(document.querySelectorAll("[data-tilt]"), {
        max: 15,
        speed: 1000
    });
}