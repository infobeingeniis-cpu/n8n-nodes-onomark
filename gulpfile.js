'use strict';

// Standard n8n community-node icon build: copies node icons into dist.
const { src, dest } = require('gulp');

function copyIcons() {
  return src('nodes/**/*.{png,svg}').pipe(dest('dist/nodes'));
}

exports['build:icons'] = copyIcons;
