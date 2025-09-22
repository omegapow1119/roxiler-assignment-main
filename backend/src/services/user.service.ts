import { prisma } from "../db";
import { UserRole } from "../types";

class UserService {
  private static instance: UserService;

  public static getInstance(): UserService {
    if (!UserService.instance) {
      UserService.instance = new UserService();
    }
    return UserService.instance;
  }

  async getUserById(id: number) {
    const user = await prisma.users.findUnique({
      where: { id },
      select: {
        id: true,
        email: true,
        name: true,
        address: true,
        role: {
          select: {
            role: true,
          },
        },
      },
    });
    return { ...user, role: user?.role.role };
  }

  async getUsersByStoreId(storeId: number) {
    const users = await prisma.users.findMany({
      where: {
        Store: {
          id: storeId,
        },
      },
      include: {
        Rating: {
          select: {
            score: true,
          },
        },
      },
    });
    return users;
  }

  async createUser(
    name: string,
    email: string,
    password: string,
    address: string,
    role: keyof typeof UserRole
  ) {
    const newUser = await prisma.users.create({
      data: {
        name,
        email,
        password,
        address,
        roleId: UserRole[role],
      },
    });
    return newUser;
  }

  async getAllUsers() {
    const users = await prisma.users.findMany({
      select: {
        id: true,
        email: true,
        name: true,
        address: true,
        role: {
          select: {
            role: true,
          },
        },
      },
      where: {
        roleId: {
          in: [UserRole.USER, UserRole.STORE_OWNER],
        },
      },
    });
    return users;
  }

  async searchUsers(query?: string) {
    const users = query
      ? await prisma.users.findMany({
          where: {
            name: {
              search: query,
            },
            email: {
              search: query,
            },
          },
          select: {
            id: true,
            email: true,
            name: true,
            address: true,
            role: {
              select: {
                role: true,
              },
            },
          },
        })
      : await this.getAllUsers();
    return users.map((user) => ({ ...user, role: user.role.role }));
  }
}

const userService = UserService.getInstance();
export { userService };
