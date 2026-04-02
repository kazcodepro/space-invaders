  /*  import { Player } from "./src/entities/Player.js"
    import { Enemy } from "./enemy.js"

    const LeftKeybind = "q"
    const RightKeybind = "d"
    const ShootKeybind = " "

    // Variables

    let GameOver = false

    // Functions

    function moveAllEnemies() {
        for (let i = 0; i < 50; i++) {
        if (GameOver === true ) {
            break
        }

        setTimeout(() => {
            let enemies = document.querySelectorAll("#enemy")

            for (let j = 0; j < enemies.length; j++) {
                if (GameOver === true ) {
                    break
                }
                let enemy = enemies[j]
                let divPosition = enemy.style.top
                let finalPosition = parseInt(divPosition) + 30 + "px"
                enemy.style.top = finalPosition 
                if (enemy.style.top === "720px") {
                    console.log("Game over")
                    GameOver = true
                }
            }
    }, 2000 * i);
    }
    
    }
     let player = new Player();

    for (let i = 1; i < 10; i++) {
        let enemy = new Enemy()
        let divPosition = enemy.style.left
        let finalPosition = parseInt(divPosition) + (150 * i) + "px"
        enemy.style.left = finalPosition
    }

    moveAllEnemies()

   // document.addEventListener("keydown", (e) => {
     //   if (e.key.toLowerCase() === LeftKeybind) {
       //     player.move("left")
        //} else if (e.key.toLowerCase() === RightKeybind) {
          //  player.move("right")
        //}
    //})
    
   /
 document.addEventListener("keyup", (e) => {
        if (e.key.toLowerCase() === ShootKeybind) {
            player.shoot()
        }
    }) */

import { setupStartMenu } from "./src/core/menu.js";

setupStartMenu()
