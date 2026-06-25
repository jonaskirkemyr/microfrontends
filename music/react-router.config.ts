import type { Config } from "@react-router/dev/config";

export default {
  // This micro frontend is a single-page application served statically by the
  // root Express server, so disable SSR and build a static index.html.
  ssr: false,
} satisfies Config;
