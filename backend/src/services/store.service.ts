import { prisma } from "../db";

class StoreService {
  private static instance: StoreService;

  public static getInstance(): StoreService {
    if (!StoreService.instance) {
      StoreService.instance = new StoreService();
    }
    return StoreService.instance;
  }

  async createStore(name: string, address: string, userId: number) {
    const store = await prisma.stores.create({
      data: {
        name,
        address,
        userId,
      },
    });
    return store;
  }

  async getStoreOwnedByUser(userId: number) {
    const store = await prisma.stores.findUnique({
      where: { userId },
    });
    return store;
  }

  async getAllStores() {
    const stores = await prisma.stores.findMany({
      select: {
        id: true,
        name: true,
        address: true,
        averageRating: true,
        user: {
          select: {
            email: true,
          },
        },
        createdAt: true,
        updatedAt: true,
      },
    });
    return stores;
  }

  async searchStoresByNameOrAddress(query: string) {
    const stores = await prisma.stores.findMany({
      where: {
        name: {
          search: query,
        },
        address: {
          search: query,
        },
      },
    });
    return stores;
  }
}

const storeService = StoreService.getInstance();
export { storeService };
