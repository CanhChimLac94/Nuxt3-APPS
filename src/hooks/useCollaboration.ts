'use client';

import { useEffect, useRef } from 'react';
import * as Y from 'yjs';
import { WebsocketProvider } from 'y-websocket';
import { useMindmapStore } from '@/store/mindmapStore';
import { MindmapNode, MindmapEdge } from '@/types/mindmap';

const WS_SERVER_URL = process.env.NEXT_PUBLIC_WS_SERVER_URL || 'ws://localhost:1234';
const ROOM_NAME = 'mindflow-room-default';

export default function useCollaboration() {
    const { nodes, edges, setNodes, setEdges } = useMindmapStore();
    const docRef = useRef<Y.Doc | null>(null);
    const providerRef = useRef<WebsocketProvider | null>(null);

    useEffect(() => {
        const doc = new Y.Doc();
        docRef.current = doc;

        const provider = new WebsocketProvider(WS_SERVER_URL, ROOM_NAME, doc);
        providerRef.current = provider;

        const yNodes = doc.getArray<MindmapNode>('nodes');
        const yEdges = doc.getArray<MindmapEdge>('edges');

        // Sync local store -> Yjs
        const unsubscribe = useMindmapStore.subscribe(
            (state) => {
                const { nodes: newNodes, edges: newEdges } = state;
                const currentNodes = yNodes.toArray();
                const currentEdges = yEdges.toArray();

                doc.transact(() => {
                    if (JSON.stringify(newNodes) !== JSON.stringify(currentNodes)) {
                        yNodes.delete(0, yNodes.length);
                        yNodes.push(newNodes);
                    }
                    if (JSON.stringify(newEdges) !== JSON.stringify(currentEdges)) {
                        yEdges.delete(0, yEdges.length);
                        yEdges.push(newEdges);
                    }
                }, 'local');
            }
        );

        // Sync Yjs -> local store
        yNodes.observe(() => {
            const currentNodes = yNodes.toArray();
            if (JSON.stringify(currentNodes) !== JSON.stringify(useMindmapStore.getState().nodes)) {
                setNodes(currentNodes);
            }
        });

        yEdges.observe(() => {
            const currentEdges = yEdges.toArray();
            if (JSON.stringify(currentEdges) !== JSON.stringify(useMindmapStore.getState().edges)) {
                setEdges(currentEdges);
            }
        });

        return () => {
            unsubscribe();
            provider.disconnect();
            doc.destroy();
        };
    }, [setNodes, setEdges]);

    return {
        connected: providerRef.current?.shouldConnect ?? false,
    };
}
