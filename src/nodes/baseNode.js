import { Handle, Position } from "reactflow";
import { useStore } from "../store";

const positionMap = {
  left: Position.Left,
  right: Position.Right,
  top: Position.Top,
  bottom: Position.Bottom,
};

const HandleList = ({ handles, side }) =>
  handles.map((handle, index) => {
    const count = handles.length;
    const offset = `${((index + 1) * 100) / (count + 1)}%`;

    return (
      <div
        className={`node-handle node-handle--${side}`}
        style={{ top: offset }}
        key={handle.id}
      >
        {side === "left" && <span>{handle.label}</span>}
        <Handle
          type={handle.type}
          position={positionMap[side]}
          id={handle.id}
          className="flow-handle"
        />
        {side === "right" && <span>{handle.label}</span>}
      </div>
    );
  });

const NodeField = ({ field, value, onChange }) => {
  const commonProps = {
    id: field.id,
    value: value ?? field.defaultValue ?? "",
    onChange: (event) => onChange(event.target.value),
    placeholder: field.placeholder,
  };

  return (
    <label className="node-field" htmlFor={field.id}>
      <span>{field.label}</span>
      {field.type === "select" ? (
        <select {...commonProps}>
          {field.options.map((option) => (
            <option value={option} key={option}>
              {option}
            </option>
          ))}
        </select>
      ) : field.type === "textarea" ? (
        <textarea {...commonProps} rows={field.rows || 3} />
      ) : (
        <input {...commonProps} type={field.type || "text"} />
      )}
    </label>
  );
};

export const BaseNode = ({
  id,
  data = {},
  title,
  subtitle,
  accent = "violet",
  inputs = [],
  outputs = [],
  fields = [],
  children,
  className = "",
  style,
}) => {
  const updateNodeField = useStore((state) => state.updateNodeField);

  return (
    <article
      className={`pipeline-node pipeline-node--${accent} ${className}`}
      style={style}
    >
      <header className="pipeline-node__header">
        <div>
          <p className="pipeline-node__eyebrow">
            {subtitle || "Pipeline node"}
          </p>
          <h3>{title}</h3>
        </div>
        <span className="pipeline-node__status" aria-hidden="true" />
      </header>

      <div className="pipeline-node__body">
        {fields.map((field) => (
          <NodeField
            field={{ ...field, id: `${id}-${field.name}` }}
            value={data[field.name]}
            onChange={(value) => updateNodeField(id, field.name, value)}
            key={field.name}
          />
        ))}
        {children}
      </div>

      <HandleList handles={inputs} side="left" />
      <HandleList handles={outputs} side="right" />
    </article>
  );
};
