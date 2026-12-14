import test from 'node:test';import assert from 'node:assert/strict';import {routes} from '../src/config/routes.mjs';import {filterEntries} from '../src/utils/filter.mjs';import {track} from '../src/services/analytics.mjs';import {projects} from '../src/data/projects.mjs';
test('route inventory unique',()=>{assert.equal(new Set(routes.map(r=>r.href)).size,6);assert.ok(routes.some(r=>r.href==='/blueprintlab'));});
test('filter preserves all or selected entries',()=>{const rows=[{category:'a'},{category:'b'}];assert.deepEqual(filterEntries(rows,'all'),rows);assert.deepEqual(filterEntries(rows,'a'),[rows[0]]);assert.deepEqual(filterEntries(rows,'missing'),[]);});
test('analytics cannot send traffic',()=>assert.equal(track().sent,false));
test('project list uses unique ids',()=>assert.equal(new Set(projects.map(p=>p.id)).size,projects.length));
