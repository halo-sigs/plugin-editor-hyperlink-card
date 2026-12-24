import "@halo-dev/hyperlink-card/index.css";
import { definePlugin } from "@halo-dev/ui-shared";
import "./styles.css";

export default definePlugin({
  components: {},
  routes: [],
  extensionPoints: {
    "default:editor:extension:create": async () => {
      const { TextBubbleExtension, HyperlinkCardExtension, HyperlinkInlineCardExtension } =
        await import("./editor");
      return [TextBubbleExtension, HyperlinkCardExtension, HyperlinkInlineCardExtension];
    },
  },
});
