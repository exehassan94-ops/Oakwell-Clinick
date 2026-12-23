/**
 * An illustrated street plan. The clinic is fictional, so a live map would point
 * at a real place; this drawing avoids associating it with an actual facility.
 */
export function LocationMap() {
  return (
    <figure className="location-map">
      <svg viewBox="0 0 560 400" role="img" aria-labelledby="map-title map-desc">
        <title id="map-title">Illustrated map of the clinic's surroundings</title>
        <desc id="map-desc">
          Oakwell Clinic is on the corner of Linden Road and Mill Lane, opposite the Oakwell Green
          park. Patient parking is behind the clinic, with its entrance on Mill Lane.
        </desc>
        <rect width="560" height="400" className="map-ground" />
        <rect x="300" y="40" width="220" height="140" className="map-park" />
        <g className="map-block">
          <rect x="40" y="40" width="200" height="140" />
          <rect x="40" y="240" width="200" height="120" />
          <rect x="300" y="240" width="75" height="120" />
          <rect x="435" y="240" width="85" height="120" />
        </g>
        <g className="map-road">
          <path d="M0 210H560" />
          <path d="M270 0V400" />
          <path d="M405 210V400" />
        </g>
        <rect x="447" y="308" width="38" height="38" className="map-parking" />
        <text x="466" y="332" className="map-label map-label--small" textAnchor="middle">P</text>
        <text x="410" y="116" className="map-label" textAnchor="middle">Oakwell Green</text>
        <text x="80" y="214" className="map-label map-label--road">Linden Road</text>
        <text x="398" y="380" className="map-label map-label--road" textAnchor="end">Mill Lane</text>
        <text x="262" y="120" className="map-label map-label--road" textAnchor="end">Station Road</text>
        <g className="map-pin" transform="translate(452 258)">
          <circle r="11" />
          <circle r="4" className="map-pin__dot" />
        </g>
        <text x="475" y="236" className="map-label map-label--strong" textAnchor="middle">Oakwell Clinic</text>
      </svg>
      <figcaption>Illustrative map. Oakwell Clinic and its address are fictional.</figcaption>
    </figure>
  );
}
