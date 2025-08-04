import { AuthGuard } from "@/common/guards/auth.guard";
import { NoCompanyIdRequired } from "@/common/decorators/no-company-id-required.decorator";
import { UserPayloadProps } from "@/common/interfaces/user-payload-props";
import { UserPayloadParam } from "@/common/param/user-payload.param";
import { ZodValidationPipe } from "@/common/pipes/zod-validation.pipe";
import {
  UpdateUserDto,
  updateUserSchema,
} from "@/modules/user/dto/update-user.dto";
import { UpdateUserService } from "@/modules/user/services/update-user.service";
import {
  BadRequestException,
  Body,
  Controller,
  HttpCode,
  HttpStatus,
  InternalServerErrorException,
  Put,
  UseGuards,
} from "@nestjs/common";
import {
  ApiBadRequestResponse,
  ApiBearerAuth,
  ApiInternalServerErrorResponse,
  ApiOkResponse,
  ApiParam,
  ApiTags,
} from "@nestjs/swagger";

@ApiTags("Usuários")
@Controller("user")
@UseGuards(AuthGuard)
export class UpdateUserController {
  constructor(private readonly updateUserService: UpdateUserService) {}

  @Put()
  @HttpCode(HttpStatus.OK)
  @ApiBearerAuth()
  @NoCompanyIdRequired()
  @ApiParam({
    name: "userId",
    description: "ID do usuário a ser atualizado",
    type: "string",
  })
  @ApiOkResponse({
    description: "Usuário atualizado com sucesso",
  })
  @ApiBadRequestResponse({
    description: "Usuário não encontrado ou sem permissão",
  })
  @ApiInternalServerErrorResponse({
    description: "Erro interno do servidor",
  })
  async updateUser(
    @UserPayloadParam() user: UserPayloadProps,
    @Body(new ZodValidationPipe(updateUserSchema)) body: UpdateUserDto,
  ) {
    const result = await this.updateUserService.execute({
      userId: user.id,
      body,
    });

    if (result.status === "success") {
      return {
        message: "Usuário atualizado com sucesso",
      };
    }

    switch (result.error) {
      case "Usuário não encontrado":
        throw new BadRequestException({
          message: result.error,
        });
      case "Você não pode atualizar o usuário de outra empresa":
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
