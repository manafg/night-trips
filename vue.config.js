module.exports = {
  publicPath: process.env.NODE_ENV === 'production'
    ? '/night-trips/'
    : '/',
  pages: {
    index: {
      entry: 'src/main.js',
      title: 'Night Trips'
    }
  }
}