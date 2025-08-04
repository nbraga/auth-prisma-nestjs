import { NoCompanyIdRequired } from "@/common/decorators/no-company-id-required.decorator";
import { UserPayloadProps } from "@/common/interfaces/user-payload-props";
import { UserPayloadParam } from "@/common/param/user-payload.param";
import {
  BadRequestException,
  Controller,
  Get,
  HttpCode,
  HttpStatus,
  InternalServerErrorException,
} from "@nestjs/common";
import {
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiTags,
} from "@nestjs/swagger";
import { FindMeService } from "../services/find-me.service";

@ApiTags("Usuários")
@Controller("user/me")
export class FindMeController {
  constructor(private readonly findMeService: FindMeService) {}

  @ApiBearerAuth()
  @Get()
  @NoCompanyIdRequired()
  @HttpCode(HttpStatus.OK)
  @ApiOkResponse({
    description: "Informações completas do usuário retornadas com sucesso",
  })
  @ApiInternalServerErrorResponse({ description: "Erro interno do servidor" })
  async findMe(@UserPayloadParam() user: UserPayloadProps) {
    const result = await this.findMeService.execute({
      userId: user.id,
    });

    if (result.status === "success") {
      return {
        message: "Informações completas do usuário retornadas com sucesso",
        user: result.data,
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
