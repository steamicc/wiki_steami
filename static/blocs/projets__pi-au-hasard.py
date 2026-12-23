from steami import Screen
import random

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
steami_screen.show()
steami_screen.rect(steami_screen.u(29), steami_screen.u(29), steami_screen.u(70), steami_screen.u(70), color=(153, 153, 153))
steami_screen.circle(steami_screen.u(64), steami_screen.u(64), steami_screen.u(35), color=(153, 153, 153))
points = 0
dedans = 0
while points < 20000:
    for count in range(40):
        x = 2 * random.random() - 1
        y = 2 * random.random() - 1
        points = points + 1
        if x * x + y * y <= 1:
            dedans = dedans + 1
            steami_screen.pixel(steami_screen.u(64 + 35 * x), steami_screen.u(64 + 35 * y), color=(255, 255, 85))
        else:
            steami_screen.pixel(steami_screen.u(64 + 35 * x), steami_screen.u(64 + 35 * y), color=(85, 85, 255))
    valeur = 4 * (dedans / points)
    steami_screen.rect(steami_screen.u(0), steami_screen.u(0), steami_screen.u(128), steami_screen.u(28), color=(0, 0, 0), fill=True)
    steami_screen.rect(steami_screen.u(0), steami_screen.u(100), steami_screen.u(128), steami_screen.u(28), color=(0, 0, 0), fill=True)
    steami_screen.title('pi = ' + str(round(valeur, 4)))
    steami_screen.subtitle(*str(str(points) + ' points').split('\n'))
    steami_screen.show()
    if points % 1000 == 0:
        print('pi = ' + str(round(valeur, 4)))
