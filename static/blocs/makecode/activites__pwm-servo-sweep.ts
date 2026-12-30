function aller_a(degres: number) {
    modules.servo1.setAngle(degres)
    console.log("Angle : " + degres + "°")
    pause(300)
}
let angle = 0
console.log("Balayage aller, de 0° à 180°")
angle = 0
while (angle <= 180) {
    aller_a(angle)
    angle += 10
}
console.log("Balayage retour, de 180° à 0°")
angle = 180
while (angle >= 0) {
    aller_a(angle)
    angle += -10
}
console.log("Retour au centre")
aller_a(90)
console.log("Balayage terminé")
