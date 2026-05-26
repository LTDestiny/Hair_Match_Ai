import { beforeEach, describe, expect, it } from "vitest";
import { useAuthStore } from "@/stores/authStore";

describe("authStore", () => {
  beforeEach(() => {
    useAuthStore.setState({ user: null, isInitializing: false });
  });

  it("signs in demo user", () => {
    useAuthStore.getState().signInDemo();
    expect(useAuthStore.getState().user?.email).toBe("demo@hairmatch.ai");
  });

  it("signs out local user", () => {
    useAuthStore.getState().signInDemo();
    useAuthStore.getState().signOutLocal();
    expect(useAuthStore.getState().user).toBeNull();
  });
});
