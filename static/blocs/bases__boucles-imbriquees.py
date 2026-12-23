from steami import Screen

steami_screen = Screen()
steami_screen.begin()

steami_screen.clear()
for ligne in range(0, 8, 1):
    for colonne in range(0, 8, 1):
        if (ligne + colonne) % 2 == 0:
            steami_screen.rect(steami_screen.u(16 * colonne), steami_screen.u(16 * ligne), steami_screen.u(16), steami_screen.u(16), color=(255, 255, 85), fill=True)
        else:
            steami_screen.rect(steami_screen.u(16 * colonne), steami_screen.u(16 * ligne), steami_screen.u(16), steami_screen.u(16), color=(85, 85, 255), fill=True)
steami_screen.show()
print('64 cases')
