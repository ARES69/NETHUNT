import React, { useCallback, useMemo } from 'react';
import ReactFlow, {
  Node,
  Edge,
  Background,
  Controls,
  MiniMap,
  useNodesState,
  useEdgesState,
  BackgroundVariant,
  ConnectionMode,
  MarkerType,
} from 'reactflow';
import 'reactflow/dist/style.css';
import { NetworkDevice } from '../types';
import { getDeviceIcon, getDeviceColor } from '../data/networkData';

interface NetworkMapProps {
  devices: NetworkDevice[];
  onDeviceSelect: (device: NetworkDevice) => void;
  selectedDeviceId: string | null;
}

function DeviceNode({ data }: { data: any }) {
  const isSelected = data.isSelected;
  const color = getDeviceColor(data.device.type);
  
  return (
    <div
      className={`flex flex-col items-center p-2 rounded-lg border-2 cursor-pointer transition-all duration-200 hover:scale-110 ${
        isSelected ? 'border-yellow-400 shadow-lg shadow-yellow-400/30' : 'border-gray-600'
      }`}
      style={{ 
        backgroundColor: `${color}20`,
        borderColor: isSelected ? '#facc15' : color,
        minWidth: '80px'
      }}
    >
      <span className="text-2xl mb-1">{getDeviceIcon(data.device.type)}</span>
      <span className="text-[10px] font-mono text-gray-200 truncate max-w-[90px]">
        {data.device.hostname}
      </span>
      <span className="text-[9px] font-mono text-gray-400">
        {data.device.ip}
      </span>
      {data.device.status === 'online' && (
        <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-green-400 animate-pulse" />
      )}
      {data.device.status === 'offline' && (
        <div className="absolute top-1 right-1 w-2 h-2 rounded-full bg-red-400" />
      )}
    </div>
  );
}

const nodeTypes = {
  device: DeviceNode,
};

export default function NetworkMap({ devices, onDeviceSelect, selectedDeviceId }: NetworkMapProps) {
  const initialNodes: Node[] = useMemo(() => {
    return devices.map((device) => ({
      id: device.id,
      type: 'device',
      position: device.position || { x: Math.random() * 800 - 400, y: Math.random() * 800 - 400 },
      data: { 
        device, 
        isSelected: device.id === selectedDeviceId 
      },
    }));
  }, [devices, selectedDeviceId]);

  const initialEdges: Edge[] = useMemo(() => {
    const edges: Edge[] = [];
    const edgeSet = new Set<string>();
    
    devices.forEach((device) => {
      if (device.connectedTo) {
        device.connectedTo.forEach((targetId) => {
          const edgeKey = [device.id, targetId].sort().join('-');
          if (!edgeSet.has(edgeKey) && devices.find(d => d.id === targetId)) {
            edgeSet.add(edgeKey);
            edges.push({
              id: edgeKey,
              source: device.id,
              target: targetId,
              animated: true,
              style: { stroke: '#4a9eff', strokeWidth: 2 },
              markerEnd: {
                type: MarkerType.ArrowClosed,
                color: '#4a9eff',
              },
              label: '',
            });
          }
        });
      }
    });
    
    return edges;
  }, [devices]);

  const [nodes, setNodes, onNodesChange] = useNodesState(initialNodes);
  const [edges, setEdges, onEdgesChange] = useEdgesState(initialEdges);

  React.useEffect(() => {
    setNodes(initialNodes);
  }, [initialNodes, setNodes]);

  React.useEffect(() => {
    setEdges(initialEdges);
  }, [initialEdges, setEdges]);

  const onNodeClick = useCallback(
    (event: React.MouseEvent, node: Node) => {
      onDeviceSelect(node.data.device);
    },
    [onDeviceSelect]
  );

  return (
    <div className="w-full h-full bg-gray-900">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        connectionMode={ConnectionMode.Loose}
        fitView
        fitViewOptions={{ padding: 0.2 }}
        minZoom={0.1}
        maxZoom={2}
        proOptions={{ hideAttribution: true }}
      >
        <Background variant={BackgroundVariant.Dots} gap={20} size={1} color="#333" />
        <Controls 
          className="!bg-gray-800 !border-gray-600 !rounded-lg"
          style={{ 
            backgroundColor: '#1e293b',
            border: '1px solid #475569',
            borderRadius: '8px'
          }}
        />
        <MiniMap
          nodeColor={(node) => {
            return getDeviceColor(node.data.device.type);
          }}
          maskColor="rgba(0,0,0,0.7)"
          className="!bg-gray-800 !border-gray-600 !rounded-lg"
          style={{ 
            backgroundColor: '#1e293b',
            border: '1px solid #475569',
            borderRadius: '8px'
          }}
        />
      </ReactFlow>
    </div>
  );
}
