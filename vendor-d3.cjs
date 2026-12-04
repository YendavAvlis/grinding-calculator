const fs = require('node:fs');
const path = require('node:path');
const root = path.join(__dirname, 'node_modules', 'd3');
fs.mkdirSync(path.join(__dirname,'vendor'), {recursive:true});
fs.copyFileSync(path.join(root,'dist','d3.min.js'),path.join(__dirname,'vendor','d3.min.js'));
fs.copyFileSync(path.join(root,'LICENSE'),path.join(__dirname,'vendor','D3-LICENSE.txt'));
console.log('D3 v7.9.0 vendored locally. Deploy vendor/ with the application.');
