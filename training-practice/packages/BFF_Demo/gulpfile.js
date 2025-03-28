import gulp from 'gulp';
import gulpIf from 'gulp-if';
import swc from 'gulp-swc';
import uglify from 'gulp-uglify';

const isProduction = process.env.NODE_ENV === 'production';
const mainDir = 'src/server/**'
const destDir = 'dist'
gulp.task('main', ()=> {
    return gulp.src(mainDir)
        .pipe(swc())
        .pipe(gulpIf(isProduction, uglify()))
        .pipe(gulp.dest(destDir))
})
