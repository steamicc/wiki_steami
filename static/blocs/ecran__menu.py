from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.title('Menu')
steami_screen.menu(['Mesurer', 'Afficher', 'Quitter'], selected=1)
steami_screen.show()
