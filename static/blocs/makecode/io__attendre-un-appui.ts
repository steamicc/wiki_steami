let nom = 0
console.log("Appuyer sur un bouton (MENU pour finir)")
while (true) {
    nom = buttons.pressedWithin(10000)
    if (nom == 0) {
        console.log("Aucun appui depuis 10 s : fin")
        break
    }
    console.log("Bouton" + " " + buttons.buttonName(nom))
    if (nom == buttons.button(BoardButton.Menu)) {
        break
    }
}
