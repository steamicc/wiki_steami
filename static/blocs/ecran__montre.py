from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.watch(10, 10, 30)
steami_screen.show()
