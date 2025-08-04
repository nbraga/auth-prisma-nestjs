import { ServiceResponseProps } from "@/common/interfaces/service-response-props";

export interface FindMeParams {
  userId: string;
}

export type FindMeResponse = {
  id: string;
  email: string;
  fullName: string;
  phone: string;
  proofOfLife: string | null;
  sector: string | null;
  status: string;
  createdAt: Date;
  deletedAt: Date | null;
};

export type FindMeErrors = "Usuário não encontrado" | "Erro ao buscar usuário";

export type FindMeUseCase = ServiceResponseProps<
  FindMeParams,
  FindMeErrors,
  FindMeResponse
>;
