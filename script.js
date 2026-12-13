var cards = document.getElementsByClassName("card");
var links = document.querySelectorAll(".links a");
var popup = document.getElementById("popup");
var listBtn = document.getElementById("listBtn");
var myList = JSON.parse(localStorage.getItem("myList")) || [];
var page = "home";
var movieName = "";

function openPopup(name) {
    movieName = name;
    document.getElementById("popupTitle").innerText = name;
    document.getElementById("status").innerText = "";
    changeButton();
    popup.showModal();
}

function changeButton() {
    if (myList.includes(movieName)) {
        listBtn.innerText = "Remove from My List";
    } else {
        listBtn.innerText = "Add to My List";
    }
}

function showPage() {
    var count = 0;
    for (var i = 0; i < cards.length; i++) {
        if (page != "list" || myList.includes(cards[i].getAttribute("data-name"))) {
            cards[i].style.display = "flex";
            count++;
        } else {
            cards[i].style.display = "none";
        }
    }
    document.getElementById("movies").hidden = page == "series";
    document.getElementById("series").hidden = page == "movies";
    document.getElementById("empty").hidden = !(page == "list" && count == 0);
}

for (let i = 0; i < cards.length; i++) {
    cards[i].setAttribute("data-name", cards[i].innerText);
    cards[i].onclick = function () {
        openPopup(cards[i].getAttribute("data-name"));
    };
}

for (let i = 0; i < links.length; i++) {
    links[i].onclick = function (event) {
        event.preventDefault();
        page = links[i].getAttribute("data-view");
        showPage();
    };
}

listBtn.onclick = function () {
    if (myList.includes(movieName)) {
        myList.splice(myList.indexOf(movieName), 1);
    } else {
        myList.push(movieName);
    }
    localStorage.setItem("myList", JSON.stringify(myList));
    changeButton();
    showPage();
};

document.getElementById("playBtn").onclick = function () {
    document.getElementById("status").innerText = "Playing demo preview...";
};

document.getElementById("closeBtn").onclick = function () {
    popup.close();
};

document.querySelector(".play").onclick = function () {
    openPopup(cards[0].getAttribute("data-name"));
    document.getElementById("status").innerText = "Playing demo preview...";
};
