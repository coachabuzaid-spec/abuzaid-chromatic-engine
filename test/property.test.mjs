import test from 'node:test';
import assert from 'node:assert/strict';
import {contrast,auditPalette,bestMonochromeText} from '../src/index.mjs';
test('10000 seeded opaque color pairs',()=>{
 let seed=127;const rand=()=>{seed=(Math.imul(seed,1664525)+1013904223)>>>0;return seed/4294967296;};
 const hex=()=> '#'+Math.floor(rand()*0x1000000).toString(16).padStart(6,'0');
 for(let i=0;i<10000;i++){
  const x=hex(),y=hex(),r=contrast(x,y);
  assert.ok(r>=1&&r<=21);assert.equal(r,contrast(y,x));assert.equal(contrast(x,x),1);
  assert.ok(contrast(bestMonochromeText(x),x)>=4.5);
  const q=auditPalette([{id:'test',foreground:x,background:y}]).results[0];
  assert.equal(q.aa,r>=4.5);assert.equal(q.aaa,r>=7);
  if(!q.aa)assert.ok(q.suggestedRatio>=4.5);
 }
});