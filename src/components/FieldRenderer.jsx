export default function FieldRenderer({
  schema,
  value,
  path,
  onChange,
  readOnly,
}) {
  switch (schema.type) {
    case "string":
      return (
        <input
          id={path.join(".")}
          value={value}
          disabled={readOnly}
          onChange={(e) => onChange(path, e.target.value)}
        />
      );

    case "number":
      return (
        <input
          id={path.join(".")}
          value={value}
          type="number"
          disabled={readOnly}
          onChange={(e) => onChange(path, e.target.value)}
        />
      );

    case "boolean":
      return (
        <input
          id={path.join(".")}
          type="checkbox"
          disabled={readOnly}
          checked={value}
          onChange={(e) => onChange(path, e.target.checked)}
        />
      );

    case "object":
      return (
        <div style={{ marginLeft: 16 }}>
          {Object.entries(schema.children).map(([key, child]) => (
            <div key={key}>
              <label>{key}: </label>
              <FieldRenderer
                schema={child}
                value={value[key]}
                path={[...path, key]}
                onChange={onChange}
                readOnly={readOnly}
              />
            </div>
          ))}
        </div>
      );

    default:
      return null;
  }
}
