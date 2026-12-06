import test from 'node:test';import assert from 'node:assert/strict';import * as m from '../src/index.mjs';
test('strict large-text flag',()=>assert.throws(()=>m.evaluateText('#777','#fff',{large:'false'})));
test('contrast symmetry and bounds for representative pairs',()=>{for(const a of ['#000','#fff','#777','#abc','#ff0000'])for(const b of ['#000','#fff','#123456']){const r=m.contrast(a,b);assert.ok(r>=1&&r<=21);assert.equal(r,m.contrast(b,a))}});
test('no rounding before threshold comparisons',()=>{const a=m.evaluateText('#777','#fff');assert.equal(a.aa,false);assert.ok(a.ratio<4.5)});
test('rejects alpha and non-hex inputs',()=>{for(const x of ['#abcd','#11223344','red',' #fff',null])assert.throws(()=>m.parseHex(x))});
