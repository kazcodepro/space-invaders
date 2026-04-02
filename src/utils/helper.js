import { isCollide } from "../systems/collision.js"

export function drawElement(spritePath, width, height, directionName1, directionValue1, directionName2, directionValue2, id) {
    let div = document.createElement("img")
    div.style.position = "absolute"
    div.style.width = width
    div.style.height = height
    div.style[directionName1] = directionValue1
    div.style[directionName2] = directionValue2
    div.style.margin = "0 auto"
    div.style.id = id
    div.src = spritePath
    
    document.querySelector("main").appendChild(div)

    return div
}

export function moveSmoothly(positionValue, positionDirection, element, object) {
        let debut, tempsPrecedent;
        let fini = false;
        let div = element;

        function iteration(chrono) {
            if (debut === undefined) {
                debut = chrono;
            }  
            const ecoule = chrono - debut;

            if (tempsPrecedent !== chrono) {
                const compteur = Math.min(0.1 * ecoule, 200);

                let divPosition = div.style[positionDirection]
                div.style[positionDirection] = parseInt(divPosition) - positionValue + "px";

                if (compteur === 200) { 
                    fini = true;
                }
            }

        if (ecoule < 2000) {
            // On arrête l'animation après 2 secondes
            tempsPrecedent = chrono;
            if (!fini) {
                window.requestAnimationFrame(iteration);
            }
        }
    }
    window.requestAnimationFrame(iteration);
}

