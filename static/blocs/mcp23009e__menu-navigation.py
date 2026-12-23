from steami import Screen
from steami import Battery
from steami import Pressure
from steami import Humidity
from steami import Buttons

steami_screen = Screen()
steami_screen.begin()
steami_battery = Battery()
steami_pressure = Pressure()
steami_humidity = Humidity()
steami_buttons = Buttons()

def dessiner_menu(choix):
    steami_screen.clear()
    steami_screen.title('MENU')
    steami_screen.menu(['Batterie', 'Pression', 'Humidité'], selected=int(choix))
    steami_screen.subtitle('Droite : voir')
    steami_screen.show()

def dessiner_mesure(choix):
    steami_screen.clear()
    if choix == 0:
        steami_screen.title('Batterie')
        steami_screen.value(steami_battery.percent(), unit='%')
    elif choix == 1:
        steami_screen.title('Pression')
        steami_screen.value(round(steami_pressure.read()), unit='hPa')
    else:
        steami_screen.title('Humidité')
        steami_screen.value(round(steami_humidity.read()), unit='%')
    steami_screen.subtitle('Gauche : retour')
    steami_screen.show()

choix = 0
dessiner_menu(choix)

while True:
    bouton = steami_buttons.wait_for_press()
    if bouton == 'UP':
        choix = (choix + 2) % 3
        dessiner_menu(choix)
    elif bouton == 'DOWN':
        choix = (choix + 1) % 3
        dessiner_menu(choix)
    elif bouton == 'RIGHT':
        dessiner_mesure(choix)
    elif bouton == 'LEFT':
        dessiner_menu(choix)
