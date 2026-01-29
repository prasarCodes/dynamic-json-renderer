import { useMemo, useState } from "react";
import { buildSchema } from "../utils/buildSchema";
import FieldRenderer from "./FieldRenderer";

function updateAtPath(obj, path, newValue) {
  if (path.length === 0) return newValue;

  const [head, ...rest] = path;

  return {
    ...obj,
    [head]: updateAtPath(obj[head], rest, newValue),
  };
}

export default function DynamicConfigEditor({ initialConfig, readOnly }) {
  const [config, setConfig] = useState(initialConfig);
  const schema = useMemo(() => buildSchema(initialConfig), []);

  const handleChange = (path, value) => {
    setConfig((prev) => updateAtPath(prev, path, value));
  };

  return (
    <>
      <FieldRenderer
        schema={schema}
        value={config}
        path={[]}
        onChange={handleChange}
        readOnly={readOnly}
      />
      <button onClick={() => console.log(config)}>Submit</button>
    </>
  );
}
