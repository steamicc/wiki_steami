from steami import Screen
from steami import Buttons
import math
import random
from steami_screen import BLACK
from steami_screen import DARK
from steami_screen import WHITE
from steami_screen import RED
import utime

steami_screen = Screen()
steami_screen.begin()
steami_buttons = Buttons()

def ecran_menu():
    steami_screen.clear()
    steami_screen.text('SERPENT ROND', at='CENTER')
    steami_screen.subtitle(*str('MENU : jouer\nA/B : tourner').split('\n'))
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

def dans_cercle(x, y):
    dx = x * TAILLE_CASE - CENTRE_CASE
    dy = y * TAILLE_CASE - CENTRE_CASE
    return dx * dx + dy * dy <= RAYON * RAYON

def dessiner_case(case, couleur):
    x = case % LARGEUR_GRILLE
    y = math.floor(case / LARGEUR_GRILLE)
    if dans_cercle(x, y):
        steami_screen.rect(steami_screen.u(x * TAILLE_CASE), steami_screen.u(y * TAILLE_CASE), steami_screen.u(TAILLE_CASE + 0.5), steami_screen.u(TAILLE_CASE + 0.5), color=couleur, fill=True)

def dans_serpent(case):
    for morceau in serpent:
        if morceau == case:
            return True
    return False

def nouvelle_pomme():
    global pomme
    while True:
        x = random.randint(0, LARGEUR_GRILLE - 1)
        y = random.randint(0, HAUTEUR_GRILLE - 1)
        pomme = y * LARGEUR_GRILLE + x
        if dans_cercle(x, y) and (not dans_serpent(pomme)):
            break

def partie():
    global serpent
    serpent = [16 * LARGEUR_GRILLE + 16]
    direction = 0
    nouvelle_pomme()
    score = 0
    fin = False
    while not fin:
        if steami_buttons.was_pressed('A'):
            direction = (direction + 1) % 4
        elif steami_buttons.was_pressed('B'):
            direction = (direction + 3) % 4
        if direction == 0:
            dx = 1
            dy = 0
        elif direction == 1:
            dx = 0
            dy = 1
        elif direction == 2:
            dx = -1
            dy = 0
        else:
            dx = 0
            dy = -1
        x = serpent[-1] % LARGEUR_GRILLE + dx
        y = math.floor(serpent[-1] / LARGEUR_GRILLE) + dy
        tete = y * LARGEUR_GRILLE + x
        mange = tete == pomme
        if not dans_cercle(x, y):
            fin = True
        elif dans_serpent(tete) and (mange or tete != serpent[0]):
            fin = True
        else:
            serpent.append(tete)
            if mange:
                score = score + 1
                if len(serpent) >= cases_cercle:
                    fin = True
                else:
                    nouvelle_pomme()
            else:
                serpent.pop(0)
        if not fin:
            steami_screen.rect(steami_screen.u(0), steami_screen.u(0), steami_screen.u(128), steami_screen.u(128), color=BLACK, fill=True)
            steami_screen.text(str(score), at='S', color=DARK)
            for morceau in serpent:
                dessiner_case(morceau, WHITE)
            dessiner_case(pomme, RED)
            steami_screen.show()
            utime.sleep_ms(VITESSE_MS)
    return score

def ecran_fin(score):
    steami_screen.clear()
    steami_screen.text('PERDU !', at='N')
    steami_screen.text('Score : ' + str(score), at='CENTER')
    steami_screen.subtitle(*str('MENU pour\nrejouer').split('\n'))
    steami_screen.show()
    while steami_buttons.wait_for_press() != 'MENU':
        pass

TAILLE_CASE = 4
CENTRE_CASE = 62
RAYON = 64
LARGEUR_GRILLE = 32
HAUTEUR_GRILLE = 32
VITESSE_MS = 150
serpent = []
pomme = 0
cases_cercle = 0
for y in range(0, HAUTEUR_GRILLE, 1):
    for x in range(0, LARGEUR_GRILLE, 1):
        if dans_cercle(x, y):
            cases_cercle = cases_cercle + 1
ecran_menu()

while True:
    ecran_fin(partie())
