from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.title('Hello World')
steami_screen.text('<3', at='CENTER')
steami_screen.text('------------', at='S')
steami_screen.show()
