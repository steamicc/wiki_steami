// Premier programme (température à l'écran) dans les trois parcours,
// partagé par l'accueil (src/pages/index.js) et docs/premiers-pas.md.
export const apercusBlocs = [
  {
    id: 'makecode',
    label: 'MakeCode',
    image: '/blocs/makecode/carte__premier-programme.svg',
    largeur: 850,
    hauteur: 331,
    alt: 'Programme en blocs MakeCode : toujours effacer l’écran, afficher le titre Bonjour, afficher la température arrondie à une décimale en °C, écrire la température dans la console, attendre 1 seconde',
  },
  {
    id: 'vittascience',
    label: 'Vittascience',
    image: '/blocs/carte__premier-programme.svg',
    largeur: 878,
    hauteur: 571,
    alt: 'Programme en blocs Vittascience : répéter indéfiniment, effacer l’écran, dessiner le titre Bonjour, dessiner la température arrondie à une décimale en °C sans étiquette ni couleur, actualiser l’écran, écrire la température dans la console, attendre 1 seconde',
  },
];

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
