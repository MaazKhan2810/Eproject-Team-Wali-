$(document).ready(function () {

Fancybox.bind("[data-fancybox]", {
  // Your custom options
});


  

    // NAVBAR SCROLL EFFECT
    $(window).on("scroll", function () {
        if ($(this).scrollTop() > 40) {
            $(".main-navbar").addClass("scrolled");
        } else {
            $(".main-navbar").removeClass("scrolled");
        }

        // ACTIVE MENU LINK
        let currentSection = "";
        $("main section[id]").each(function () {
            let sectionTop = $(this).offset().top - 130;
            if ($(window).scrollTop() >= sectionTop) {
                currentSection = $(this).attr("id");
            }
        });

        $(".nav-link").removeClass("active");
        $('.nav-link[href="#' + currentSection + '"]').addClass("active");
    });

   

  
    // GEOLOCATION BUTTON + GOOGLE MAP
    $("#locationBtn").on("click", function () {
        let message = $("#locationMessage");

        if (!navigator.geolocation) {
            message.text("Geolocation is not supported by this browser.");
            return;
        }

        message.text("Requesting your location... Please allow location access.");

        navigator.geolocation.getCurrentPosition(
            function (position) {
                let latitude = position.coords.latitude;
                let longitude = position.coords.longitude;

                $("#mountainMap").attr(
                    "src",
                    "https://www.google.com/maps?q=" + latitude + "," + longitude + "&z=11&output=embed"
                );

                message.text("Your location is displayed on the map.");
                updateTicker(latitude.toFixed(3) + ", " + longitude.toFixed(3));
            },
            function (error) {
                if (error.code === error.PERMISSION_DENIED) {
                    message.text("Location permission was denied. You can enable it in your browser settings.");
                } else if (error.code === error.POSITION_UNAVAILABLE) {
                    message.text("Your location is currently unavailable.");
                } else if (error.code === error.TIMEOUT) {
                    message.text("Location request timed out. Please try again.");
                } else {
                    message.text("Unable to get your location.");
                }
            },
            {
                enableHighAccuracy: true,
                timeout: 10000,
                maximumAge: 60000
            }
        );
    });

   const form = document.getElementById("contactForm");

const rules = {
    userName: [/^\p{L}[\p{L}\p{M} .'-]{2,49}$/u, "Name 3-50 letters are required."],
    userEmail: [/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/, "put correct, e.g. name@example.com"],
    userSubject: [/^[\s\S]{3,100}$/, "Subject 3-100 characters are required."],
    userMessage: [/^[\s\S]{10,500}$/, "Message 10-500 characters are required."]
};

function validate(id) {
    const input = document.getElementById(id);
    const [pattern, message] = rules[id];
    input.setCustomValidity(pattern.test(input.value.trim()) ? "" : message);
}

Object.keys(rules).forEach(id => {
    document.getElementById(id).addEventListener("input", () => validate(id));
});

form.querySelector('button[type="submit"]').addEventListener("click", () => {
    Object.keys(rules).forEach(validate);
});

form.addEventListener("submit", event => {
    event.preventDefault();
    alert("You have submitted contact form");
    form.reset();
});
    

});
