function convertTemperature() {
  const celciusInput = document.getElementById('degrees').value;
  const fahrenheitOutput = (celciusInput * 9/5) + 32;
  return document.getElementById('output').innerText = `${celciusInput}°C is ${fahrenheitOutput.toFixed(2)}°F`;
}

document.getElementById('convertbtn').addEventListener('click', convertTemperature);