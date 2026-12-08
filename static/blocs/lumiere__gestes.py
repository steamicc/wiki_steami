from steami import Screen
from steami import Gesture

steami_screen = Screen()
steami_screen.begin()
steami_gesture = Gesture()

while True:
    steami_screen.clear()
    steami_screen.title(steami_gesture.read())
    steami_screen.show()
