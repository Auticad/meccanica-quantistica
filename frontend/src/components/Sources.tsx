import { SOURCES, type SourceKey } from '../content/sources'

export default function Sources({ keys }: { keys: readonly SourceKey[] }) {
  return (
    <p className="sources">
      {keys.length > 1 ? 'Fonti: ' : 'Fonte: '}
      {keys.map((k, i) => <span key={k}>{i > 0 && '; '}<a href={SOURCES[k].url} target="_blank" rel="noreferrer">{SOURCES[k].title}</a></span>)}
    </p>
  )
}
