// ===============================
// MOBILE MENU
// ===============================

const menuToggle =
    document.getElementById("menuToggle");

const nav =
    document.getElementById("nav");


menuToggle.addEventListener("click", () => {

    nav.classList.toggle("active");

});


// Close mobile menu

document.querySelectorAll("#nav a")
    .forEach(link => {

        link.addEventListener("click", () => {

            nav.classList.remove("active");

        });

    });



// ===============================
// ORDER BUTTON
// ===============================

const orderButtons =
    document.querySelectorAll(".order-btn");


orderButtons.forEach(button => {

    button.addEventListener("click", () => {

        const card =
            button.closest(".food-card");

        const food =
            card.querySelector("h3").textContent;

        const price =
            card.querySelector("strong").textContent;


        alert(
            "GOHAR RESTAURANT\n\n" +
            "Selected Item: " + food + "\n" +
            "Price: " + price + "\n\n" +
            "Thank you for your order!"
        );

    });

});



// ===============================
// CARD SCROLL ANIMATION
// ===============================

const cards =
    document.querySelectorAll(".food-card");


const observer =
    new IntersectionObserver(

        (entries) => {

            entries.forEach(entry => {

                if (entry.isIntersecting) {

                    entry.target.classList.add("show");

                    observer.unobserve(entry.target);

                }

            });

        },

        {
            threshold: 0.15
        }

    );


cards.forEach(card => {

    observer.observe(card);

});