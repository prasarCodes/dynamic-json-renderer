import config from "./data/config.json";
import DynamicConfigEditor from "./components/DynamicConfigEditor";

function App() {
  return <DynamicConfigEditor initialConfig={config} readOnly={false} />;
}

export default App;
