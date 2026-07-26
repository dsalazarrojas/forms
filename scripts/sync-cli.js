#!/usr/bin/env node
'use strict';

const fs = require('fs');
const path = require('path');

const root = path.resolve(__dirname, '..');
fs.copyFileSync(path.join(root, 'cli', 'gic-forms.js'), path.join(root, 'skills', 'gic-forms', 'scripts', 'gic-forms.js'));
