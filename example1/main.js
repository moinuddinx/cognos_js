define(
    [
        "./color_box",
        "./prompt_reader"
    ],
    function (createColorBox, createPromptReader) {
        "use strict";

        class PageModule {
            load(oPage) {
                this.cleanupColorBox = createColorBox();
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