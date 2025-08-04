import { NoCompanyIdRequired } from "@/common/decorators/no-company-id-required.decorator";
import { AuthGuard } from "@/common/guards/auth.guard";
import { UserPayloadProps } from "@/common/interfaces/user-payload-props";
import { UserPayloadParam } from "@/common/param/user-payload.param";
import { ZodValidationPipe } from "@/common/pipes/zod-validation.pipe";
import {
  ChangePasswordDto,
  changePasswordSchema,
} from "@/modules/user/dto/change-password.dto";
import { ChangePasswordService } from "@/modules/user/services/change-password.service";
import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  InternalServerErrorException,
  Post,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiTags,
} from "@nestjs/swagger";

@ApiTags("Usuários/change-password")
@Controller("user")
@UseGuards(AuthGuard)
export class ChangePasswordController {
  constructor(private readonly changePasswordService: ChangePasswordService) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @NoCompanyIdRequired()
  @ApiOkResponse({
    description: "Senha alterada com sucesso",
  })
  @ApiBadRequestResponse({
    description: "Usuário não encontrado ou senha inválida",
  })
  @ApiInternalServerErrorResponse({
    description: "Erro interno do servidor",
  })
  async changePassword(
    @UserPayloadParam() user: UserPayloadProps,
    @Body(new ZodValidationPipe(changePasswordSchema)) body: ChangePasswordDto,
  ) {
    const result = await this.changePasswordService.execute({
      userId: user.id,
      body,
    });

    if (result.status === "success") {
      return {
        message: "Senha alterada com sucesso",
      };
    }

    switch (result.error) {
      case "Usuário não encontrado":
        throw new BadRequestException({
          message: result.error,
        });
      case "Senha inválida":
        throw new BadRequestException({
          message: result.error,
        });
      default:
        throw new InternalServerErrorException({
          message: "Erro interno do servidor",
        });
    }
  }
}
