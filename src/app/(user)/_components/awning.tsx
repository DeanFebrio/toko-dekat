/** Striped shop awning: marks the surfaces where buyers meet a store. */
export function Awning() {
  return (
    <svg aria-hidden="true" className="block" width="100%" height="28">
      <defs>
        <pattern
          id="awning"
          width="48"
          height="28"
          patternUnits="userSpaceOnUse"
        >
          <path d="M0 8h24v8a12 12 0 0 1-24 0z" className="fill-map" />
          <path d="M24 8h24v8a12 12 0 0 1-24 0z" className="fill-card" />
        </pattern>
      </defs>
      <rect width="100%" height="8" className="fill-map" />
      <rect width="100%" height="28" fill="url(#awning)" />
    </svg>
  );
}
