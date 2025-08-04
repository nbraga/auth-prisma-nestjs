import { CaptchaModule } from "@/infra/captcha/captcha.module";
import { envSchema } from "@/infra/env/env";
import { EnvModule } from "@/infra/env/env.module";
import { MailModule } from "@/infra/mail/mail.module";
import { PrismaModule } from "@/infra/prisma/prisma.module";
import { PrismaService } from "@/infra/prisma/prisma.service";
import { StorageModule } from "@/infra/storage/storage.module";
import { Module } from "@nestjs/common";
import { ConfigModule } from "@nestjs/config";
import { AppController } from "./app.controller";
import { AppService } from "./app.service";
import { AuthModule } from "./auth/auth.module";
import { UserModule } from "./user/user.module";

@Module({
  imports: [
    ConfigModule.forRoot({
      validate: (env) => envSchema.parse(env),
      isGlobal: true,
    }),
    EnvModule,
    UserModule,
    AuthModule,
    MailModule,
    CaptchaModule,
    StorageModule,
    PrismaModule,
  ],
  controllers: [AppController],
  providers: [
    AppService,
    PrismaService,
  ],
})
export class AppModule {}
