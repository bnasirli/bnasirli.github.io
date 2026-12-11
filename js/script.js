(function () {
  function markMissing(img) {
    var photo = img.closest(".project-photo");
    if (!photo) {
      return;
    }
    photo.classList.add("is-missing");
    img.alt = "";
  }

  document.querySelectorAll(".project-photo img").forEach(function (img) {
    if (img.complete && img.naturalWidth === 0) {
      markMissing(img);
      return;
    }
    img.addEventListener("error", function () {
      markMissing(img);
    });
  });
})();
