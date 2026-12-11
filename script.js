document.addEventListener("DOMContentLoaded", function () {

    const menuButton = document.querySelector(".menu-toggle");
    const navigation = document.querySelector(".main-nav");

    if (!menuButton || !navigation) {
        return;
    }

    menuButton.addEventListener("click", function () {

        const isOpen =
            menuButton.getAttribute("aria-expanded") === "true";

        menuButton.setAttribute(
            "aria-expanded",
            String(!isOpen)
        );

        navigation.classList.toggle("nav-open");
    });


    navigation.querySelectorAll("a").forEach(function (link) {

        link.addEventListener("click", function () {

            menuButton.setAttribute(
                "aria-expanded",
                "false"
            );

            navigation.classList.remove("nav-open");

        });

    });

});