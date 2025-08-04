import { NoCompanyIdRequired } from "@/common/decorators/no-company-id-required.decorator";
import { AuthGuard } from "@/common/guards/auth.guard";
import { UserPayloadProps } from "@/common/interfaces/user-payload-props";
import { UserPayloadParam } from "@/common/param/user-payload.param";
import { ConfirmEmailUserService } from "@/modules/user/services/confirm-email-user.service";
import {
  BadRequestException,
  Controller,
  HttpCode,
  HttpStatus,
  InternalServerErrorException,
  Post,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiTags,
} from "@nestjs/swagger";

@ApiTags("Usuários")
@Controller("user/confirm-email")
@UseGuards(AuthGuard)
export class ConfirmEmailUserController {
  constructor(
    private readonly confirmEmailUserService: ConfirmEmailUserService,
  ) {}

  @Post()
  @HttpCode(HttpStatus.OK)
  @NoCompanyIdRequired()
  @ApiOkResponse({
    description: "Email do usuário confirmado com sucesso",
  })
  @ApiBadRequestResponse({
    description: "Usuário não encontrado",
  })
  @ApiInternalServerErrorResponse({
    description: "Erro interno do servidor",
  })
  async create(@UserPayloadParam() user: UserPayloadProps) {
    const result = await this.confirmEmailUserService.execute(user.id);

    if (result.status === "success") {
      return {
        message: "Email do usuário confirmado com sucesso",
      };
    }

    switch (result.error) {
      case "Usuário não encontrado":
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
