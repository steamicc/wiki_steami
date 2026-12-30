function poser(question: string, gauche: number, droite: number) {
    screen.clear()
    screen.title(question)
    screen.text("A : " + gauche, ScreenPlace.Left)
    screen.text("B : " + droite, ScreenPlace.Right)
    return buttons.nextPress()
}
let a = 0
let b = 0
let produit = 0
let erreur = 0
let bonne = 0
let reponse = 0
let score = 0
for (let count = 0; count < 10; count++) {
    a = randint(2, 9)
    b = randint(2, 9)
    produit = a * b
    erreur = produit + [-1, 1]._pickRandom() * [a, b]._pickRandom()
    bonne = [buttons.button(BoardButton.A), buttons.button(BoardButton.B)]._pickRandom()
    if (bonne == buttons.button(BoardButton.A)) {
        reponse = poser(a + " x " + b, produit, erreur)
    } else {
        reponse = poser(a + " x " + b, erreur, produit)
    }
    screen.clear()
    if (reponse == bonne) {
        score += 1
        screen.title("Juste !")
    } else {
        screen.title("Non")
    }
    screen.value(produit)
    pause(1500)
}
console.log("Score : " + score + " sur 10")
screen.clear()
screen.title("Score")
screen.value(score, "sur 10")
