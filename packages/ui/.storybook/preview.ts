import type { Preview } from "@storybook/react";
import "../src/themes/styles.css";

const preview: Preview = {
  parameters: {
    controls: { expanded: true },
    layout: "fullscreen"
  }
};

export default preview;
