export function createAudio(audioName) {
    let audio = new Audio(`./assets/audios/${audioName}`)
    audio.play()

}