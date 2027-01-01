import { useEffect, useMemo, useState } from 'react'
import { Link } from 'react-router-dom'
import { api } from '../api'
import Map3D, { isPerson, type Layer } from '../components/Map3D'
import Spinner from '../components/Spinner'
import { KINDS } from '../kinds'
import type { MapData, MapNode } from '../types'

const RELATION: Record<string, [string, string]> = { RIPRENDE: ['Riprende', 'Ripreso da'], ISPIRA: ['Ispira', 'Ispirato da'], COLLABORA: ['Collabora con', 'Collabora con'], DISCUTE: ['Discute con', 'Discute con'], LABORATORIO: ['Si prova in', 'Riguarda'] }
const COLORS: Record<string, string> = {
  'Basi matematiche e classiche': '#257de0', 'Relatività e cosmo': '#f47230', 'Nascita e sviluppo dei quanti': '#00b894',
  Chimica: '#f2a600', 'Campi e particelle': '#ee7fac', 'Fondamenti e informazione quantistica': '#6a4ce2',
}
const TOPIC = '#8d99a8'
const color = (n: MapNode) => (isPerson(n) ? COLORS[n.group] ?? TOPIC : TOPIC)
const LISTS: [string, string][] = [['TEORIA', 'Laboratori'], ['ESPERIMENTO', 'Esperimenti'], ['LASER', 'Laser'], ['BUCO_NERO', 'Buchi neri'], ['CERN', 'CERN'], ['ATOMI', 'Atomi e legami'], ['RELATIVITA', 'Il tempo in montagna'], ['FONDAMENTI', 'Fondamenti'], ['MITO', 'Falsi miti'], ['INTERPRETAZIONE', 'Interpretazioni'], ['APPLICAZIONE', 'Applicazioni']]

export default function MapLab() {
  const [data, setData] = useState<MapData | null>(null)
  const [error, setError] = useState<string | null>(null)
  const [layer, setLayer] = useState<Layer>('legami')
  const [selected, setSelected] = useState<string | null>(null)
  const [neighbours, setNeighbours] = useState(6)
  const [topics, setTopics] = useState(false)
  useEffect(() => { api<MapData>('/api/map').then(setData).catch((e: Error) => setError(e.message)) }, [])
  const byId = useMemo(() => new Map((data?.nodes ?? []).map((n) => [n.id, n])), [data])
  const nodes = useMemo(() => (data?.nodes ?? []).filter((n) => topics || isPerson(n)), [data, topics])
  if (error) return <div className="alert alert-danger" role="alert">{error}</div>
  if (!data) return <Spinner />

  const node = selected ? byId.get(selected) : undefined
  const pick = (id: string | null) => {
    setSelected(id)
    if (id && !isPerson(byId.get(id)!)) setTopics(true)
  }
  const similar = data.similar.filter((s) => s.a === selected && (topics || isPerson(byId.get(s.b)!))).slice(0, neighbours)
  const links = data.links.filter((l) => l.from === selected || l.to === selected)
  const go = (id: string) => <button type="button" className="link-like" onClick={() => pick(id)}>{byId.get(id)!.name}</button>

  return (
    <>
      <div className="map-tools mb-2 no-print">
        <div className="btn-group" role="group" aria-label="Collegamenti da mostrare">
          <button type="button" className={'btn btn-sm' + (layer === 'legami' ? ' btn-primary' : '')} aria-pressed={layer === 'legami'} onClick={() => setLayer('legami')}>Legami documentati</button>
          <button type="button" className={'btn btn-sm' + (layer === 'somiglianza' ? ' btn-primary' : '')} aria-pressed={layer === 'somiglianza'} disabled={!data.semantic} onClick={() => setLayer('somiglianza')}>Somiglianza</button>
        </div>
        {layer === 'somiglianza' && <label className="small">Vicini <input type="range" min={5} max={8} value={neighbours} onChange={(e) => setNeighbours(Number(e.target.value))} /> {neighbours}</label>}
        <label className="form-check mb-0"><input type="checkbox" className="form-check-input" checked={topics} onChange={(e) => { setTopics(e.target.checked); if (node && !isPerson(node)) setSelected(null) }} /> <span className="form-check-label">Mostra anche laboratori e argomenti</span></label>
      </div>
      <div className="map-layout">
        <div className="card map-box">
          <Map3D data={data} nodes={nodes} layer={layer} neighbours={neighbours} selected={selected} color={color} onSelect={pick} />
          <div className="map-legend">{Object.entries(COLORS).map(([g, c]) => <span key={g}><i style={{ background: c }} />{g}</span>)}{topics && <span><i className="topic" style={{ background: TOPIC }} />Laboratori e argomenti</span>}</div>
        </div>
        <aside className="card"><div className="card-body">
          <label className="form-label" htmlFor="punto">Scienziato o argomento</label>
          <select id="punto" className="form-select mb-3" value={selected ?? ''} onChange={(e) => pick(e.target.value || null)}>
            <option value="">Scegli qui o sulla mappa</option>
            <optgroup label="Scienziati">{data.nodes.filter(isPerson).map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</optgroup>
            {LISTS.map(([t, label]) => <optgroup key={t} label={label}>{data.nodes.filter((n) => n.type === t).map((n) => <option key={n.id} value={n.id}>{n.name}</option>)}</optgroup>)}
          </select>
          {node ? (
            <>
              <p><Link to={node.link}>Apri: {node.name}</Link> <span className="badge bg-secondary-lt">{isPerson(node) ? node.group : KINDS[node.type]}</span></p>
              {links.length > 0 && <>
                <h2 className="map-title">Legami documentati</h2>
                <ul className="map-list">{links.map((l) => (
                  <li key={l.from + l.to + l.kind}>
                    <span className="text-secondary">{RELATION[l.kind][l.from === selected ? 0 : 1]}</span> {go(l.from === selected ? l.to : l.from)}
                    {l.description && <div className="small">{l.description}</div>}
                    {l.sources.length > 0 && <div className="small text-secondary">{l.sources.map((s, i) => <span key={s.key}>{i > 0 && ', '}<a href={s.url} target="_blank" rel="noreferrer">{s.title}</a></span>)}</div>}
                  </li>
                ))}</ul>
              </>}
              {data.semantic && <>
                <h2 className="map-title">Testi più simili</h2>
                <ul className="map-list">{similar.map((s) => <li key={s.b}>{go(s.b)} <span className="text-secondary small">{s.similarity.toLocaleString('it-IT', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}</span></li>)}</ul>
              </>}
            </>
          ) : <p className="text-secondary">Trascina per ruotare, usa la rotella per avvicinarti, tocca un punto per vedere i suoi legami.</p>}
          <p className="small text-secondary mb-0">I legami tra scienziati hanno una fonte. La somiglianza è un calcolo sui testi: dice che parlano di cose vicine, non che uno abbia influenzato l’altro.{!data.semantic && ' Si attiva nell’app, quando gli embedding sono pronti.'}</p>
        </div></aside>
      </div>
    </>
  )
}
