function ecran_menu() {
    screen.clear()
    screen.text("SERPENT ROND", ScreenPlace.Center)
    screen.subtitle("MENU : jouer" + extras.newLine() + "A/B : tourner")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
function dans_cercle(x: number, y: number) {
    let dx = x * TAILLE_CASE - CENTRE_CASE
    let dy = y * TAILLE_CASE - CENTRE_CASE
    return dx * dx + dy * dy <= RAYON * RAYON
}
function dessiner_case(case_: number, couleur: number) {
    let x = (case_ % LARGEUR_GRILLE + LARGEUR_GRILLE) % LARGEUR_GRILLE
    let y = Math.floor(case_ / LARGEUR_GRILLE)
    if (dans_cercle(x, y)) {
        screen.rectangle(ScreenShape.Filled, x * TAILLE_CASE, y * TAILLE_CASE, TAILLE_CASE + 0.5, TAILLE_CASE + 0.5, couleur)
    }
}
function dans_serpent(case_: number) {
    for (let morceau of serpent) {
        if (morceau == case_) {
            return true
        }
    }
    return false
}
function nouvelle_pomme() {
    let x = 0
    let y = 0
    while (true) {
        x = randint(0, LARGEUR_GRILLE - 1)
        y = randint(0, HAUTEUR_GRILLE - 1)
        pomme = y * LARGEUR_GRILLE + x
        if (dans_cercle(x, y) && !dans_serpent(pomme)) {
            break
        }
    }
}
function partie() {
    let dx = 0
    let dy = 0
    let x = 0
    let y = 0
    let tete = 0
    let mange = false
    serpent = [16 * LARGEUR_GRILLE + 16]
    let direction = 0
    nouvelle_pomme()
    let score = 0
    let fin = false
    while (!fin) {
        if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            direction = (direction + 1) % 4
        } else if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
            direction = (direction + 3) % 4
        }
        if (direction == 0) {
            dx = 1
            dy = 0
        } else if (direction == 1) {
            dx = 0
            dy = 1
        } else if (direction == 2) {
            dx = -1
            dy = 0
        } else {
            dx = 0
            dy = -1
        }
        x = (serpent[serpent.length - 1] % LARGEUR_GRILLE + LARGEUR_GRILLE) % LARGEUR_GRILLE + dx
        y = Math.floor(serpent[serpent.length - 1] / LARGEUR_GRILLE) + dy
        tete = y * LARGEUR_GRILLE + x
        mange = tete == pomme
        if (!dans_cercle(x, y)) {
            fin = true
        } else if (dans_serpent(tete) && (mange || tete != serpent[0])) {
            fin = true
        } else {
            serpent.push(tete)
            if (mange) {
                score = score + 1
                if (serpent.length >= cases_cercle) {
                    fin = true
                } else {
                    nouvelle_pomme()
                }
            } else {
                serpent.shift()
            }
        }
        if (!fin) {
            screen.rectangle(ScreenShape.Filled, 0, 0, 128, 128, 0x000000)
            screen.text(convertToText(score), ScreenPlace.Bottom, 1, 0x666666)
            for (let morceau of serpent) {
                dessiner_case(morceau, screen.color(0xffffff))
            }
            dessiner_case(pomme, screen.color(0xff5555))
            pause(VITESSE_MS)
        }
    }
    return score
}
function ecran_fin(score: number) {
    screen.clear()
    screen.text("PERDU !", ScreenPlace.Top)
    screen.text("Score : " + score, ScreenPlace.Center)
    screen.subtitle("MENU pour" + extras.newLine() + "rejouer")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
let TAILLE_CASE = 4
let CENTRE_CASE = 62
let RAYON = 64
let LARGEUR_GRILLE = 32
let HAUTEUR_GRILLE = 32
let VITESSE_MS = 150
let serpent: number[] = []
let pomme = 0
let cases_cercle = 0
for (let y = 0; y <= HAUTEUR_GRILLE - 1; y++) {
    for (let x = 0; x <= LARGEUR_GRILLE - 1; x++) {
        if (dans_cercle(x, y)) {
            cases_cercle = cases_cercle + 1
        }
    }
}
ecran_menu()
forever(function () {
    ecran_fin(partie())
})
