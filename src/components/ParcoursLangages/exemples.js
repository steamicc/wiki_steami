// Premier programme (température à l'écran) dans les deux langages en code,
// partagé par l'accueil (src/pages/index.js) et docs/premiers-pas.md.
export const codeMicroPython = `while True:
    ecran.clear()
    ecran.title('Bonjour')
    ecran.value(round(temp.read(), 1), '°C')
    ecran.show()
    time.sleep(1)`;

export const codeArduino = `void loop() {
  ecran.clear();
  ecran.title("Bonjour");
  ecran.value(temp.read(), "°C");
  ecran.show();
  delay(1000);
}`;
