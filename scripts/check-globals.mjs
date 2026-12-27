import fs from 'fs'; import * as acorn from 'acorn';
const files=['market-data.js','js/engine/core.js','js/engine/charts.js','js/engine/labs.js','js/engine/exercises.js','js/engine/builders.js','js/content/lessons.js','js/content/glossary.js','js/content/catalog.js','js/content/videos.js','js/config.js','js/access.js','js/store.js','js/app.js'];
const seen={};for(const f of files){const ast=acorn.parse(fs.readFileSync(f,'utf8'),{ecmaVersion:'latest'});
for(const n of ast.body){const names=n.type==='FunctionDeclaration'?[n.id.name]:n.type==='VariableDeclaration'?n.declarations.map(d=>d.id.name).filter(Boolean):n.type==='ClassDeclaration'?[n.id.name]:[];
for(const x of names){if(seen[x])console.log('DUP',x,seen[x],f);seen[x]=f}}}console.log('checked',Object.keys(seen).length)
