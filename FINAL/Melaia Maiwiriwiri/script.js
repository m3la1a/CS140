
/* AI-assisted JavaScript: Homepage photo slideshow */

let slideIndex = 0;

function showSlides() {
    const slides = document.getElementsByClassName("mySlides");

    if (slides.length === 0) {
        return;
    }

    for (let i = 0; i < slides.length; i++) {
        slides[i].style.display = "none";
    }

    slideIndex++;

    if (slideIndex > slides.length) {
        slideIndex = 1;
    }

    slides[slideIndex - 1].style.display = "block";

    setTimeout(showSlides, 2000);
}

showSlides();


/* AI-assisted JavaScript: Form demonstration.
   This demo does not send or store the information. */

const fijiForm = document.getElementById("fijiForm");

if (fijiForm) {
    fijiForm.addEventListener("submit", function(event) {
        event.preventDefault();

        const name = document.getElementById("name").value;

        document.getElementById("formMessage").textContent =
            "Thank you, " + name +
            "! Your form demonstration is complete.";

        fijiForm.reset();
        fijiForm.style.display = "none";
    });
}
