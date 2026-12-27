import test from 'node:test';
import assert from 'node:assert/strict';
import {readFileSync} from 'node:fs';
const css=readFileSync(new URL('../public/style.css',import.meta.url),'utf8');
function luminance(hex){const c=hex.replace('#','').match(/../g).map(x=>parseInt(x,16)/255).map(x=>x<=.04045?x/12.92:((x+.055)/1.055)**2.4);return .2126*c[0]+.7152*c[1]+.0722*c[2]}
function contrast(a,b){const x=luminance(a),y=luminance(b);return (Math.max(x,y)+.05)/(Math.min(x,y)+.05)}
function token(name){return css.match(new RegExp('--'+name+':\\s*(#[a-f0-9]{6})','i'))?.[1]}
test('theme text, actions and form boundaries meet contrast targets',()=>{
 for(const foreground of ['ink','muted','accent','cyan','gold-light'])for(const background of ['bg','panel','hover'])assert.ok(contrast(token(foreground),token(background))>=4.5,foreground+' on '+background);
 assert.ok(contrast(token('bg'),token('accent'))>=4.5);
 assert.ok(contrast('#ff7899',token('panel'))>=4.5);
 for(const background of ['panel','bg'])assert.ok(contrast(token('control'),token(background))>=3,'control boundary');
});
test('static pages retain a restrictive CSP and load only bundled assets',()=>{
 for(const file of ['index.html','security.html']){
  const html=readFileSync(new URL('../public/'+file,import.meta.url),'utf8');
  assert.match(html,/default-src 'none'/);assert.match(html,/form-action 'none'/);
  assert.doesNotMatch(html,/<script\b[^>]*>\s*[^<\s]/i);assert.doesNotMatch(html,/\son\w+\s*=/i);
  for(const [,src] of html.matchAll(/(?:src|href)="([^"]+)"/g))assert.ok(!/^https?:|^\/\//.test(src),'external dependency '+src);
 }
});
