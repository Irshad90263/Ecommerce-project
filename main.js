let isOpen = false;
let hamberger = document.getElementById("ham");

let main = document.getElementById("main");
let footer = document.getElementById("footer");

function hamToggle() {
    isOpen = !isOpen;
    searchBtn.style.display = "none"
    isOpenSerach=false
    if (isOpen) {
        hamberger.style.display = "block"
    }
    else {
        hamberger.style.display = "none"
    }
}
hamberger.addEventListener("click", () => {
    hamberger.style.display = "none";
    searchBtn.style.display = "none";
    isOpen = false
    isOpenSerach=false
});
main.addEventListener("click", () => {
    hamberger.style.display = "none";
    searchBtn.style.display = "none";
    isOpen = false
    isOpenSerach=false
});
footer.addEventListener("click", () => {
    hamberger.style.display = "none";
    searchBtn.style.display = "none";
    isOpen = false
    isOpenSerach=false
});




// for search btn

let isOpenSerach=false
let searchBtn = document.getElementById("search-btn");
function toggleSearchBtn() {
    isOpenSerach = !isOpenSerach;
    hamberger.style.display = "none"
    isOpen=false
    if (isOpenSerach) {
        searchBtn.style.display = "block"
    }
    else {
        searchBtn.style.display = "none"

    }
}



// nav active class 

let home=document.getElementById("home");
let shop=document.getElementById("shop");
let contact=document.getElementById("contact");


function ActiveHome(){
        home.className="link link-active";
        shop.className="link";
        contact.className="link";
}

function ActiveShop(){
        shop.className="link link-active";
        home.className="link";
        contact.className="link";
}

function ActiveContact(){
        contact.className="link link-active";
        shop.className="link";
        home.className="link";
}