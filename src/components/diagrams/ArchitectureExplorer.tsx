import { useState } from 'react';
import { ArrowRight } from 'lucide-react';
import { ProjectArchitecture } from '../../types/portfolio';

interface ArchitectureExplorerProps {
  architecture: ProjectArchitecture;
  projectName: string;
}

export function ArchitectureExplorer({ architecture, projectName }: ArchitectureExplorerProps) {
  const { nodes, edges, summary } = architecture;
  const [selected, setSelected] = useState(nodes[0]);
  return (
    <div>
      <p>{summary}</p>
      <div className="choices my-6" role="group" aria-label={projectName + ' components'}>
        {nodes.map(node => (
          <button key={node.id} onClick={() => setSelected(node)} aria-pressed={node.id === selected.id}>{node.label}</button>
        ))}
      </div>
      <div aria-live="polite" className="component-info">
        <strong>{selected.role} · {selected.tech}</strong>
        <p key={selected.id}>{selected.description}</p>
        {edges.filter(edge => edge.from === selected.id || edge.to === selected.id).map(edge => (
          <div key={edge.from + edge.to}>
            {nodes.find(n => n.id === edge.from)?.label} <ArrowRight size={15} />
            {nodes.find(n => n.id === edge.to)?.label} ({edge.label})
          </div>
        ))}
      </div>
    </div>
  );
}
