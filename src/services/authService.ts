import type {
  LoginPayload,
  LoginResponse,
  SignupPayload,
  SignupResponse,
} from "@/types/api";
import { mockUser } from "@/services/mockData";

const delay = async () => new Promise((resolve) => setTimeout(resolve, 350));

export const authService = {
  async login(payload: LoginPayload): Promise<LoginResponse> {
    await delay();
    return {
      data: { ...mockUser, email: payload.email },
      message:
        "API placeholder: replace with a POST request to your backend auth login endpoint.",
    };
  },

  async signup(payload: SignupPayload): Promise<SignupResponse> {
    await delay();
    return {
      data: {
        ...mockUser,
        email: payload.email,
        pharmacyName: payload.pharmacyName,
      },
      message:
        "API placeholder: replace with a POST request to your backend pharmacy signup endpoint.",
    };
  },

  async logout(): Promise<void> {
    await delay();
  },
};
