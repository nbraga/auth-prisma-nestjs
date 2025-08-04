import { ServiceResponseProps } from "@/common/interfaces/service-response-props";

export interface ValidateCaptchaParams {
  token: string;
}

export type ValidateCaptchaResponse = {
  isValid: boolean;
};

export type ValidateCaptchaErrors =
  | 'Token inválido'
  | 'Erro na validação do reCAPTCHA'
  | 'Erro interno do servidor';

export interface ValidateCaptchaUseCase
  extends ServiceResponseProps<
    ValidateCaptchaParams,
    ValidateCaptchaErrors,
    ValidateCaptchaResponse
  > {}