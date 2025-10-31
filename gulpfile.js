// npm install gulp --save-dev
const gulp = require('gulp');
// npm install gulp-sass sass --save-dev
const sass = require('gulp-sass')(require('sass'));
// npm install gulp-concat --save-dev
const concat = require('gulp-concat');
// npm install --save-dev gulp-postcss autoprefixer
const postcss = require('gulp-postcss');
const autoprefixer = require('autoprefixer');
// npm install --save-dev gulp-imagemin imagemin-jpegtran imagemin-optipng
const imagemin = require('gulp-imagemin');
const imageminMozjpeg = require('imagemin-mozjpeg');
const imageminOptipng = require('imagemin-optipng');
// npm install --save-dev gulp-clean
const clean = require('gulp-clean');
// npm install --save-dev browser-sync
const browserSync = require('browser-sync').create();

// Gulp task to compile SASS files to CSS
gulp.task('sass', function () {
  return gulp.src('src/scss/style.scss')
    .pipe(sass().on('error', sass.logError))
    .pipe(gulp.dest('dist/css'))
    .pipe(browserSync.stream());
});
// npx gulp sass

// Gulp task to concatenate multiple JavaScript files into one
gulp.task('concat-js', function () {
  return gulp.src('src/js/*.js')
    .pipe(concat('all.js'))
    .pipe(gulp.dest('dist'))
    .pipe(browserSync.stream());
});
// npx gulp concat-js

// Gulp task to add vendor prefixes to CSS using Autoprefixer
gulp.task('autoprefix', function () {
  return gulp.src('dist/css/style.css')
    .pipe(postcss([autoprefixer()]))
    .pipe(gulp.dest('dist/css'))
    .pipe(browserSync.stream());
});
// npx gulp autoprefix

// Gulp task to optimize PNG and JPG images
gulp.task('images', function () {
  return gulp.src('src/images/**/*')
    .pipe(imagemin([
      imageminMozjpeg({ quality: 75, progressive: true }),
      imageminOptipng({ optimizationLevel: 5 })
    ]))
    .pipe(gulp.dest('dist/images'));
});
// npx gulp images

// Gulp task to clean .js files from dist
gulp.task('clean', function () {
  return gulp.src('dist', { read: false, allowEmpty: true })
    .pipe(clean());
});
// npx gulp clean

// Gulp task to copy assets folder to dist
gulp.task('copy-assets', function () {
  return gulp.src('src/assets/**/*')
    .pipe(gulp.dest('dist/assets'));
});
// npx gulp copy-assets

// Gulp task to watch for file changes
gulp.task('watch', function () {
  browserSync.init({
    server: {
      baseDir: 'dist'
    },
    port: 3000,
    open: true
  });
  gulp.watch('src/scss/**/*.scss', gulp.series('sass', 'autoprefix'));
  gulp.watch('src/js/*.js', gulp.series('concat-js')).on('change', browserSync.reload);
  gulp.watch('src/index.html').on('change', browserSync.reload);
});
// npx gulp watch

// Gulp task to copy index.html to the dist folder
gulp.task('copy-html', function () {
  return gulp.src('src/index.html')
    .pipe(gulp.dest('dist'));
});

// Gulp build task (runs multiple tasks in parallel)
gulp.task('build', gulp.parallel('sass', 'autoprefix', 'images'));
// npx gulp build

// Default task to run all together
gulp.task('default', gulp.series('clean', 'sass', 'autoprefix', 'images', 'copy-assets', 'copy-html', 'watch'));
// npx gulp