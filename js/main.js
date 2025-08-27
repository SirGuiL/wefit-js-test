const menu = document.querySelector(".btn-group-vertical");
const header = document.querySelector(".jumbotron");
const learnMoreButton = document.querySelector(".btn.btn-primary.btn-lg");
const paragraphs = header.querySelectorAll("p");
const headerSeparator = header.querySelector("hr");
const cards = document.querySelectorAll(".col-lg-3");
const cardsContainer = cards[0].parentElement;
const animalsCardButton = cards[0].querySelector(".btn-primary");
const listGroup = document.querySelector(".list-group");

menu.classList.remove("btn-group-vertical");

header.classList.add("bg-secondary");
header.classList.add("text-white");
header.classList.add("d-flex");
header.classList.add("flex-column");
header.classList.add("align-items-end");

paragraphs[1].style.textAlign = "right";
headerSeparator.classList.add("w-100");

learnMoreButton.classList.remove("btn-primary");
learnMoreButton.classList.add("bg-success");
learnMoreButton.classList.add("text-white");

cardsContainer.appendChild(cards[3], cardsContainer);
cardsContainer.appendChild(cards[0], cardsContainer);
cardsContainer.appendChild(cards[2], cardsContainer);
cardsContainer.appendChild(cards[1], cardsContainer);

animalsCardButton.classList.remove("btn-primary");
animalsCardButton.classList.add("btn-success");

const fourthItem = document.createElement("li");

fourthItem.classList.add("list-group-item");
fourthItem.textContent = "Quarto item";
listGroup.appendChild(fourthItem);

const fifthItem = document.createElement("li");

fifthItem.classList.add("list-group-item");
fifthItem.textContent = "Quinto item";
listGroup.appendChild(fifthItem);

const listGroupItems = listGroup.querySelectorAll(".list-group-item");

listGroupItems[0].classList.remove("active");
listGroupItems[3].classList.add("active");
