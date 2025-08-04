import { PrismaService } from "@/infra/prisma/prisma.service";
import {
  ParamsCreateUserProps,
  ParamsUpdatePasswordUserProps,
  ParamsUpdateUserProps,
  ResponseCreateUserRepositoryProps,
  ResponseUserRepositoryProps,
  UserRepository,
} from "@/infra/repositories/user.repository";
import { Injectable } from "@nestjs/common";

@Injectable()
export class PrismaUserRepository implements UserRepository {
  constructor(private readonly prisma: PrismaService) {}

  async create(
    params: ParamsCreateUserProps,
  ): Promise<ResponseCreateUserRepositoryProps> {
    const user = await this.prisma.user.create({
      data: {
        email: params.user.email,
        password: params.user.password,
        fullName: params.user.fullName,
        phone: params.user.phone,
        acceptedTerms: true,
        acceptedPrivacyPolicy: true,
      },
    });

    return user;
  }

  async findByEmail(
    email: string,
  ): Promise<ResponseUserRepositoryProps | null> {
    const user = await this.prisma.user.findFirst({
      where: { email, deletedAt: null },
    });

    if (!user) {
      return null;
    }

    return user;
  }

  async findById(id: string): Promise<ResponseUserRepositoryProps | null> {
    const user = await this.prisma.user.findFirst({
      where: { id, deletedAt: null },
    });

    if (!user) {
      return null;
    }

    return user;
  }

  async update({ userId, body }: ParamsUpdateUserProps): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        fullName: body.fullName,
        phone: body.phone,
        email: body.email,
        sector: body.sector,
      },
    });
  }

  async delete(id: string): Promise<void> {
    await this.prisma.user.update({
      where: { id },
      data: {
        deletedAt: new Date(),
      },
    });
  }

  async updateStatus(userId: string): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        status: "ACTIVE",
      },
    });
  }

  async updatePassword({
    userId,
    password,
  }: ParamsUpdatePasswordUserProps): Promise<void> {
    await this.prisma.user.update({
      where: { id: userId },
      data: {
        password,
      },
    });
  }
}
