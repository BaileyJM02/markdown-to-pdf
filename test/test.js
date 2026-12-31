#!/usr/bin/env node
'use strict';

const assert = require('assert');
const MarkdownToPDF = require('../src/markdown-to-pdf');

const converter = new MarkdownToPDF({template: '{{{content}}}'});
const countMath = markdown => (converter._convertToHtml(markdown, '').match(/<mjx-container/g) || []).length;

const math = ['$x^2$', '$`x^2`$', 'a $$x^2$$ b', '$$\na\n+ b\n$$', '- a\n  $$\n  b\n  $$', '> $$\n> a\n> $$', '```math\nx^2\n```'];
const plain = ['$5 and $10', '$HOME/$PATH', '$5 `$HOME`', '`$x$`', '\\$x\\$', '$$ unclosed\n\ntext $$', '```sh\n$a$\n```'];

for(const markdown of math) assert.strictEqual(countMath(markdown), 1, markdown);
for(const markdown of plain) assert.strictEqual(countMath(markdown), 0, markdown);
