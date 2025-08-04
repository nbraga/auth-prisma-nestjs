export type RoleType = "PROVIDER" | "PURCHASER" | "ADMIN" | "ACCOUNTANT";

export interface ParamsCreateUserProps {
  user: {
    email: string;
    password: string;
    fullName: string;
    phone: string;
  };
  company: {
    tradeName: string;
    socialName: string;
    cnpj: string;
  };
  roles: string[];
}

type CompanyAddressProps = {
  postalCode: string;
  state: string;
  city: string;
  district: string;
  street: string;
  number: string;
  complement?: string;
};

export type CreateUserProps = {
  email: string;
  password: string;
  name: string;
  role: string;
  companyAddress: CompanyAddressProps[];
};

export type ParamsUpdateUserProps = {
  userId: string;
  body: {
    fullName: string;
    phone: string;
    email: string;
    sector: string;
  };
};

export type CreateUserResponse = {
  id: string;
  email: string;
  password: string;
  name: string;
  role: string;
  companyAddress: CompanyAddressProps[];
};

export type ResponseFindByEmailUserRepositoryProps = {
  email: string;
  id: string;
  password: string;
  fullName: string;
  phone: string;
  proofOfLife: string | null;
  sector: string | null;
  status: string;
  createdAt: Date;
  deletedAt: Date | null;
  roles: string[];
};

export type ResponseUserRepositoryProps = {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
  proofOfLife: string | null;
  sector: string | null;
  status: any;
  acceptedTerms: boolean;
  acceptedPrivacyPolicy: boolean;
  createdAt: Date;
  deletedAt: Date | null;
} | null;

export interface ParamsCreateUserByInvitationProps {
  email: string;
  password: string;
  fullName: string;
  phone?: string;
  roles: RoleType[];
  sentByUserId: string;
  companyId: string;
}

export type ResponseCreateUserRepositoryProps = {
  id: string;
  email: string;
  password: string;
  fullName: string;
  phone: string;
};

export type ParamsUpdatePasswordUserProps = {
  userId: string;
  password: string;
};

export type ParamsFindUserWithCompanyProps = {
  userId: string;
  companyId: string;
};

export type ResponseFindUserWithCompanyRepositoryProps = {
  id: string;
  role: string;
  user: {
    id: string;
    email: string;
    fullName: string;
    phone: string;
    sector: string | null;
  };
  company: {
    id: string;
    cnpj: string;
    tradeName: string;
    socialName: string;
  };
} | null;

export interface UserRepository {
  create(
    params: ParamsCreateUserProps,
  ): Promise<ResponseCreateUserRepositoryProps>;

  findByEmail(email: string): Promise<ResponseUserRepositoryProps | null>;

  findById(id: string): Promise<ResponseUserRepositoryProps | null>;

  update({ userId, body }: ParamsUpdateUserProps): Promise<void>;

  delete(id: string): Promise<void>;

  updateStatus(userId: string): Promise<void>;

  updatePassword({
    userId,
    password,
  }: ParamsUpdatePasswordUserProps): Promise<void>;
}
