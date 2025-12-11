import { describe, it, expect } from 'bun:test';
import { FolderService } from './folder.service';

describe('FolderService (smoke)', () => {
  it('buildTree returns array', async () => {
    const tree = await FolderService.buildTree();
    expect(Array.isArray(tree)).toBe(true);
  });
});
