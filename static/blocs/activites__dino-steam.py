from steami import Screen
from steami import Buttons
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def ecran_menu():
    steami_screen.clear()
    steami_screen.text('Dino Steam', at='CENTER')
    steami_screen.subtitle(*str('MENU : jouer\nA/B : sauter').split('\n'))
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

def pave(x, y, largeur, hauteur, couleur):
    marge = 0.5 if x >= 0 else -0.5
    steami_screen.rect(steami_screen.u((x + marge) * ECHELLE), steami_screen.u((y + 0.5) * ECHELLE), steami_screen.u((largeur + 0.5) * ECHELLE), steami_screen.u((hauteur + 0.5) * ECHELLE), color=couleur, fill=True)

def dessiner_steami(x, y):
    px = steami_screen.u(x)
    py = SOL_PX - (steami_screen.u(BAS_STEAMI - y) + 11 * PIX)
    pave(px + 2 * PIX, py, 4 * PIX, PIX, (255, 255, 255))
    pave(px + PIX, py + PIX, 6 * PIX, PIX, (255, 255, 255))
    pave(px, py + 2 * PIX, 8 * PIX, PIX, (255, 255, 255))
    pave(px, py + 3 * PIX, 2 * PIX, PIX, (255, 255, 255))
    pave(px + 3 * PIX, py + 3 * PIX, 3 * PIX, PIX, (255, 255, 255))
    pave(px + 7 * PIX, py + 3 * PIX, PIX, PIX, (255, 255, 255))
    pave(px, py + 4 * PIX, PIX, PIX, (255, 255, 255))
    pave(px + 2 * PIX, py + 4 * PIX, PIX, PIX, (255, 255, 255))
    pave(px + 4 * PIX, py + 4 * PIX, PIX, PIX, (255, 255, 255))
    pave(px + 6 * PIX, py + 4 * PIX, PIX, PIX, (255, 255, 255))
    pave(px, py + 5 * PIX, 8 * PIX, 2 * PIX, (255, 255, 255))
    pave(px + PIX, py + 7 * PIX, 6 * PIX, PIX, (255, 255, 255))
    pave(px + 2 * PIX, py + 8 * PIX, 4 * PIX, PIX, (255, 255, 255))
    pave(px + PIX, py + 9 * PIX, 6 * PIX, PIX, (255, 255, 255))
    pave(px, py + 10 * PIX, 8 * PIX, PIX, (255, 255, 255))

def dessiner_cactus(x):
    px = steami_screen.u(x)
    py = SOL_PX - 6 * PIX
    pave(px + 2 * PIX, py, PIX, 6 * PIX, (119, 255, 119))
    pave(px + 4 * PIX, py + PIX, PIX, 2 * PIX, (119, 255, 119))
    pave(px + 3 * PIX, py + 2 * PIX, PIX, PIX, (119, 255, 119))
    pave(px, py + 2 * PIX, PIX, 2 * PIX, (119, 255, 119))
    pave(px + PIX, py + 3 * PIX, PIX, PIX, (119, 255, 119))

def appui(nom):
    vu = steami_buttons.was_pressed(nom)
    return vu or steami_buttons.is_pressed(nom)

def partie():
    pos_cactus = 120
    y_steami = SOL_Y
    vitesse_y = 0
    points = 0
    vitesse_cactus = 1
    gravite = 0.5
    perdu = False
    while not perdu:
        steami_screen.rect(steami_screen.u(0), steami_screen.u(0), steami_screen.u(128), steami_screen.u(128), color=(0, 0, 0), fill=True)
        pave(0, SOL_PX, LARGEUR_ECRAN, PIX, (255, 255, 255))
        pos_cactus = pos_cactus - vitesse_cactus
        if pos_cactus < POS_MIN:
            pos_cactus = 128
            points = points + 1
            vitesse_cactus = min([vitesse_cactus + VITESSE_INCREMENT, VITESSE_CACTUS_MAX])
            gravite = min([gravite + 0.02, GRAVITE_MAX])
        dessiner_cactus(pos_cactus)
        saut_a = appui('A')
        saut_b = appui('B')
        if saut_a and y_steami == SOL_Y:
            vitesse_y = SAUT_PETIT
        if saut_b and y_steami == SOL_Y:
            vitesse_y = SAUT_GRAND
        y_steami = y_steami + vitesse_y
        vitesse_y = vitesse_y + gravite
        if y_steami > SOL_Y:
            y_steami = SOL_Y
            vitesse_y = 0
        dessiner_steami(STEAMI_X, int(y_steami))
        steami_screen.text(str(points), at='S')
        cactus_x = int(pos_cactus)
        touche = STEAMI_X + 8 > cactus_x and STEAMI_X < cactus_x + 5
        if touche and y_steami > 70:
            perdu = True
        else:
            if steami_buttons.was_pressed('MENU'):
                steami_screen.text('Pause', at='N')
                steami_screen.show()
                while steami_buttons.wait_for_press() != 'MENU':
                    pass
            steami_screen.show()
            utime.sleep_ms(20)
    return points

def ecran_fin(points):
    steami_screen.clear()
    steami_screen.text('PERDU !', at='N')
    steami_screen.text('Score : ' + str(points), at='CENTER')
    steami_screen.subtitle(*str('MENU pour\nrejouer').split('\n'))
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

SOL_Y = 78
BAS_STEAMI = 79
STEAMI_X = 20
SAUT_PETIT = -5
SAUT_GRAND = -6
VITESSE_CACTUS_MAX = 6
VITESSE_INCREMENT = 0.15
GRAVITE_MAX = 1.5
POS_MIN = -10
LARGEUR_ECRAN = steami_screen.u(128)
ECHELLE = 128 / LARGEUR_ECRAN
PIX = round(LARGEUR_ECRAN / 128)
SOL_PX = steami_screen.u(90)
ecran_menu()

while True:
    ecran_fin(partie())
