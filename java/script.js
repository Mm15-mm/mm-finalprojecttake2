function showQATab(tabName, clickedButton) {
  document.getElementById("questions").hidden = true;
  document.getElementById("answers").hidden = true;

  document.getElementById(tabName).hidden = false;

  document.querySelectorAll(".qa-tab").forEach(function(button) {
    button.classList.remove("active");
  });

  clickedButton.classList.add("active");
}