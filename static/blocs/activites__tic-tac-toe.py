from steami import Screen
from steami import Buttons
from steami_screen import RED
from steami_screen import YELLOW
from steami_screen import BLACK
from steami_screen import WHITE
import math
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def ecran_menu():
    steami_screen.clear()
    steami_screen.text('Puissance 4', at='CENTER')
    steami_screen.subtitle('MENU : jouer')
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

def case(x, y):
    place = y * COLONNES + x
    n = 0
    for jeton in plateau:
        if n == place:
            return jeton
        n = n + 1
    return 0

def poser(x, y, joueur):
    global plateau
    place = y * COLONNES + x
    nouveau = []
    n = 0
    for jeton in plateau:
        if n == place:
            nouveau.append(joueur)
        else:
            nouveau.append(jeton)
        n = n + 1
    plateau = nouveau

def dans_cercle(px, py):
    dx = px - CENTRE
    dy = py - CENTRE
    return dx * dx + dy * dy <= RAYON * RAYON

def trait(x0, y0, x1, y1):
    steami_screen.triangle(steami_screen.u(x0), steami_screen.u(y0), steami_screen.u(x1), steami_screen.u(y1), steami_screen.u(x1), steami_screen.u(y1), color=RED, fill=False)

def dessiner_case(x, y, joueur):
    px = DECALAGE_X + x * CASE
    py = DECALAGE_Y + y * CASE
    if dans_cercle(px + CASE / 2, py + CASE / 2):
        if joueur == CROIX:
            for d in [0, 0.5]:
                trait(px + d, py, px + (FIN + d), py + FIN)
                trait(px + d, py + FIN, px + (FIN + d), py)
        elif joueur == ROND:
            steami_screen.circle(steami_screen.u(px + CASE / 2), steami_screen.u(py + CASE / 2), steami_screen.u(5), color=YELLOW, fill=True)
            steami_screen.circle(steami_screen.u(px + CASE / 2), steami_screen.u(py + CASE / 2), steami_screen.u(4), color=BLACK, fill=True)

def dessiner_curseur(col):
    px = DECALAGE_X + col * CASE
    steami_screen.rect(steami_screen.u(px), steami_screen.u(DECALAGE_Y - 2), steami_screen.u(CASE), steami_screen.u(1.1), color=WHITE, fill=True)
    steami_screen.rect(steami_screen.u(px), steami_screen.u(BAS_PLATEAU + 1), steami_screen.u(CASE), steami_screen.u(1.1), color=WHITE, fill=True)

def dessiner_numeros():
    haut_chiffre = steami_screen.text_height()
    py = steami_screen.u(DECALAGE_Y - 3) - haut_chiffre
    for col in range(0, COLONNES, 1):
        px = steami_screen.u(MILIEU_X + col * CASE) - 4
        steami_screen.text(str(col + 1), at=(px, py), color=WHITE)
    px = steami_screen.u(DECALAGE_X - 2) - 8
    for ligne in range(0, LIGNES, 1):
        py = steami_screen.u(MILIEU_Y + ligne * CASE) - math.floor(haut_chiffre / 2)
        steami_screen.text(str(ligne + 1), at=(px, py), color=WHITE)

def aligne(x, y, dx, dy, joueur):
    for i in range(0, 4, 1):
        if case(x + i * dx, y + i * dy) != joueur:
            return False
    return True

def vainqueur():
    for y in range(0, LIGNES, 1):
        for x in range(0, COLONNES, 1):
            joueur = case(x, y)
            if joueur != 0:
                if x + 3 < COLONNES:
                    if aligne(x, y, 1, 0, joueur):
                        return joueur
                if y + 3 < LIGNES:
                    if aligne(x, y, 0, 1, joueur):
                        return joueur
                if x + 3 < COLONNES and y + 3 < LIGNES:
                    if aligne(x, y, 1, 1, joueur):
                        return joueur
                if x + 3 < COLONNES and y - 3 >= 0:
                    if aligne(x, y, 1, -1, joueur):
                        return joueur
    return 0

def plateau_plein():
    for x in range(0, COLONNES, 1):
        if case(x, 0) == 0:
            return False
    return True

def partie():
    global plateau
    plateau = [0] * (COLONNES * LIGNES)
    joueur_courant = CROIX
    col_curseur = 0
    gagnant = 0
    while gagnant == 0:
        steami_screen.rect(steami_screen.u(0), steami_screen.u(0), steami_screen.u(128), steami_screen.u(128), color=BLACK, fill=True)
        dessiner_numeros()
        place = 0
        for jeton in plateau:
            dessiner_case(place % COLONNES, math.floor(place / COLONNES), jeton)
            place = place + 1
        dessiner_curseur(col_curseur)
        steami_screen.show()
        utime.sleep_ms(50)
        if steami_buttons.was_pressed('A'):
            col_curseur = (col_curseur + 1) % COLONNES
        if steami_buttons.was_pressed('B'):
            col_curseur = (col_curseur - 1) % COLONNES
        if steami_buttons.was_pressed('MENU'):
            for y in range(LIGNES - 1, -1, -1):
                if case(col_curseur, y) == 0:
                    poser(col_curseur, y, joueur_courant)
                    gagnant = vainqueur()
                    if gagnant == 0 and plateau_plein():
                        gagnant = NUL
                    joueur_courant = ROND if joueur_courant == CROIX else CROIX
                    break
    return gagnant

def ecran_fin(gagnant):
    steami_screen.clear()
    if gagnant == CROIX:
        steami_screen.text('Croix gagne !', at='CENTER')
    elif gagnant == ROND:
        steami_screen.text('Rond gagne !', at='CENTER')
    else:
        steami_screen.text('Égalité !', at='CENTER')
    steami_screen.subtitle(*str('MENU pour\nrejouer').split('\n'))
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

COLONNES = 7
LIGNES = 6
CASE = 12
DECALAGE_X = 22
DECALAGE_Y = 28
BAS_PLATEAU = 100
MILIEU_X = 28
MILIEU_Y = 34
FIN = 11
CENTRE = 64
RAYON = 64
CROIX = 1
ROND = 2
NUL = 3
plateau = []
ecran_menu()

while True:
    ecran_fin(partie())
