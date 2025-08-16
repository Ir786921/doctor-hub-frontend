type UserRole = "doctor" | "patient";

export interface FormData {
  name: string;
  email: string;
  password: string;
  role: UserRole;
}

export type FormErrors = Partial<Record<keyof FormData, string>>;