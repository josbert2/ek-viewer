import { useState, useMemo } from 'react';
import { ReactFlow, Controls, Background, BackgroundVariant } from '@xyflow/react';
import { adminMenuText, proveedorMenuText } from './data';
import { parseMenuText } from './utils';
import { BrutalistNode } from './BrutalistNode';

const nodeTypes = {
  brutalist: BrutalistNode,
};

export default function App() {
  const [activeMenu, setActiveMenu] = useState<'admin' | 'proveedor'>('admin');
  const [direction, setDirection] = useState<'TB' | 'LR'>('TB');

  const { nodes, edges } = useMemo(() => {
    return parseMenuText(activeMenu === 'admin' ? adminMenuText : proveedorMenuText, direction);
  }, [activeMenu, direction]);

  return (
    <div className="brutalist-app">
      <header className="brutalist-header">
        <h1 className="brutalist-title">ARBOL EK</h1>
        <div className="nav-buttons">
          <button 
            className={`brutalist-btn ${activeMenu === 'admin' ? 'active' : ''}`}
            onClick={() => setActiveMenu('admin')}
          >
            ADMIN
          </button>
          <button 
            className={`brutalist-btn ${activeMenu === 'proveedor' ? 'active' : ''}`}
            onClick={() => setActiveMenu('proveedor')}
          >
            PROVEEDOR
          </button>
          <div style={{width: '2px', background: '#000', margin: '0 10px'}}></div>
          <button 
            className="brutalist-btn"
            onClick={() => setDirection(d => d === 'TB' ? 'LR' : 'TB')}
          >
            {direction === 'TB' ? 'VERTICAL' : 'HORIZONTAL'}
          </button>
        </div>
      </header>
      <div className="react-flow-container">
        <ReactFlow 
          nodes={nodes} 
          edges={edges}
          nodeTypes={nodeTypes}
          fitView
          attributionPosition="bottom-right"
        >
          <Background color="#ccc" variant={BackgroundVariant.Dots} />
          <Controls />
        </ReactFlow>
      </div>
    </div>
  );
}
