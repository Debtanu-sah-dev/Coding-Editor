function comp(){
    Nav(["activated_link", "", "",""])
    Footer()
    VanillaTilt.init(document.querySelectorAll(".section2"), {
        max: 15,
        speed: 1000
    });
    VanillaTilt.init(document.querySelectorAll(".credit"), {
        max: 15,
        speed: 1000,
        scale: 1.2,
        glare: true,
        "max-glare": 1
    });
    let links = ["https://getbootstrap.com/",
                 "https://simonwep.github.io/pickr/",
                 "https://cse.google.co.in/cse/all",
                 "https://ace.c9.io/",
                 "https://firebase.google.com/",
                 "https://fonts.google.com/",
                 "https://fonts.google.com/icons",
                 "https://micku7zu.github.io/vanilla-tilt.js/",
                 "https://animate.style/",
    ]
    
    function openURL(url) {
        let a = document.createElement("a")
        a.href = url
        a.target = "_blank"
        a.click()
    }
    
    links.forEach((element, index) => {
        document.querySelectorAll(".credit")[index].addEventListener("click", function(){openURL(element)})
    })
}


