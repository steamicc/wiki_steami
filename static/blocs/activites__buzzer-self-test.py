from steami import Microphone
from steami import Screen
import utime
from steami import tone
from steami import no_tone

steami_screen = Screen()
steami_screen.begin()
steami_microphone = Microphone()

def afficher_son(jouee):
    steami_screen.clear()
    steami_screen.title('TEST BUZZER')
    steami_screen.value(str(jouee), unit='Hz')
    steami_screen.subtitle('Son joué')
    steami_screen.show()

def afficher_bilan(reussis, verdict):
    steami_screen.clear()
    steami_screen.title('TEST BUZZER')
    steami_screen.value(verdict, unit='')
    steami_screen.subtitle(*str(str(reussis) + '/3 sons\nRESET : refaire').split('\n'))
    steami_screen.show()

def tester_son(jouee):
    afficher_son(jouee)
    tone(int(jouee), int(0))
    utime.sleep_ms(100)
    mesures = []
    for count in range(3):
        mesure = steami_microphone.frequency()
        if mesure != mesure:
            mesure = 0
        mesures.append(mesure)
    niveau = steami_microphone.read()
    no_tone()
    if niveau != niveau:
        niveau = 0
    entendue = sum(mesures)
    entendue = entendue - min(mesures)
    entendue = entendue - max(mesures)
    resultat = 0
    if entendue >= jouee * 0.99 and entendue <= jouee * 1.01:
        verdict = 'OK'
        resultat = 1
    elif entendue == 0:
        verdict = 'ÉCHEC (trop faible)'
    else:
        verdict = 'ÉCHEC'
        rang = round(entendue / jouee)
        multiple = rang * jouee
        if rang >= 2:
            if entendue >= multiple * 0.99 and entendue <= multiple * 1.01:
                verdict = 'ÉCHEC (harmonique x' + str(rang) + ')'
    print('Joué ' + str(jouee) + ' Hz, entendu ' + str(round(entendue, 1)) + ' Hz (' + str(round(niveau)) + ' dB SPL) : ' + str(verdict))
    utime.sleep_ms(150)
    return resultat

if not steami_microphone.begin():
    print('Pas de microphone : ' + str(steami_microphone.error()))
    steami_screen.clear()
    steami_screen.title('TEST BUZZER')
    steami_screen.subtitle(*str('Pas de micro\n' + str(steami_microphone.error())).split('\n'))
    steami_screen.show()
else:
    steami_microphone.set_window(50)
    utime.sleep_ms(200)
    print('Niveau de fond : ' + str(round(steami_microphone.read(), 1)) + ' dB SPL')
    reussis = 0
    reussis = reussis + tester_son(2000)
    reussis = reussis + tester_son(3000)
    reussis = reussis + tester_son(4000)
    if reussis == 3:
        print('Bilan : 3/3 sons reconnus - AUTO-TEST RÉUSSI')
        afficher_bilan(reussis, 'OK')
    else:
        print('Bilan : ' + str(reussis) + '/3 sons reconnus - AUTO-TEST ÉCHOUÉ')
        afficher_bilan(reussis, 'ÉCHEC')
