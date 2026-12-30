function aller(nouveau_x: number, nouveau_y: number) {
    x = nouveau_x
    y = nouveau_y
    angle = 0
}
function avancer(longueur: number, couleur: number) {
    let radians = angle * (Math.PI / 180)
    let fin_x = x + longueur * Math.cos(radians)
    let fin_y = y + longueur * Math.sin(radians)
    screen.line(x, y, fin_x, fin_y, couleur)
    pause(50)
    x = fin_x
    y = fin_y
}
function tourner(degres: number) {
    angle += degres
}
function carre() {
    aller(38, 36)
    for (let i = 0; i < 4; i++) {
        avancer(52, screen.color(0xffffff))
        tourner(90)
    }
}
function etoile() {
    aller(28, 51)
    for (let i = 0; i < 5; i++) {
        avancer(72, screen.color(0xffff55))
        tourner(144)
    }
}
function spirale() {
    aller(64, 64)
    for (let i = 0; i <= 47; i++) {
        avancer(1.28 * i, screen.color(0x77ff77))
        tourner(91)
    }
}
function rosace() {
    aller(64, 64)
    for (let i = 0; i < 12; i++) {
        for (let j = 0; j < 4; j++) {
            avancer(28, screen.color(0xff5555))
            tourner(90)
        }
        tourner(30)
    }
}
let x = 64
let y = 64
let angle = 0
let numero = 0
forever(function () {
    screen.clear()
    if (numero == 0) {
        carre()
    } else if (numero == 1) {
        etoile()
    } else if (numero == 2) {
        spirale()
    } else {
        rosace()
    }
    while (buttons.nextPress() != buttons.button(BoardButton.A)) {
    }
    numero = (numero + 1) % 4
})
