import{test}from'node:test';import assert from'node:assert/strict';import{fresh,fill,validate,traceTiles}from'./core.ts';test('fill boundaries and serialization',()=>{const a=fresh();for(let y=0;y<20;y++)a.tiles[y][10]=1;const b=fill(a,0,0,2);assert.equal(b.tiles[0][9],2);assert.equal(b.tiles[0][11],0);assert.equal(a.tiles[0][0],0);assert.deepEqual(validate(JSON.parse(JSON.stringify(b))),b);assert.throws(()=>fill(a,-1,0,2));});
test('the brush covers skipped cells between pointer events',()=>{
  const cells=traceTiles([29,19],[0,19]);
  assert.equal(cells.length,30);
  assert.deepEqual(cells[9],[20,19]);
  assert.deepEqual(traceTiles([4,4],[7,7]),[[4,4],[5,5],[6,6],[7,7]]);
  assert.deepEqual(traceTiles([2,2],[2,2]),[[2,2]]);
  assert.throws(()=>traceTiles([0,0],[30,0]),/Invalid tile/);
});
