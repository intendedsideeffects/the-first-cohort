import * as d3 from "d3";

export default function Barplot({ data, total }) {
  const width = 850;
  const height = 510;
  const left = 165;
  const right = 805;
  const top = 35;

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.students)])
    .nice()
    .range([left, right]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([top, height])
    .padding(0.6);

  return (
    <svg viewBox={`0 0 ${width} ${height + 5}`}>
      {/* Grid and scale */}
      {xScale.ticks(7).map((tick) => (
        <g key={tick}>
          <line
            className="gridline"
            x1={xScale(tick)}
            x2={xScale(tick)}
            y1={top}
            y2={height}
          />

          <text className="tick" x={xScale(tick)} y={15} textAnchor="middle">
            {tick}
          </text>
        </g>
      ))}

      {/* Bars and labels */}
      {data.map((d) => {
        const y = yScale(d.country);
        const center = y + yScale.bandwidth() / 2;

        return (
          <g key={d.country} className="bar-row">
            <text className="country" x={0} y={center}>
              {d.country}
            </text>

            <rect
              className="bar"
              x={left}
              y={y}
              width={xScale(d.students) - left}
              height={yScale.bandwidth()}
            />

            <text className="value" x={xScale(d.students) + 10} y={center}>
              {d.students}
            </text>

            <text className="percentage" x={xScale(d.students) + 30} y={center}>
              {((d.students / total) * 100).toFixed(1)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
