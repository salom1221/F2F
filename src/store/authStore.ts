import { create } from "zustand";
import { authService } from "@/services/authService";
import type { LoginPayload, SignupPayload } from "@/types/api";
import type { AuthUser } from "@/types/models";

interface AuthState {
  user: AuthUser | null;
  loading: boolean;
  error: string | null;
  login: (payload: LoginPayload) => Promise<void>;
  signup: (payload: SignupPayload) => Promise<void>;
  logout: () => Promise<void>;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  loading: false,
  error: null,
  login: async (payload) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.login(payload);
      set({ user: response.data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Login failed", loading: false });
    }
  },
  signup: async (payload) => {
    set({ loading: true, error: null });
    try {
      const response = await authService.signup(payload);
      set({ user: response.data, loading: false });
    } catch (error) {
      set({ error: error instanceof Error ? error.message : "Signup failed", loading: false });
    }
  },
  logout: async () => {
    set({ loading: true, error: null });
    await authService.logout();
    set({ user: null, loading: false });
  },
}));
