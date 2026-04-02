import { moveSmoothly } from "./utils.js"

export class Bullet {
    constructor(playerDiv) {
        this.div = document.createElement("img")
        this.div.src = "./assets/sprites/bullet.png"
        this.div.style.width = "50px"
        this.div.style.height = "100px"
        this.div.style.position = "absolute"
        this.div.style.left = parseInt(playerDiv.style.left) + parseInt(this.div.style.width) - 30 + "px"
        this.div.style.top = "720px"
        this.div.style.margin = "0 auto"
        this.div.id = "bullet"

        document.querySelector("main").appendChild(this.div)
    }

    move() {
        let div = this.div
        moveSmoothly(5, "top", div, this)

        let audio = new Audio("./audios/explosion.wav")
        audio.play()
        
       // setTimeout(function() {
          //  div.style.width = "100px"
           // div.src = "./sprites/explosion.jpg"
        //}, 500)
    }
}


