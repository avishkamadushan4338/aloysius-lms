import crestUrl from '../assets/crest.png';

/**
 * The "lit i" wordmark from the client's brand mark: a lowercase "lumina"
 * where the i's tittle is an amber dot with a soft halo.
 */
export function Wordmark({ size = 28, color = 'var(--ivory)' }: { size?: number; color?: string }) {
  return (
    <span className="wordmark" style={{ fontSize: size, color }} aria-label="lumina" role="img">
      <span aria-hidden="true">lum</span>
      <span className="wordmark-i" aria-hidden="true">
        <svg style={{ width: '.34em', height: '.34em', marginBottom: '-.33em', overflow: 'visible' }}>
          <use href="#dot4" />
        </svg>
        <span>ı</span>
      </span>
      <span aria-hidden="true">na</span>
    </span>
  );
}

export function Crest({ size = 36, alt = '' }: { size?: number; alt?: string }) {
  return <img src={crestUrl} alt={alt} width={size} height={size} style={{ objectFit: 'contain', display: 'block', flex: 'none' }} />;
}

export { crestUrl };
