let mesures: number[] = []
for (let count = 0; count < 10; count++) {
    mesures.push(Math.roundDecimals(sensors.temperature(), 1))
    pause(200)
}
console.log("Mesures : " + convertToText(mesures))
console.log("Minimum : " + extras.listValue(ListValue.Smallest, mesures))
console.log("Maximum : " + extras.listValue(ListValue.Largest, mesures))
console.log("Moyenne : " + Math.roundDecimals(extras.listValue(ListValue.Sum, mesures) / mesures.length, 2))
