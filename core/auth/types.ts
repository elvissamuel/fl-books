export type AdminCredentials = {
  email: string;
  password: string;
};

export type AuthenticatedAdmin = {
  id: string;
  accessToken: string;
  refreshToken: string;
};

export type AdminSession = {
  userId: string;
  role: "admin";
  accessToken: string;
  refreshToken: string;
};

export type LoginFieldErrors = {
  email?: string;
  password?: string;
};

export type LoginFormState = {
  fieldErrors: LoginFieldErrors;
  message?: string;
  passwordSetupRequired?: boolean;
};

export type PasswordSetupFieldErrors = {
  newPassword?: string;
  confirmPassword?: string;
};

export type PasswordSetupFormState = {
  fieldErrors: PasswordSetupFieldErrors;
  message?: string;
  setupExpired?: boolean;
};

export const initialPasswordSetupState: PasswordSetupFormState = {
  fieldErrors: {},
};

export type PendingPasswordSetup = {
  email: string;
  setupToken: string;
};

export const initialLoginState: LoginFormState = {
  fieldErrors: {},
};
