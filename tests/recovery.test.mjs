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

import {pageProfiles,projectTemplate} from '../src/data/page-profiles.mjs';
import {isApprovedMedia,selectApprovedMedia} from '../src/utils/media-contract.mjs';
import {approvedMedia} from '../src/data/media-manifest.mjs';
test('86 static SSR profiles cover all observed routes',()=>{assert.equal(Object.keys(pageProfiles).length,86);assert.ok([...routes.map(r=>r.href),...detailPaths].every(p=>pageProfiles[p]));});
test('work template classification matches observed article and figure tags',()=>{const kinds=workSlugs.map(s=>projectTemplate(pageProfiles['/work/'+s]));assert.equal(kinds.filter(k=>k==='case-study').length,6);assert.equal(kinds.filter(k=>k==='summary').length,7);assert.equal(kinds.filter(k=>k==='media-only').length,1);});
test('all changelog profiles include article and time',()=>assert.ok(changelogSlugs.every(s=>{const c=pageProfiles['/changelog/'+s].counts;return c.article===1&&c.time===1&&c.li===5})));
test('media boundary rejects external URLs, traversal, unsupported kinds and absent rights',()=>{const valid={kind:'image',src:'/media/example.webp',rightsEvidence:'license record',alt:'Example',ratio:1.5};assert.equal(isApprovedMedia(valid),true);for(const src of ['https://example.com/a.webp','/media/../a.webp','//example.com/a.webp','/media/x.svg','/media/x.mp4'])assert.equal(isApprovedMedia({...valid,src}),false);assert.equal(isApprovedMedia({...valid,rightsEvidence:''}),false);assert.deepEqual(selectApprovedMedia(approvedMedia,'/work/readaloud'),[]);});

import {swipeDirection,stepIndex} from '../src/utils/gesture.mjs';
test('horizontal gestures require threshold and axis dominance',()=>{const p={x:100,y:100};assert.equal(swipeDirection(p,{x:40,y:110}),1);assert.equal(swipeDirection(p,{x:170,y:110}),-1);assert.equal(swipeDirection(p,{x:50,y:100}),0);assert.equal(swipeDirection(p,{x:20,y:20}),0);assert.equal(swipeDirection(p,{x:100,y:0}),0);});
test('invalid gesture coordinates and invalid thresholds are rejected',()=>{assert.equal(swipeDirection(null,{x:0,y:0}),0);assert.equal(swipeDirection({x:NaN,y:0},{x:0,y:0}),0);assert.equal(swipeDirection({x:100,y:0},{x:0,y:0},{threshold:0}),0);});
test('sequence index is bounded and does not wrap',()=>{assert.equal(stepIndex(0,-1,4),0);assert.equal(stepIndex(3,1,4),3);assert.equal(stepIndex(1,1,4),2);assert.equal(stepIndex(2,0,4),2);assert.equal(stepIndex(2,1,0),0);});
