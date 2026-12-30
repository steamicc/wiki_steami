function dessiner_sourire() {
    screen.rectangle(ScreenShape.Filled, 44, 34, 10, 20, 0xffffff)
    screen.rectangle(ScreenShape.Filled, 74, 34, 10, 20, 0xffffff)
    screen.rectangle(ScreenShape.Filled, 34, 74, 10, 10, 0xffffff)
    screen.rectangle(ScreenShape.Filled, 84, 74, 10, 10, 0xffffff)
    screen.rectangle(ScreenShape.Filled, 44, 84, 40, 10, 0xffffff)
}
function montrer() {
    screen.clear()
    if (noms[choix] == "SOURIRE") {
        dessiner_sourire()
    } else if (noms[choix] == "HEART") {
        screen.face(ScreenFace.Heart, ScreenSize.Big, 0xff5555)
    } else {
        screen.showFace(visages[choix])
    }
}
let choix = 0
let noms = ["HAPPY", "SAD", "SURPRISED", "SLEEPING", "ANGRY", "LOVE", "NEUTRAL", "WINK", "JOY", "SILLY", "CONFUSED", "COOL", "SKULL", "YES", "NO", "HEART", "SOURIRE"]
let visages = [screen.faceValue(ScreenFace.Happy), screen.faceValue(ScreenFace.Sad), screen.faceValue(ScreenFace.Surprised), screen.faceValue(ScreenFace.Sleeping), screen.faceValue(ScreenFace.Angry), screen.faceValue(ScreenFace.Love), screen.faceValue(ScreenFace.Neutral), screen.faceValue(ScreenFace.Wink), screen.faceValue(ScreenFace.Joy), screen.faceValue(ScreenFace.Silly), screen.faceValue(ScreenFace.Confused), screen.faceValue(ScreenFace.Cool), screen.faceValue(ScreenFace.Skull), screen.faceValue(ScreenFace.Yes), screen.faceValue(ScreenFace.No), screen.faceValue(ScreenFace.Heart)]
buttons.onEvent(BoardButton.A, ButtonEvent.Pressed, function () {
    choix = (choix + 1) % noms.length
    console.log(noms[choix])
    montrer()
})
buttons.onEvent(BoardButton.B, ButtonEvent.Pressed, function () {
    choix = (choix + noms.length - 1) % noms.length
    console.log(noms[choix])
    montrer()
})
console.log("Bouton A : visage suivant, bouton B : visage précédent")
montrer()
