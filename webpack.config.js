const webpackConfig = require('@nextcloud/webpack-vue-config')

module.exports = webpackConfig
webpackConfig.module.rules.push({ test: /\.m?js/, resolve: { fullySpecified: false } })
