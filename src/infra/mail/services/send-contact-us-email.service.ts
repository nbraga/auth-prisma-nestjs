import { MailTransporter } from "@/common/mail/mail.transporter";
import { ValidateCaptchaService } from "@/infra/captcha/services/validate-captcha.service";
import { EnvService } from "@/infra/env/env.service";
import { renderTemplate } from "@/utils/email.util";
import { Injectable } from "@nestjs/common";
import {
  SendContactUsEmailErrors,
  SendContactUsEmailParams,
  SendContactUsEmailResponse,
  SendContactUsEmailUseCase,
} from "../use-cases/send-contact-us-email.use-case";

@Injectable()
export class SendContactUsEmailService implements SendContactUsEmailUseCase {
  constructor(
    private readonly mailTransporter: MailTransporter,
    private readonly validateCaptchaService: ValidateCaptchaService,
    private readonly envService: EnvService,
  ) {}

  async execute({
    name,
    email,
    phone,
    description,
    captchaToken,
  }: SendContactUsEmailParams): Promise<
    | { status: "success"; data: SendContactUsEmailResponse }
    | { status: "error"; error: SendContactUsEmailErrors }
  > {
    try {
      // Validar o CAPTCHA primeiro
      const captchaResult = await this.validateCaptchaService.execute({
        token: captchaToken,
      });

      if (captchaResult.status === "error" || !captchaResult.data.isValid) {
        return {
          status: "error",
          error: "Validação de CAPTCHA falhou",
        };
      }

      // Formata o telefone para exibição se necessário
      const formattedPhone = this.formatPhoneIfNeeded(phone);

      // Cria um resumo da descrição para o assunto (primeiros 30 caracteres)
      const descriptionSummary =
        description.length > 30
          ? `${description.substring(0, 30)}...`
          : description;

      const html = renderTemplate("contact-us", {
        name,
        email,
        phone: formattedPhone,
        description,
      });

      await this.mailTransporter.sendMail({
        to: this.envService.get("EMAIL_CONTACT_US"),
        subject: `[CLICS] Novo Contato | ${name} - ${descriptionSummary}`,
        body: html,
      });

      return {
        status: "success",
        data: { message: "Email enviado com sucesso" },
      };
    } catch {
      return {
        status: "error",
        error: "Erro ao enviar email",
      };
    }
  }

  private formatPhoneIfNeeded(phone: string): string {
    // Remove caracteres não numéricos
    const digits = phone.replace(/\D/g, "");

    // Se já estiver formatado ou não tiver o tamanho padrão brasileiro, retorna como está
    if (phone.includes("(") || (digits.length !== 10 && digits.length !== 11)) {
      return phone;
    }

    // Formata telefones brasileiros
    if (digits.length === 11) {
      // Celular com DDD
      return `(${digits.substring(0, 2)}) ${digits.substring(2, 7)}-${digits.substring(7)}`;
    } else if (digits.length === 10) {
      // Telefone fixo com DDD
      return `(${digits.substring(0, 2)}) ${digits.substring(2, 6)}-${digits.substring(6)}`;
    }

    return phone;
  }
}
