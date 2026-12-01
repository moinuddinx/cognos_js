define(
    [
        "./color_box.js",
        "./prompt_reader.js"
    ],
    function (createColorBox, createPromptReader) {
        "use strict";

        class PageModule {
            load(oPage) {
                this.cleanupColorBox = createColorBox(oPage);
                this.cleanupPromptReader = createPromptReader(oPage);
            }

            destroy() {
                this.cleanupColorBox?.();
                this.cleanupPromptReader?.();
            }
        }

        return PageModule;
    }
);