// Developer credit. Deliberately a normal (followed) link: no rel="nofollow"/"sponsored", and the
// referrer is kept, so it counts as a backlink to zinthlabs.in.
export default function BuiltBy({ className = '' }) {
  return (
    <span className={`built-by ${className}`}>
      Built by{' '}
      <a href="https://zinthlabs.in" target="_blank" rel="noopener" title="Zinth Labs: website and app development">
        Zinth Labs
      </a>
    </span>
  );
}
