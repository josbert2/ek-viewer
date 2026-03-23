import { Handle, Position } from '@xyflow/react';
import './index.css';

export function BrutalistNode({ data, isConnectable, targetPosition, sourcePosition }: any) {
  const level = data.level || 0;
  const levelClass = level === 0 ? 'level-root' : level === 1 ? 'level-primary' : 'level-sub';

  return (
    <div className={`brutalist-node ${levelClass}`}>
      <Handle
        type="target"
        position={targetPosition || Position.Top}
        isConnectable={isConnectable}
        className="brutalist-handle"
      />
      <div className="brutalist-label">
        {data.label}
      </div>
      <Handle
        type="source"
        position={sourcePosition || Position.Bottom}
        isConnectable={isConnectable}
        className="brutalist-handle"
      />
    </div>
  );
}
