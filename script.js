async function loadData() {
  const response = await fetch("data.json");
  return await response.json();
}

function randomPick(arr) {
  return arr[Math.floor(Math.random() * arr.length)];
}

async function generatePrompt() {
  const data = await loadData();

  const theme = randomPick(data.themes);
  const step = randomPick(data.steps);
  const duration = document.getElementById("duration").value;
  const speed = document.getElementById("speed").value;

  let speedText = "", speedZh = "";
  switch (speed) {
    case "2x":
      speedText = "double speed, energetic motion";
      speedZh = "2倍速度、節奏明快";
      break;
    case "4x":
      speedText = "ultra-fast animation speed, highly dynamic";
      speedZh = "4倍速度、畫面節奏極快";
      break;
    default:
      speedText = "normal artistic tempo";
      speedZh = "正常節奏";
  }

  const promptEn = `A cinematic top-down view of a sand artist performing "${theme.name}" — ${step.prompt}, ${duration}-second ${speedText}, smooth lighting transitions, warm tone, 4K, 16:9.`;
  const promptZh = `主題：「${theme.zh}」，階段：「${step.zh}」，長度：約${duration}秒，${speedZh}。`;

  document.getElementById("prompt-en").textContent = promptEn;
  document.getElementById("prompt-zh").textContent = promptZh;
}

document.getElementById("generate").addEventListener("click", generatePrompt);
document.getElementById("copy").addEventListener("click", () => {
  const text = document.getElementById("prompt-en").textContent + "\n\n" + document.getElementById("prompt-zh").textContent;
  navigator.clipboard.writeText(text);
  alert("✅ Prompt copied!");
});
