const alarms = [
  "系统运行正常，暂无严重报警",
  "浊度波动监测中",
  "设备电量状态良好"
];

function randomNumber(min, max, decimals = 1) {
  return (min + Math.random() * (max - min)).toFixed(decimals);
}

function updateData() {
  document.getElementById("temp").innerText = randomNumber(22, 30, 1);
  document.getElementById("turbidity").innerText = randomNumber(45, 160, 0);
  document.getElementById("salinity").innerText = randomNumber(29, 35, 1);
  document.getElementById("battery").innerText = randomNumber(75, 100, 0);
  document.getElementById("time").innerText = new Date().toLocaleString();

  const alarmList = document.getElementById("alarmList");
  alarmList.innerHTML = alarms.map(item => `<li>${item}</li>`).join("");
}

updateData();
setInterval(updateData, 3000);
