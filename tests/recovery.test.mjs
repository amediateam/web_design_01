import test from 'node:test';import assert from 'node:assert/strict';import {routes} from '../src/config/routes.mjs';import {filterEntries} from '../src/utils/filter.mjs';import {track} from '../src/services/analytics.mjs';import {projects} from '../src/data/projects.mjs';
test('route inventory unique',()=>{assert.equal(new Set(routes.map(r=>r.href)).size,6);assert.ok(routes.some(r=>r.href==='/blueprintlab'));});
test('filter preserves all or selected entries',()=>{const rows=[{category:'a'},{category:'b'}];assert.deepEqual(filterEntries(rows,'all'),rows);assert.deepEqual(filterEntries(rows,'a'),[rows[0]]);assert.deepEqual(filterEntries(rows,'missing'),[]);});
test('analytics cannot send traffic',()=>assert.equal(track().sent,false));
test('project list uses unique ids',()=>assert.equal(new Set(projects.map(p=>p.id)).size,projects.length));

import {adjacentProject,searchProjects} from '../src/utils/project-navigation.mjs';
import {publicContractInventory} from '../src/services/public-contracts.mjs';
test('project navigation has bounded ends',()=>{assert.equal(adjacentProject(projects,projects[0].id,-1),null);assert.equal(adjacentProject(projects,projects[0].id,1),projects[1]);assert.equal(adjacentProject(projects,'unknown',1),null);});
test('search is case-insensitive and preserves input',()=>{assert.equal(searchProjects(projects,'readaloud')[0].title,'ReadAloud');assert.equal(searchProjects(projects,'absent').length,0);assert.equal(searchProjects(projects,'  ').length,projects.length);});
test('unrecovered API contracts stay disabled',()=>assert.ok(publicContractInventory.every(x=>x.status==='UNVERIFIED_DISABLED'&&x.method===null)));

import {workSlugs,changelogSlugs,detailPaths} from '../src/data/observed-routes.mjs';
import {entries} from '../src/data/changelog.mjs';
test('observed nested paths are unique and mapped',()=>{assert.equal(workSlugs.length,14);assert.equal(changelogSlugs.length,66);assert.equal(new Set(detailPaths).size,80);assert.equal(projects.length,14);assert.equal(entries.length,66);assert.ok(projects.every(p=>workSlugs.includes(p.slug)));});
