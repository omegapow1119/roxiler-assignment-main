import jwt from "jsonwebtoken";
import { prisma } from "../db";
import bcrypt from "bcrypt";

import {
  ACCESS_TOKEN_EXPIRES_IN,
  JWT_SECRET,
  REFRESH_TOKEN_EXPIRES_IN,
} from "../env";
import { UserRole } from "../types";

class AuthService {
  private static instance: AuthService;

  private constructor() {}

  public static getInstance(): AuthService {
    if (!AuthService.instance) {
      AuthService.instance = new AuthService();
    }

    return AuthService.instance;
  }

  generateToken(userId: number, expiresIn: string) {
    const token = jwt.sign({ userId }, JWT_SECRET, {
      expiresIn: expiresIn as any,
    });
    return token;
  }

  async signIn(email: string, password: string) {
    const user = await prisma.users.findUnique({
      where: { email },
      select: {
        password: true,
        id: true,
        name: true,
        email: true,
        address: true,
        role: {
          select: {
            role: true,
          },
        },
      },
    });

    if (!user || !bcrypt.compareSync(password, user.password)) {
      throw new Error("Invalid email or password");
    }

    const accessToken = this.generateToken(user.id, ACCESS_TOKEN_EXPIRES_IN);
    const refreshToken = this.generateToken(user.id, REFRESH_TOKEN_EXPIRES_IN);
    return {
      accessToken,
      refreshToken,
      user: {
        id: user.id,
        name: user.name,
        email: user.email,
        address: user.address,
        role: user.role.role,
      },
    };
  }

  async signUp(name: string, email: string, password: string, address: string) {
    const existingUser = await prisma.users.findUnique({ where: { email } });
    if (existingUser) {
      throw new Error("Email already in use");
    }

    const hashedPassword = bcrypt.hashSync(password, 10);

    const newUser = await prisma.users.create({
      data: {
        name,
        address,
        email,
        password: hashedPassword,
        roleId: UserRole.USER,
      },
    });
    const accessToken = this.generateToken(newUser.id, ACCESS_TOKEN_EXPIRES_IN);
    const refreshToken = this.generateToken(
      newUser.id,
      REFRESH_TOKEN_EXPIRES_IN
    );
    return { accessToken, refreshToken, user: newUser };
  }

  async refreshToken(refreshToken: string) {
    const decoded = jwt.verify(refreshToken, JWT_SECRET) as {
      userId: number;
    };
    const user = await prisma.users.findUnique({
      where: { id: decoded.userId },
      select: { id: true, email: true, name: true, address: true, role: true },
    });

    if (!user) {
      throw new Error("Invalid refresh token");
    }

    const accessToken = this.generateToken(
      decoded.userId,
      ACCESS_TOKEN_EXPIRES_IN
    );
    return {
      accessToken,
      user: {
        ...user,
        role: user.role.role,
      },
    };
  }

  async updatePassword(
    userId: number,
    oldPassword: string,
    newPassword: string
  ) {
    const user = await prisma.users.findUnique({ where: { id: userId } });
    if (!user || !bcrypt.compareSync(oldPassword, user.password)) {
      throw new Error("Old password is incorrect");
    }
    const hashedNewPassword = bcrypt.hashSync(newPassword, 10);
    await prisma.users.update({
      where: { id: userId },
      data: { password: hashedNewPassword },
    });
  }
}

const authService = AuthService.getInstance();
export { authService };
