import { Config } from "@remotion/cli/config";

// Output / quality defaults. Override per-render on the CLI as needed.
Config.setVideoImageFormat("jpeg");
Config.setOverwriteOutput(true);
Config.setCodec("h264");

// Where `public/` assets (your source videos, images, fonts) are served from.
Config.setPublicDir("./public");
