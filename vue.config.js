module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/night-trips/'
    : '/',
  pages: {
    index: 'src/main.js'
  }
}