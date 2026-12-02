const { PHASE_DEVELOPMENT_SERVER } = require("next/constants");

module.exports = (phase) => ({
  output: "export",
  images: { unoptimized: true },
  outputFileTracingRoot: __dirname,
  // Keep the development server's module graph separate from production builds.
  distDir: phase === PHASE_DEVELOPMENT_SERVER ? ".next-dev" : ".next",
});
