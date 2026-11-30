const photoButtons = document.querySelectorAll(
    ".about__photo-button"
);

function closePhotos() {
    photoButtons.forEach(function(button) {
        button.classList.remove("is-expanded");
        button.setAttribute("aria-expanded", "false");
    });
}

document.addEventListener("click", function(event) {
         const clickedPhoto = event.target.closest(
        ".about__photo-button"
    );

    if (clickedPhoto) {
          const wasExpanded = clickedPhoto.classList.contains(
            "is-expanded"
           );

       closePhotos();

      if (!wasExpanded) {
            clickedPhoto.classList.add("is-expanded");
            clickedPhoto.setAttribute("aria-expanded", "true");
        }
    } else {
      closePhotos();
    }
});
document.addEventListener("keydown", function(event) {
    if (event.key === "Escape") {
        closePhotos();
    }
});
