import "./styles.css";
import { homeLayout } from "./homepage";
import { menuLayout } from "./menu";
import { aboutLayout } from "./about";
let container = document.querySelector("#content");
homeLayout()

export function createInsertElement(tag,text) {
    let newElement = document.createElement(tag)
    newElement.innerText = text
    container.appendChild(newElement)
}
function clearContent () {
    while (container.firstChild) {
        container.removeChild(container.lastChild)
    }
}
let btn = document.querySelectorAll("button");
btn.forEach((element) => {
    element.addEventListener("click", (event) => {
        clearContent()
        switch(event.target.id) {
            case "homeBtn":
                homeLayout()
                break
            case "aboutBtn":
                aboutLayout()
                break
            case "menuBtn":
                menuLayout()
                break
        }
    })
})
