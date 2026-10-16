export default function TowerArt() {
  const top = 40;
  const bottom = 470;
  const levels = [top, 100, 165, 230, 295, 360, 420, bottom];
  const hw = (y: number) => 6 + ((y - top) * 84) / (bottom - top);

  return (
    <svg viewBox="0 0 400 500" className="h-full w-full" role="img" aria-label="Torre de telecomunicações">
      <g className="stroke-brand" fill="none" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round">
        {[0, 1, 2].map((i) => (
          <circle key={i} cx="200" cy={top} r="22" strokeWidth="1.5" className="ring" style={{ animationDelay: `${i}s` }} />
        ))}
        <line x1={200 - hw(top)} y1={top} x2={200 - hw(bottom)} y2={bottom} />
        <line x1={200 + hw(top)} y1={top} x2={200 + hw(bottom)} y2={bottom} />
        {levels.slice(1).map((y, i) => {
          const y0 = levels[i];
          return (
            <g key={y} opacity="0.9">
              <line x1={200 - hw(y)} y1={y} x2={200 + hw(y)} y2={y} />
              <line x1={200 - hw(y0)} y1={y0} x2={200 + hw(y)} y2={y} />
              <line x1={200 + hw(y0)} y1={y0} x2={200 - hw(y)} y2={y} />
            </g>
          );
        })}
        <circle cx="200" cy={top} r="5" className="fill-brand" />
        <line x1="60" y1={bottom + 8} x2="340" y2={bottom + 8} className="stroke-white/20" />
      </g>
    </svg>
  );
}