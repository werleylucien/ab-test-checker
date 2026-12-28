import { ResultChecker } from "./components/ResultChecker";
import { TestPlanner } from "./components/TestPlanner";

export function App() {
  return (
    <main>
      <h1>A/B Test Checker</h1>
      <p className="intro">
        Two versions, two conversion rates. Find out whether the gap means something or could just be chance.
      </p>
      <div className="columns">
        <ResultChecker />
        <TestPlanner />
      </div>
    </main>
  );
}
