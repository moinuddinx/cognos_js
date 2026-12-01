
define(function () {
    "use strict";

    class PageModule {
        load(oPage) {
            alert("AMD Page Module loaded successfully!");

            console.log("Page:", oPage);
        }

        show(oPage) {
            console.log("Page displayed");
        }

        hide(oPage) {
            console.log("Page hidden");
        }

        destroy(oPage) {
            console.log("Page destroyed");
        }
    }

    return PageModule;
});
