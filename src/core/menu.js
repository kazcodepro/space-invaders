import { drawElement } from "../utils/helper.js";
import { startGame } from "./game.js";

export function setupStartMenu() {
    let title = drawElement("./assets/sprites/logo.png", "500px", "200px", "left", "30%")

    let startButton = document.createElement("button")
    startButton.style.position = "absolute"
    startButton.style.width = "150px"
    startButton.style.height = "50px"
    startButton.style.left = "42.5%"
    startButton.style.bottom = "20%"
    startButton.textContent = "Play Space Invaders"

    document.querySelector("main").appendChild(startButton)

    startButton.addEventListener("click", (e) => {
        startGame()
        startButton.remove()
        title.remove()
    })
}


