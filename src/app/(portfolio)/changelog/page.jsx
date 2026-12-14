import {ChangelogFilter} from '@/features/changelog/ChangelogFilter';import {entries} from '@/data/changelog.mjs';
export default function Changelog(){return <><h1>Changelog</h1><p className="muted">Observed entry links; titles derived from route names. Original content and dates pending.</p><ChangelogFilter entries={entries}/></>;}
