import { Module } from "@nestjs/common";
import { HttpModule } from "@nestjs/axios";
import { EnvModule } from "@/infra/env/env.module";
import { ValidateCaptchaService } from "./services/validate-captcha.service";

@Module({
  imports: [HttpModule, EnvModule],
  providers: [ValidateCaptchaService],
  exports: [ValidateCaptchaService],
})
export class CaptchaModule {}
