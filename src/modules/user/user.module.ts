import { EnvService } from "@/infra/env/env.service";
import { MailModule } from "@/infra/mail/mail.module";
import { PrismaUserRepository } from "@/infra/prisma/repositories/prisma-user.repository";
import { ResetPasswordController } from "@/modules/user/controllers/reset-password.controller";
import { ResetPasswordService } from "@/modules/user/services/reset-password.service";
import { Module } from "@nestjs/common";
import { CryptographyModule } from "../../common/cryptography/cryptography.module";
import { PrismaModule } from "../../infra/prisma/prisma.module";
import { ChangePasswordController } from "./controllers/change-password.controller";
import { CreateUserController } from "./controllers/create-user.controller";
import { FindMeController } from "./controllers/find-me.controller";
import { RecoveryPasswordController } from "./controllers/recovery-password.controller";
import { ChangePasswordService } from "./services/change-password.service";
import { ConfirmEmailUserService } from "./services/confirm-email-user.service";
import { CreateUserService } from "./services/create-user.service";
import { FindMeService } from "./services/find-me.service";
import { RecoveryPasswordService } from "./services/recovery-password.service";

@Module({
  imports: [PrismaModule, CryptographyModule, MailModule],
  controllers: [
    CreateUserController,
    FindMeController,
    RecoveryPasswordController,
    ResetPasswordController,
    ChangePasswordController,
  ],
  providers: [
    EnvService,
    PrismaUserRepository,
    CreateUserService,
    FindMeService,
    RecoveryPasswordService,
    ResetPasswordService,
    ConfirmEmailUserService,
    ChangePasswordService,
  ],
  exports: [
    CreateUserService,
    FindMeService,
    PrismaUserRepository,
    RecoveryPasswordService,
    ResetPasswordService,
    ConfirmEmailUserService,
    ChangePasswordService,
  ],
})
export class UserModule {}
