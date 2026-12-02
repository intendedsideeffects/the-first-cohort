import * as d3 from "d3";

export default function Barplot({ data, total }) {
  const width = 800;
  const height = data.length * 25 + 20;

  const xScale = d3
    .scaleLinear()
    .domain([0, d3.max(data, (d) => d.students)])
    .range([0, 550]);

  const yScale = d3
    .scaleBand()
    .domain(data.map((d) => d.country))
    .range([10, height - 10])
    .padding(0.15);

  return (
    <svg viewBox={`0 0 ${width} ${height}`}>
      {data.map((d) => {
        const y = yScale(d.country);
        const barWidth = xScale(d.students);
        const center = y + yScale.bandwidth() / 2;
        const inside = d.students > 5;

        return (
          <g key={d.country} className="bar-row">
            <text x={0} y={center}>
              {d.country}
            </text>

            <rect x={160} y={y} width={barWidth} height={yScale.bandwidth()} />

            <text
              className={inside ? "value inside" : "value"}
              x={160 + barWidth + (inside ? -8 : 8)}
              y={center}
              textAnchor={inside ? "end" : "start"}
            >
              {d.students}
            </text>

            <text className="percentage" x={800} y={center} textAnchor="end">
              {((d.students / total) * 100).toFixed(1)}%
            </text>
          </g>
        );
      })}
    </svg>
  );
}
