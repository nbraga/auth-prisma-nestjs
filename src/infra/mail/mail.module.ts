import { MailTransporter } from "@/common/mail/mail.transporter";
import { CaptchaModule } from "@/infra/captcha/captcha.module";
import { EnvModule } from "@/infra/env/env.module";
import { InvitationUserEmailService } from "@/infra/mail/services/invitation-user-email.service";
import { RecoveryPasswordEmailService } from "@/infra/mail/services/recovery-password-email.service";
import { Module } from "@nestjs/common";
import { SendContactUsEmailService } from "./services/send-contact-us-email.service";
import { InvitationConfirmEmailUserService } from "./services/invitation-confirm-email-user.service";

@Module({
  imports: [EnvModule, CaptchaModule],
  providers: [
    MailTransporter,
    InvitationUserEmailService,
    SendContactUsEmailService,
    RecoveryPasswordEmailService,
    InvitationConfirmEmailUserService,
  ],
  exports: [
    MailTransporter,
    InvitationUserEmailService,
    SendContactUsEmailService,
    RecoveryPasswordEmailService,
    InvitationConfirmEmailUserService,
  ],
})
export class MailModule {}
