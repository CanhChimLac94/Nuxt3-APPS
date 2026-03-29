'use client';

import { useEffect } from 'react';
import { useMindmapStore } from '@/store/mindmapStore';

export default function useMindmapKeyboard() {
    const {
        addChildNode,
        addSiblingNode,
        deleteSelected,
        undo,
        redo,
        selectedNodeId,
        nodes,
    } = useMindmapStore();

    useEffect(() => {
        const handler = (e: KeyboardEvent) => {
            // Skip if typing inside an input/textarea
            const tag = (e.target as HTMLElement)?.tagName;
            if (tag === 'INPUT' || tag === 'TEXTAREA') return;

            if (e.ctrlKey || e.metaKey) {
                if (e.key === 'z' && !e.shiftKey) {
                    e.preventDefault();
                    undo();
                } else if (e.key === 'z' && e.shiftKey) {
                    e.preventDefault();
                    redo();
                } else if (e.key === 'y') {
                    e.preventDefault();
                    redo();
                }
                return;
            }

            if (!selectedNodeId) return;

            switch (e.key) {
                case 'Tab':
                    e.preventDefault();
                    addChildNode(selectedNodeId);
                    break;
                case 'Enter':
                    e.preventDefault();
                    addSiblingNode(selectedNodeId);
                    break;
                case 'Delete':
                case 'Backspace':
                    if (selectedNodeId !== 'root') {
                        e.preventDefault();
                        deleteSelected();
                    }
                    break;
            }
        };

        window.addEventListener('keydown', handler);
        return () => window.removeEventListener('keydown', handler);
    }, [selectedNodeId, addChildNode, addSiblingNode, deleteSelected, undo, redo, nodes]);
}
