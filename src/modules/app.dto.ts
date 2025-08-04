import { ApiProperty } from "@nestjs/swagger";

export class ContactUsDTO {
  @ApiProperty({
    description: "Nome do usuário",
    example: "João Silva",
  })
  name: string;

  @ApiProperty({
    description: "Email do usuário",
    example: "joao.silva@email.com",
  })
  email: string;

  @ApiProperty({
    description: "Telefone do usuário",
    example: "(11) 98765-4321",
  })
  phone: string;

  @ApiProperty({
    description: "Descrição da mensagem",
    example: "Gostaria de obter mais informações sobre o serviço.",
  })
  description: string;

  @ApiProperty({
    description: "Token do reCAPTCHA gerado no frontend",
    example: "03AGdBq24PBCbwiDRVu...",
  })
  captchaToken: string;
}

export class ContactUsResponseDTO {
  @ApiProperty({
    description: "Mensagem de sucesso",
    example: "Mensagem enviada com sucesso!",
  })
  message: string;
}