import presetHaloDesignTokens from "@halo-dev/design-tokens/unocss";
import { defineConfig, presetWind4, transformerCompileClass } from "unocss";

const pluginLayer = "halo-plugins.editor-hyperlink-card";
const haloDesignTokens = presetHaloDesignTokens({ preset: "wind4" });

export default defineConfig({
  presets: [
    presetWind4({
      dark: {
        dark: '[data-theme="dark"]',
      },
      variablePrefix: "editor-hyperlink-card-",
      preflights: {
        reset: false,
        theme: false,
        property: false,
      },
    }),
    {
      ...haloDesignTokens,
      preflights: [],
    },
  ],
  rules: [
    [/^rounded-xl$/, () => ({ "border-radius": "var(--ui-radius-xl)" })],
    [
      /^text-control-md$/,
      () => ({
        "font-size": "var(--ui-control-font-size-md)",
        "line-height": "var(--ui-control-line-height-md)",
      }),
    ],
  ],
  postprocess: [
    (util) => {
      if (util.selector?.startsWith("@property --un-")) {
        util.selector = util.selector.replace(
          "@property --un-",
          "@property --editor-hyperlink-card-"
        );
      }
      return util;
    },
  ],
  transformers: [transformerCompileClass()],
  outputToCssLayers: {
    cssLayerName: (layer) =>
      layer === "default" ? `${pluginLayer}.utilities` : `${pluginLayer}.${layer}`,
  },
});
