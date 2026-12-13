var popup = document.createElement("dialog");
popup.innerHTML = '<h2></h2><p></p><button>▶ Play</button> <button>Watch Trailer</button> <button>Close</button>';
document.body.appendChild(popup);

var title = popup.querySelector("h2");
var message = popup.querySelector("p");
var buttons = popup.querySelectorAll("button");
var cards = document.querySelectorAll(".card");

for (var i = 0; i < cards.length; i++) {
    cards[i].onclick = function () {
        title.innerText = this.innerText;
        message.innerText = "";
        popup.showModal();
    };
}

buttons[0].onclick = function () {
    message.innerText = "Playing demo preview...";
};

buttons[1].onclick = function () {
    window.open("https://www.youtube.com/results?search_query=" + title.innerText + " trailer");
};

buttons[2].onclick = function () {
    popup.close();
};
