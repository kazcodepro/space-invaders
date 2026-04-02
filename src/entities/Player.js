import { moveSmoothly } from "../utils/helper.js"
import { drawElement } from "../utils/helper.js"


export class Player {
    constructor() {
        this.div = drawElement("./assets/sprites/player.png", "100px", "100px", "left", "50%", "bottom", "20px", "player")
        this.health = 3
        this.velocity = 5
        this.moving = false
    }

    move(direction) {
        if (direction === "left") {
            moveSmoothly(15, "left", this.div)
        } else if (direction === "right") {
            moveSmoothly(-15, "left", this.div)
        }
    }

    shoot() {

    }

    hit() {
        this.health--
    }
}


