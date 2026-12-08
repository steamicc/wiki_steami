from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.text('Bonjour', at=(steami_screen.u(40), steami_screen.u(60)))
steami_screen.show()
