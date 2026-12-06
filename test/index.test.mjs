import test from 'node:test';import assert from 'node:assert/strict';
import {parseHex,luminance,contrast,evaluateText,bestMonochromeText} from '../src/index.mjs';
test('shorthand',()=>assert.deepEqual(parseHex('#abc'),[170,187,204]));
test('extremes',()=>{assert.equal(luminance('#000'),0);assert.equal(luminance('#fff'),1);assert.equal(contrast('#fff','#000'),21)});
test('symmetry and identity',()=>{assert.equal(contrast('#abc','#abc'),1);assert.equal(contrast('#abc','#456'),contrast('#456','#abc'))});
test('text thresholds',()=>{assert.equal(evaluateText('#777','#fff').aa,false);assert.equal(evaluateText('#777','#fff',{large:true}).aa,true)});
test('best text',()=>{assert.equal(bestMonochromeText('#fff'),'#000000');assert.equal(bestMonochromeText('#000'),'#ffffff')});
test('invalid inputs',()=>{for(const x of ['red','#abcd','#ggg',null])assert.throws(()=>parseHex(x))});
