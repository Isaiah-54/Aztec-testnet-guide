document.addEventListener("DOMContentLoaded", () => {
  const copyButton = document.getElementById("copy-url-btn");
  copyButton.addEventListener("click", () => {
    navigator.clipboard.writeText("https://play.aztec.network/latest/");
    alert("Playground URL copied to clipboard!");
  });
});
