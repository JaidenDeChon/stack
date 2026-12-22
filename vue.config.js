module.exports = {
  lintOnSave: false,
  css: {
    loaderOptions: {
      sass: {
        sassOptions: {
          // Vue CLI 5 marks `lang="sass"` blocks with the legacy Sass API's
          // `indentedSyntax: true`. sass-loader 16 uses the modern API, which
          // reads `syntax` instead, so without this the indented-syntax
          // styles are parsed as SCSS and fail to compile.
          syntax: 'indented',
        },
      },
    },
  },
  configureWebpack: {
    optimization: {
      // Emit webpack's runtime as its own small chunk, so a change to one
      // chunk no longer rewrites (and busts the cache of) the app chunk.
      runtimeChunk: 'single',
    },
  },
};
