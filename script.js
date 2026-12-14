  // Show only the section picked in the menu
  const sections = document.querySelectorAll("section");
  const links = document.querySelectorAll("nav a");

  function showSection() {
    let id = location.hash.slice(1);
    if (!document.querySelector("section#" + CSS.escape(id))) id = "home";
    sections.forEach(s => s.hidden = s.id !== id);
    links.forEach(a => a.classList.toggle("active", a.hash === "#" + id));
    window.scrollTo(0, 0);
  }
  window.addEventListener("hashchange", showSection);
  showSection();

  // Farmer form: say thank you, but save nothing
  const dataForm = document.getElementById("dataForm");
  dataForm.addEventListener("submit", function (event) {
    event.preventDefault();   // stop the page from reloading
    dataForm.reset();         // clear the boxes
    document.getElementById("thanks").textContent =
      "Thank you! This is a demo, so your data was not saved.";
  });

  // Demo "AI": it only adds numbers, it does not learn anything
  const aiForm = document.getElementById("aiForm");
  aiForm.addEventListener("submit", function (event) {
    event.preventDefault();
    let brix = 13.3;                                          // starting value
    if (document.getElementById("water").value === "Low") brix += 3.9;
    if (document.getElementById("soil").value === "Sandy") brix += 1.2;
    if (document.getElementById("fert").value === "Yes") brix += 0.7;
    document.getElementById("answer").textContent =
      "Sample sweetness: " + brix.toFixed(1) + " Brix";       // 1 decimal place
  });

  // Remove an old result when the user changes a choice
  aiForm.addEventListener("change", () => document.getElementById("answer").textContent = "");
