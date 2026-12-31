import test from 'node:test';
import assert from 'node:assert/strict';
import fs from 'node:fs';

test('previews and the canonical share the published address',()=>{
  const layout=fs.readFileSync('app/layout.tsx','utf8');
  assert.match(layout,/const canonical="https:\/\/chrisizworski\.com\/national-tools\/fort-madison-live\/";/);
  assert.match(layout,/metadataBase:new URL\(canonical\)/);
  assert.doesNotMatch(layout,/vercel\.app/);
});

test('X visibly credits the creator while retaining the original topic and undated preview',()=>{
  const og=fs.readFileSync('app/opengraph-image.tsx','utf8'), twitter=fs.readFileSync('app/twitter-image.tsx','utf8');
  assert.match(og,/export const alt="Fort Madison Live: trains, barges and swing bridge openings";/);
  assert.match(twitter,/export const alt="Fort Madison Live: trains, barges and swing bridge openings[.] Tool by Chris Izworski[.]";/);
  assert.ok(twitter.includes('>Chris Izworski</span>'));
  for(const source of [og,twitter]) {
    assert.doesNotMatch(source,/<br\s*\/>|new Date\(/);
  }
});

test('the tool names its maker apart from its data sources',()=>{
  const page=fs.readFileSync('app/page.tsx','utf8'), layout=fs.readFileSync('app/layout.tsx','utf8');
  assert.match(page,/Built by <a rel="author" href="https:\/\/chrisizworski\.com\/chris-izworski\/">Chris Izworski<\/a>/);
  assert.match(page,/author:\{"@id":"https:\/\/chrisizworski\.com\/#person"\}/);
  assert.match(page,/"@type":"Person","@id":"https:\/\/chrisizworski\.com\/#person",name:"Chris Izworski"/);
  assert.match(layout,/authors:\[\{name:"Chris Izworski"/);
  assert.match(layout,/title:\{default:"[^"]+ \| Chris Izworski",template:/,'the page title names its maker');
});
