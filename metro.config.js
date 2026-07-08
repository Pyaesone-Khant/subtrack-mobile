const { getDefaultConfig } = require("expo/metro-config");
const { withNativeWind } = require('nativewind/metro');
const path = require("path");

const config = getDefaultConfig(__dirname)

config.resolver.alias = {
    "@": path.resolve(__dirname),
};

// Ensure source extensions are included
config.resolver.sourceExts = [...config.resolver.sourceExts, "cjs", "mjs"];

module.exports = withNativeWind(config, { input: './global.css' })