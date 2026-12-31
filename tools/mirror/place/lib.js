const fs=require('fs');const{Resvg}=require('@resvg/resvg-js');const{JSDOM}=require('jsdom');
const REPO=require('path').join(__dirname,'../../..');process.chdir(__dirname);
const FONTS=['r400','r500','r700','r800','i500'].map(f=>__dirname+'/font/'+f+'.ttf');
const CSS=`text{font-family:'Alegreya Sans';text-anchor:middle;fill:#17191f}.k1{font-size:29px;font-weight:500}.k2{font-size:32px;font-weight:500}.k3{font-size:38px;font-weight:700}.k4{font-size:49px;font-weight:800}.k5{font-size:67px;font-weight:800}`;
const SIZE={k0:[10.5,500],k1:[29,500],k2:[32,500],k3:[38,700],k4:[49,800],k5:[67,800]};
const mapOf=html=>{const i=html.indexOf('<svg id="map"');const j=html.indexOf('</svg></div><div id="dots"',i);return html.slice(i,j+6)};
const render=(svg,opt={})=>{const r=new Resvg(svg,{font:{fontFiles:FONTS,loadSystemFonts:false,defaultFontFamily:'Alegreya Sans'},...opt});return r.render()};
// font size and weight of a .p or .name
const face=g=>{const c=g.getAttribute('class')||'',st=g.getAttribute('style')||'',m=/font-size:([\d.]+)px/.exec(st);
 if(/\bname\b/.test(c))return[+m[1],800];const k=c.match(/k\d/)[0];let[s,w]=SIZE[k];if(m)s=+m[1];return[s,w]};
module.exports={fs,Resvg,JSDOM,REPO,FONTS,CSS,SIZE,mapOf,render,face};
