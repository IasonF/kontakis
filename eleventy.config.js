module.exports = function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy("assets");
  eleventyConfig.addPassthroughCopy({ "src/_redirects": "_redirects", "src/_headers": "_headers" });
  eleventyConfig.addPassthroughCopy({
    "node_modules/bootstrap/dist/css/bootstrap.min.css": "assets/vendor/bootstrap/bootstrap.min.css",
    "node_modules/@fontsource/fira-sans/files/fira-sans-{greek,latin}-{400,500}-normal.woff2": "assets/fonts",
    "node_modules/@fontsource/fira-sans-extra-condensed/files/fira-sans-extra-condensed-{greek,latin}-{600,700}-normal.woff2": "assets/fonts",
  });

  eleventyConfig.addGlobalData("year", () => new Date().getFullYear());

  eleventyConfig.addCollection("portfolios", (collectionApi) =>
    collectionApi.getFilteredByTag("portfolios").sort((a, b) => a.data.order - b.data.order)
  );

  return {
    markdownTemplateEngine: "njk",
    templateFormats: ["html", "njk", "md"],
    dir: {
      input: "src",
      output: "_site",
    },
  };
};
