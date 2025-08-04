import { SendContactUsEmailService } from "@/infra/mail/services/send-contact-us-email.service";
import { Body, Controller, Get, Post } from "@nestjs/common";
import { ApiOperation, ApiResponse, ApiTags } from "@nestjs/swagger";
import { ContactUsDTO, ContactUsResponseDTO } from "./app.dto";
import { AppService } from "./app.service";

@ApiTags("App")
@Controller()
export class AppController {
  constructor(
    private readonly appService: AppService,
    private readonly sendContactUsEmailService: SendContactUsEmailService,
  ) {}

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Post("contact-us")
  @ApiOperation({ summary: "Enviar mensagem de contato" })
  @ApiResponse({
    status: 200,
    description: "Mensagem enviada com sucesso",
    type: ContactUsResponseDTO,
  })
  @ApiResponse({
    status: 401,
    description: "Validação de CAPTCHA falhou",
  })
  async contactUs(
    @Body() contactUsDTO: ContactUsDTO,
  ): Promise<ContactUsResponseDTO> {
   
    const result = await this.sendContactUsEmailService.execute({
      name: contactUsDTO.name,
      email: contactUsDTO.email,
      phone: contactUsDTO.phone,
      description: contactUsDTO.description,
      captchaToken: contactUsDTO.captchaToken,
    });

    if (result.status === "error") {
     
      if (result.error === "Validação de CAPTCHA falhou") {
        throw new Error("CAPTCHA validation failed");
      }
      throw new Error(result.error);
    }

    return { message: result.data.message };
  }

  
}
