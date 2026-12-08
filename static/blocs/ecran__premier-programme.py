from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.title('STeaMi')
steami_screen.value(21.5, unit='°C', label='TEMP')
steami_screen.subtitle('Bonjour !')
steami_screen.show()
