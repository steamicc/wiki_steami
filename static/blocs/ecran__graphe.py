from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.title('Graphe')
steami_screen.graph([10, 20, 15, 30, 25, 40], 0, 50)
steami_screen.show()
