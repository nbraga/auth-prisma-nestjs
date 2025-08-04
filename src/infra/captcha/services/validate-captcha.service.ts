import { Injectable, Logger } from "@nestjs/common";
import { HttpService } from "@nestjs/axios";
import { EnvService } from "@/infra/env/env.service";
import { firstValueFrom } from "rxjs";
import {
  ValidateCaptchaErrors,
  ValidateCaptchaParams,
  ValidateCaptchaResponse,
  ValidateCaptchaUseCase,
} from "../use-cases/validate-captcha.use-case";

@Injectable()
export class ValidateCaptchaService implements ValidateCaptchaUseCase {
  private readonly logger = new Logger(ValidateCaptchaService.name);

  constructor(
    private readonly httpService: HttpService,
    private readonly envService: EnvService
  ) {}

  async execute({
    token,
  }: ValidateCaptchaParams): Promise<
    | { status: "success"; data: ValidateCaptchaResponse }
    | { status: "error"; error: ValidateCaptchaErrors }
  > {
    try {
      // Se não houver chave configurada, retorna true para facilitar o desenvolvimento
      const secretKey = this.envService.get("RECAPTCHA_SECRET_KEY");
      if (!secretKey) {
        this.logger.warn("RECAPTCHA_SECRET_KEY não configurada. Validação ignorada.");
        return {
          status: "success",
          data: { isValid: true },
        };
      }

      // Faz a requisição para a API do Google reCAPTCHA
      const response = await firstValueFrom(
        this.httpService.post(
          "https://www.google.com/recaptcha/api/siteverify",
          null,
          {
            params: {
              secret: secretKey,
              response: token,
            },
          }
        )
      );

      // Verifica se a resposta foi bem-sucedida
      if (response.data.success) {
        return {
          status: "success",
          data: { isValid: true },
        };
      }

      // Loga os erros retornados pelo Google
      if (response.data["error-codes"]) {
        this.logger.error(
          `Erro na validação do reCAPTCHA: ${response.data["error-codes"].join(", ")}`
        );
      }

      return {
        status: "error",
        error: "Token inválido",
      };
    } catch (error) {
      this.logger.error(`Erro ao validar token do reCAPTCHA: ${error.message}`);
      return {
        status: "error",
        error: "Erro interno do servidor",
      };
    }
  }
}