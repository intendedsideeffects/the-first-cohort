import * as d3 from "d3";
import Barplot from "./components/Barplot";
import { data } from "./data/students";
import "./App.css";

export default function App() {
  const total = d3.sum(data, (d) => d.students);

  return (
    <main>
      <nav>
        <strong>
          D3 <span>♥</span> React
        </strong>
        <small>COHORT 01</small>
      </nav>

      <header>
        <h1>
          The first cohort<span>.</span>
        </h1>
        <p>
          {total} students. {data.length} countries.
        </p>
      </header>

      <Barplot data={data} total={total} />

      <footer>
        <span>Number of students by country</span>
        <span>Source: D3 loves React</span>
      </footer>
    </main>
  );
}
