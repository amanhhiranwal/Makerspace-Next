    import {
        CountUp
    } from "https://cdnjs.cloudflare.com/ajax/libs/countup.js/2.0.7/countUp.js";

    function countStart() {
        const $counters = document.querySelectorAll(".js-count-up"),
            options = {
                useEasing: true,
                useGrouping: true,
                separator: ",",
                decimal: ".",
                suffix: "+",
            };

        $counters.forEach((item) => {
            const value = item.dataset.value;
            // reset text before starting again
            item.textContent = "0";
            const counter = new CountUp(item, value, options);
            counter.start();
        });
    }
    // when scrolled down into view
    new Waypoint({
        element: document.querySelector(".level"),
        handler: function(direction) {
            if (direction === "down") {
                countStart();
            }
        },
        offset: "60%",
    });

    new Waypoint({
        element: document.querySelector(".level"),
        handler: function(direction) {
            if (direction === "up") {
                countStart();
            }
        },
        offset: "60%",
    });
