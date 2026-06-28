const DEVICE_URL = "http://10.0.0.183";

function setActiveButton(isOn) {
  document.getElementById("onBtn").classList.toggle("active", isOn);
  document.getElementById("offBtn").classList.toggle("active", !isOn);
}

async function callDevice(path) {
  try {
    const response = await fetch(DEVICE_URL + path);
    const data = await response.json();

    document.getElementById("statusBox").innerText =
      JSON.stringify(data, null, 2);

    if (data.power === "ON") setActiveButton(true);
    if (data.power === "OFF") setActiveButton(false);

    return data;
  } catch {
    document.getElementById("statusBox").innerText =
      "Device unreachable.\nCheck ESP32 IP and Wi-Fi.";
  }
}

async function turnOn() {
  await callDevice("/on");
}

async function turnOff() {
  await callDevice("/off");
}

async function changeBrightness(value) {
  document.getElementById("brightnessText").innerText = value;
  await callDevice("/brightness?value=" + value);
}

function refreshStatus() {
  callDevice("/status");
}

refreshStatus();
setInterval(refreshStatus, 3000);