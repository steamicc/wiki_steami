from steami import Buttons

steami_buttons = Buttons()

print('Appuyer sur un bouton (MENU pour finir)')

while True:
    nom = steami_buttons.wait_for_press(10000)
    if nom == None:
        print('Aucun appui depuis 10 s : fin')
        break
    print('Bouton ' + str(nom))
    if nom == 'MENU':
        break
