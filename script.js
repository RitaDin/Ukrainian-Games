
// Game gallery lightbox

const lightbox = document.createElement("dialog");

lightbox.className = "lightbox";

lightbox.innerHTML = `
    <button class="lightbox-close" aria-label="Close image">×</button>
    <img src="" alt="">
`;

document.body.appendChild(lightbox);

const lightboxImage = lightbox.querySelector("img");
const closeButton = lightbox.querySelector(".lightbox-close");

document.querySelectorAll(".detail-gallery img").forEach(image => {

    image.tabIndex = 0;

    function openImage() {
        lightboxImage.src = image.src;
        lightboxImage.alt = image.alt;
        lightbox.showModal();
    }

    image.addEventListener("click", openImage);

    image.addEventListener("keydown", event => {
        if (event.key === "Enter" || event.key === " ") {
            event.preventDefault();
            openImage();
        }
    });

});

closeButton.addEventListener("click", () => {
    lightbox.close();
});

lightbox.addEventListener("click", event => {
    if (event.target === lightbox) {
        lightbox.close();
    }
});
