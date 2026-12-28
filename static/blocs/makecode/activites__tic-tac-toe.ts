function ecran_menu() {
    screen.clear()
    screen.text("Puissance 4", ScreenPlace.Center)
    screen.subtitle("MENU : jouer")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
function case_(x: number, y: number) {
    let place = y * COLONNES + x
    let n = 0
    for (let jeton of plateau) {
        if (n == place) {
            return jeton
        }
        n = n + 1
    }
    return 0
}
function poser(x: number, y: number, joueur: number) {
    let place = y * COLONNES + x
    let nouveau: number[] = []
    let n = 0
    for (let jeton of plateau) {
        if (n == place) {
            nouveau.push(joueur)
        } else {
            nouveau.push(jeton)
        }
        n = n + 1
    }
    plateau = nouveau
}
function dans_cercle(px: number, py: number) {
    let dx = px - CENTRE
    let dy = py - CENTRE
    return dx * dx + dy * dy <= RAYON * RAYON
}
function trait(x0: number, y0: number, x1: number, y1: number) {
    screen.triangle(ScreenShape.Outline, x0, y0, x1, y1, x1, y1, 0xff5555)
}
function dessiner_case(x: number, y: number, joueur: number) {
    let px = DECALAGE_X + x * CASE
    let py = DECALAGE_Y + y * CASE
    if (dans_cercle(px + CASE / 2, py + CASE / 2)) {
        if (joueur == CROIX) {
            for (let d of [0, 0.5]) {
                trait(px + d, py, px + (FIN + d), py + FIN)
                trait(px + d, py + FIN, px + (FIN + d), py)
            }
        } else if (joueur == ROND) {
            screen.circle(ScreenShape.Filled, px + CASE / 2, py + CASE / 2, 5, 0xffff55)
            screen.circle(ScreenShape.Filled, px + CASE / 2, py + CASE / 2, 4, 0x000000)
        }
    }
}
function dessiner_curseur(col: number) {
    let px = DECALAGE_X + col * CASE
    screen.rectangle(ScreenShape.Filled, px, DECALAGE_Y - 2, CASE, 1.1, 0xffffff)
    screen.rectangle(ScreenShape.Filled, px, BAS_PLATEAU + 1, CASE, 1.1, 0xffffff)
}
function dessiner_numeros() {
    let px = 0
    let haut_chiffre = screen.textHeight(1)
    let py = screen.toPixels(DECALAGE_Y - 3) - haut_chiffre
    for (let col = 0; col <= COLONNES - 1; col++) {
        px = screen.toPixels(MILIEU_X + col * CASE) - 4
        screen.textAt(convertToText(col + 1), px, py, 1, 0xffffff, ScreenUnit.Pixels)
    }
    px = screen.toPixels(DECALAGE_X - 2) - 8
    for (let ligne = 0; ligne <= LIGNES - 1; ligne++) {
        py = screen.toPixels(MILIEU_Y + ligne * CASE) - Math.floor(haut_chiffre / 2)
        screen.textAt(convertToText(ligne + 1), px, py, 1, 0xffffff, ScreenUnit.Pixels)
    }
}
function aligne(x: number, y: number, dx: number, dy: number, joueur: number) {
    for (let i = 0; i <= 3; i++) {
        if (case_(x + i * dx, y + i * dy) != joueur) {
            return false
        }
    }
    return true
}
function vainqueur() {
    let joueur = 0
    for (let y = 0; y <= LIGNES - 1; y++) {
        for (let x = 0; x <= COLONNES - 1; x++) {
            joueur = case_(x, y)
            if (joueur != 0) {
                if (x + 3 < COLONNES) {
                    if (aligne(x, y, 1, 0, joueur)) {
                        return joueur
                    }
                }
                if (y + 3 < LIGNES) {
                    if (aligne(x, y, 0, 1, joueur)) {
                        return joueur
                    }
                }
                if (x + 3 < COLONNES && y + 3 < LIGNES) {
                    if (aligne(x, y, 1, 1, joueur)) {
                        return joueur
                    }
                }
                if (x + 3 < COLONNES && y - 3 >= 0) {
                    if (aligne(x, y, 1, -1, joueur)) {
                        return joueur
                    }
                }
            }
        }
    }
    return 0
}
function plateau_plein() {
    for (let x = 0; x <= COLONNES - 1; x++) {
        if (case_(x, 0) == 0) {
            return false
        }
    }
    return true
}
function partie() {
    let place = 0
    let y = 0
    plateau = []
    for (let index = 0; index < COLONNES * LIGNES; index++) {
        plateau.push(0)
    }
    let joueur_courant = CROIX
    let col_curseur = 0
    let gagnant = 0
    while (gagnant == 0) {
        screen.rectangle(ScreenShape.Filled, 0, 0, 128, 128, 0x000000)
        dessiner_numeros()
        place = 0
        for (let jeton of plateau) {
            dessiner_case((place % COLONNES + COLONNES) % COLONNES, Math.floor(place / COLONNES), jeton)
            place = place + 1
        }
        dessiner_curseur(col_curseur)
        pause(50)
        if (buttons.check(BoardButton.A, ButtonState.WasPressed)) {
            col_curseur = (col_curseur + 1) % COLONNES
        }
        if (buttons.check(BoardButton.B, ButtonState.WasPressed)) {
            col_curseur = (col_curseur - 1 + COLONNES) % COLONNES
        }
        if (buttons.check(BoardButton.Menu, ButtonState.WasPressed)) {
            y = LIGNES - 1
            while (y > -1) {
                if (case_(col_curseur, y) == 0) {
                    poser(col_curseur, y, joueur_courant)
                    gagnant = vainqueur()
                    if (gagnant == 0 && plateau_plein()) {
                        gagnant = NUL
                    }
                    if (joueur_courant == CROIX) {
                        joueur_courant = ROND
                    } else {
                        joueur_courant = CROIX
                    }
                    break
                }
                y -= 1
            }
        }
    }
    return gagnant
}
function ecran_fin(gagnant: number) {
    screen.clear()
    if (gagnant == CROIX) {
        screen.text("Croix gagne !", ScreenPlace.Center)
    } else if (gagnant == ROND) {
        screen.text("Rond gagne !", ScreenPlace.Center)
    } else {
        screen.text("Égalité !", ScreenPlace.Center)
    }
    screen.subtitle("MENU pour" + extras.newLine() + "rejouer")
    while (buttons.nextPress() != buttons.button(BoardButton.Menu)) {
    }
}
let COLONNES = 7
let LIGNES = 6
let CASE = 12
let DECALAGE_X = 22
let DECALAGE_Y = 28
let BAS_PLATEAU = 100
let MILIEU_X = 28
let MILIEU_Y = 34
let FIN = 11
let CENTRE = 64
let RAYON = 64
let CROIX = 1
let ROND = 2
let NUL = 3
let plateau: number[] = []
ecran_menu()
forever(function () {
    ecran_fin(partie())
})
