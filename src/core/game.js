import { Enemy } from "../entities/Enemy.js"
import { Player } from "../entities/Player.js"

export let Wave = 0
export let Ennemies = 0
export let Score = 0

const LeftKeybind = "q"
const ArrowLeftKeybind = "ArrowLeft"

const RightKeybind = "d"
const ArrowRightKeybind = "ArrowRight"

const ShootKeybind = " "

export function startGame() {
    buildUI()
    let player = new Player();
    if (player != null) {
        startWave(3, 9)

     document.addEventListener("keydown", (e) => {
       if (e.key.toLowerCase() === LeftKeybind) {
           player.move("left")
        } else if (e.key.toLowerCase() === RightKeybind) {
            player.move("right")
        }
    })
    
   /
    document.addEventListener("keyup", (e) => {
        if (e.key.toLowerCase() === ShootKeybind) {
            player.shoot()
        }
    })
    }
}

export function buildUI() {
    let scoreLabel = document.createElement("h2")
    scoreLabel.style.color = "white"
    scoreLabel.style.fontfamily = 'Stalinist One', 'sans-serif';
    scoreLabel.style.fontWeight = "400"
    scoreLabel.style.fontStyle = "normal"
    scoreLabel.textContent = `Score: ${Score}`
    scoreLabel.id = "score"

    let waveLabel = document.createElement("h2")
    waveLabel.style.color = "white"
    waveLabel.style.fontfamily = 'Stalinist One', 'sans-serif';
    waveLabel.style.fontWeight = "400"
    waveLabel.style.fontStyle = "normal"
    waveLabel.textContent = `Wave: ${Wave}`
    waveLabel.id = "wave"

    document.querySelector("main").appendChild(scoreLabel)
    document.querySelector("main").appendChild(waveLabel)
}

export function startWave(Row, Enemies) {
    Wave++
    let enemiesPerRow = Enemies / Row

    for (let y = 0; y < Row; y++) {
        for (let x = 0; x < enemiesPerRow; x++) {
            let enemy = new Enemy();
            enemy.div.style.marginLeft = "30%"
            enemy.div.style.left = parseInt(enemy.div.style.left) + (250 * x) + "px"
            enemy.div.style.top = parseInt(enemy.div.style.top) + (100 * y) + "px"
        }
    }
}

export function addScore() {
    Score += 250
}