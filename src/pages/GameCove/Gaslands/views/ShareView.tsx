import { useState } from 'react';
import { FontAwesomeIcon } from '@fortawesome/react-fontawesome';
import { faCheck, faCodeMerge, faCopy, faDownload, faFileImport, faTrash } from '@fortawesome/free-solid-svg-icons';
import type { Catalog, GarageData } from '../../../../types/gaslands-types';
import { ownerNames } from '../../../../types/gaslands-types';
import { sharedGarage } from '../../../../data/gaslands/gaslands-shared-garage';
import { catalogSections, useGarage } from '../garage/garage-context';
import { downloadText, parseImport, toExport } from '../lib/gaslands-storage';
import { exportFilename, sharedGarageSource } from '../lib/gaslands-export';

function useCopy() {
  const [copied, setCopied] = useState<string | null>(null);
  return {
    copied,
    copy: (key: string, text: string) =>
      navigator.clipboard.writeText(text).then(() => {
        setCopied(key);
        setTimeout(() => setCopied(c => (c === key ? null : c)), 2000);
      }),
  };
}

const countCatalog = (c: Partial<Catalog>) => catalogSections.reduce((n, s) => n + (c[s]?.length ?? 0), 0);

function mergeLists<T extends { id: string }>(a: T[] = [], b: T[] = []) {
  const map = new Map(a.map(e => [e.id, e]));
  for (const e of b) map.set(e.id, e);
  return [...map.values()];
}

export default function ShareView() {
  const garage = useGarage();
  const { local, vehicles, teams, driver } = garage;
  const [scope, setScope] = useState<'changes' | 'everything'>('changes');
  const [importText, setImportText] = useState('');
  const [importResult, setImportResult] = useState<{ ok: boolean; message: string } | null>(null);
  const { copied, copy } = useCopy();

  const exportData: GarageData = scope === 'changes' ? local : { vehicles, teams, catalog: local.catalog };
  const exportJson = JSON.stringify(toExport(exportData, driver ?? undefined), null, 2);
  const nothingToExport = !exportData.vehicles.length && !exportData.teams.length && !countCatalog(exportData.catalog);

  const sharedCatalog: Partial<Catalog> = {};
  for (const s of catalogSections) {
    const merged = mergeLists(sharedGarage.catalog[s] as { id: string }[], local.catalog[s] as { id: string }[]);
    if (merged.length) (sharedCatalog as Record<string, unknown>)[s] = merged;
  }
  const sharedFile = sharedGarageSource({ vehicles, teams, catalog: sharedCatalog });
  const localCount = local.vehicles.length + local.teams.length + countCatalog(local.catalog);

  const runImport = (text: string) => {
    try {
      const data = parseImport(text);
      const summary = garage.importGarage(data);
      setImportResult({
        ok: true,
        message: `Imported ${summary.teams} team(s), ${summary.vehicles} vehicle(s) and ${summary.catalog} catalog entr${summary.catalog === 1 ? 'y' : 'ies'}.`,
      });
      setImportText('');
    } catch (err) {
      setImportResult({ ok: false, message: (err as Error).message });
    }
  };

  return (
    <section className="gl-share">
      <h2>Share</h2>

      <div className="gl-panel">
        <h3><FontAwesomeIcon icon={faDownload} /> Export</h3>
        <p>
          Builds live on this device until they're added to the shared garage in the project.
          Export them and send the file to Nic to make them permanent; it also works for moving to another device.
        </p>
        <div className="gl-chips" role="radiogroup">
          <button type="button" role="radio" aria-checked={scope === 'changes'} className={scope === 'changes' ? 'active' : ''} onClick={() => setScope('changes')}>
            Changes on this device ({localCount})
          </button>
          <button type="button" role="radio" aria-checked={scope === 'everything'} className={scope === 'everything' ? 'active' : ''} onClick={() => setScope('everything')}>
            Everything ({vehicles.length} vehicles, {teams.length} teams)
          </button>
        </div>
        {nothingToExport ? (
          <p className="gl-hint">Nothing has changed on this device yet.</p>
        ) : (
          <>
            <textarea className="gl-code" readOnly rows={8} value={exportJson} onFocus={e => e.target.select()} />
            <div className="gl-form-buttons">
              <button type="button" className="gl-btn" onClick={() => copy('export', exportJson)}>
                <FontAwesomeIcon icon={copied === 'export' ? faCheck : faCopy} /> {copied === 'export' ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                className="gl-btn gl-btn-primary"
                onClick={() => downloadText(exportFilename(`${driver ? ownerNames[driver] : 'garage'}-${scope}`), exportJson)}
              >
                <FontAwesomeIcon icon={faDownload} /> Download
              </button>
            </div>
          </>
        )}
      </div>

      <div className="gl-panel">
        <h3><FontAwesomeIcon icon={faFileImport} /> Import</h3>
        <p>Paste an export, or open an exported file. Entries with the same id are replaced.</p>
        <textarea className="gl-code" rows={5} placeholder='{"format": "gaslands-garage", …}' value={importText} onChange={e => setImportText(e.target.value)} />
        <div className="gl-form-buttons">
          <label className="gl-btn">
            Open file…
            <input
              type="file"
              accept=".json,application/json"
              hidden
              onChange={e => {
                const file = e.target.files?.[0];
                if (file) file.text().then(runImport);
                e.target.value = '';
              }}
            />
          </label>
          <button type="button" className="gl-btn gl-btn-primary" disabled={!importText.trim()} onClick={() => runImport(importText)}>Import</button>
        </div>
        {importResult && <p className={importResult.ok ? 'gl-ok' : 'gl-error'} role="status">{importResult.message}</p>}
      </div>

      <details className="gl-panel">
        <summary><FontAwesomeIcon icon={faCodeMerge} /> Maintainer: update the shared garage</summary>
        <ol className="gl-steps">
          <li>Import everyone's exports above.</li>
          <li>Copy or download the file below and paste it over <code>src/data/gaslands/gaslands-shared-garage.ts</code>.</li>
          <li>Deploy, then clear this device's changes so they don't shadow the new shared versions.</li>
        </ol>
        <textarea className="gl-code" readOnly rows={8} value={sharedFile} onFocus={e => e.target.select()} />
        <div className="gl-form-buttons">
          <button type="button" className="gl-btn" onClick={() => copy('shared', sharedFile)}>
            <FontAwesomeIcon icon={copied === 'shared' ? faCheck : faCopy} /> {copied === 'shared' ? 'Copied' : 'Copy'}
          </button>
          <button type="button" className="gl-btn" onClick={() => downloadText('gaslands-shared-garage.ts', sharedFile, 'text/typescript')}>
            <FontAwesomeIcon icon={faDownload} /> Download
          </button>
          <button
            type="button"
            className="gl-btn gl-btn-danger"
            disabled={!localCount}
            onClick={() => {
              if (!confirm(`Delete all ${localCount} change(s) saved on this device? Export first if they aren't in the shared garage yet.`)) return;
              garage.clearLocal();
            }}
          >
            <FontAwesomeIcon icon={faTrash} /> Clear this device's changes
          </button>
        </div>
      </details>
    </section>
  );
}
