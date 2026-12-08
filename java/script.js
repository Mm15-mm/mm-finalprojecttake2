// QUESTIONS AND ANSWERS TABS

document.addEventListener("DOMContentLoaded", function () {
  const qaButtons = document.querySelectorAll(".qa-tab");
  const qaPanels = document.querySelectorAll(".qa-panel");

  qaButtons.forEach(function (button) {
    button.addEventListener("click", function () {

      // Remove active style from both buttons
      qaButtons.forEach(function (tab) {
        tab.classList.remove("active");
      });

      // Hide both panels
      qaPanels.forEach(function (panel) {
        panel.hidden = true;
      });

      // Activate the clicked button
      button.classList.add("active");

      // Open the matching panel
      const panelId = button.getAttribute("data-qa");
      const selectedPanel = document.getElementById(panelId);

      if (selectedPanel) {
        selectedPanel.hidden = false;
      }
    });
  });
});