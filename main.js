document.addEventListener("DOMContentLoaded", () => {
    const exploreBtn = document.getElementById("exploreBtn");
    const skySection = document.getElementById("tonightSky");
  
    exploreBtn.addEventListener("click", () => {
      skySection.classList.remove("hidden");
  
      skySection.scrollIntoView({
        behavior: "smooth"
      });
    });
  });
  