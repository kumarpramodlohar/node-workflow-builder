import { BaseNode } from './baseNode';

const VARIABLE_PATTERN = /{{\s*([A-Za-z_$][\w$]*)\s*}}/g;

const getVariables = (text) => [...new Set([...text.matchAll(VARIABLE_PATTERN)].map((match) => match[1]))];

export const TextNode = ({ id, data }) => {
  const text = data?.text || '';
  const variables = getVariables(text);
  const lineCount = Math.max(3, Math.min(10, text.split('\n').length + Math.floor(text.length / 42)));
  const longestLine = Math.max(...text.split('\n').map((line) => line.length), 16);
  const width = Math.max(245, Math.min(420, 150 + longestLine * 6));
  const height = Math.max(184, 116 + lineCount * 20 + variables.length * 12);

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      subtitle="Template"
      accent="amber"
      style={{ width, minHeight: height }}
      fields={[{ name: 'text', label: 'Text', type: 'textarea', rows: lineCount, placeholder: 'Hello, {{ customerName }}' }]}
      inputs={variables.map((variable) => ({ id: `${id}-${variable}`, type: 'target', label: variable }))}
      outputs={[{ id: `${id}-output`, type: 'source', label: 'Text' }]}
    />
  );
};
