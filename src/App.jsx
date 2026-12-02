import * as d3 from "d3";
import Barplot from "./components/Barplot";
import { data } from "./data/students";
import "./App.css";

export default function App() {
  const total = d3.sum(data, (d) => d.students);

  return (
    <main>
      <header>
        <div className="eyebrow">D3 loves React</div>

        <h1>The first cohort</h1>

        <div className="subtitle">
          <span>Students by country</span>
          <span>
            {total} students / {data.length} countries
          </span>
        </div>
      </header>

      <Barplot data={data} total={total} />

      <footer>Source: D3 loves React</footer>
    </main>
  );
}
