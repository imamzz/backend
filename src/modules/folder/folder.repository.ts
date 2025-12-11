import { prisma } from '../../core/database';

export const FolderRepository = {
  async findById(id: number) {
    return prisma.folder.findUnique({ where: { id } });
  },

  async findChildren(parentId: number | null) {
    return prisma.folder.findMany({
      where: { parentId: parentId ?? null },
      orderBy: { name: 'asc' },
    });
  },

  async findAll() {
    return prisma.folder.findMany({ orderBy: { id: 'asc' } });
  },

  async findDescendants(ancestorId: number) {
    return prisma.$queryRaw`
      SELECT f.* FROM "Folder" f
      JOIN folder_closure fc ON f.id = fc."descendantId"
      WHERE fc."ancestorId" = ${ancestorId}
      ORDER BY fc.depth
    `;
  },

  async create(data: { name: string; type?: string; parentId?: number | null }) {
    return prisma.folder.create({ data });
  },

  async deleteById(id: number) {
    return prisma.folder.delete({ where: { id } });
  }
};
