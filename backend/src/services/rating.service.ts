import { prisma } from "../db";

class RatingService {
  private static instance: RatingService;

  public static getInstance(): RatingService {
    if (!RatingService.instance) {
      RatingService.instance = new RatingService();
    }
    return RatingService.instance;
  }

  async createOrUpdateStoreRating(
    score: number,
    userId: number,
    storeId: number
  ) {
    const rating = await prisma.ratings.upsert({
      where: {
        userId_storeId: {
          userId,
          storeId,
        },
      },
      create: {
        score,
        userId,
        storeId,
      },
      update: {
        score,
      },
    });

    const averageRating = await prisma.ratings.aggregate({
      where: { storeId },
      _avg: {
        score: true,
      },
    });

    await prisma.stores.update({
      where: { id: storeId },
      data: {
        averageRating: averageRating._avg.score ?? 0,
      },
    });

    return rating;
  }
}

const ratingService = RatingService.getInstance();
export { ratingService };
