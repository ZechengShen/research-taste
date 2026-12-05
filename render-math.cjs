// Converts TeX into self-contained SVG paths; no external fonts or CDN at reading time.
const {mathjax}=require('mathjax-full/js/mathjax.js');
const {TeX}=require('mathjax-full/js/input/tex.js');
const {SVG}=require('mathjax-full/js/output/svg.js');
const {liteAdaptor}=require('mathjax-full/js/adaptors/liteAdaptor.js');
const {RegisterHTMLHandler}=require('mathjax-full/js/handlers/html.js');
const {AllPackages}=require('mathjax-full/js/input/tex/AllPackages.js');
const fs=require('fs');
const adaptor=liteAdaptor(); RegisterHTMLHandler(adaptor);
const tex=new TeX({packages:AllPackages});
const svg=new SVG({fontCache:'none'});
const doc=mathjax.document('',{InputJax:tex,OutputJax:svg});
const records=JSON.parse(fs.readFileSync(0,'utf8'));
const output=records.map(({tex,display})=>{
 const node=doc.convert(tex,{display,em:16,ex:8,containerWidth:1100});
 const str=adaptor.outerHTML(node);
 if(str.includes('data-mjx-error')) throw new Error('TeX error: '+tex);
 return str;
});
process.stdout.write(JSON.stringify(output));
