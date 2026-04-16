import { describe, expect, it } from 'vitest';
import { createCustomGroupNode, insertNodeInTree } from './menuDesigner';

describe('menuDesigner', () => {
  it('creates and inserts a node into an empty tree', () => {
    const emptyTree = { children: [] };
    const newNode = createCustomGroupNode('test group');
    const resultTree = insertNodeInTree(emptyTree as any, newNode, { position: 'root-end' });
    expect(resultTree.children).toHaveLength(1);
    expect(resultTree.children[0].menu_id).toBe(newNode.menu_id);
  });
});
