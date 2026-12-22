"use client";

import { useActionState } from "react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { signIn, type SignInState } from "../actions";

const initialState: SignInState = { message: "", email: "" };

export function SignInForm({ next }: { next: string }) {
  const [state, action, pending] = useActionState(signIn, initialState);
  return (
    <form action={action} className="grid gap-4">
      <input type="hidden" name="next" value={next} />
      <div>
        <label
          htmlFor="masuk-email"
          className="mb-1 block text-xs font-semibold"
        >
          Email
        </label>
        <Input
          id="masuk-email"
          name="email"
          type="email"
          autoComplete="email"
          maxLength={254}
          required
          defaultValue={state.email}
          placeholder="nama@email.com"
          aria-describedby="masuk-status"
        />
      </div>
      <div>
        <label
          htmlFor="masuk-password"
          className="mb-1 block text-xs font-semibold"
        >
          Kata sandi
        </label>
        <Input
          id="masuk-password"
          name="password"
          type="password"
          autoComplete="current-password"
          minLength={8}
          maxLength={72}
          required
          aria-describedby="masuk-hint masuk-status"
        />
        <p id="masuk-hint" className="mt-1 text-xs text-muted-foreground">
          Minimal 8 karakter.
        </p>
      </div>
      <div role="status" aria-live="polite" id="masuk-status">
        {state.message && (
          <p className="rounded-chip bg-warning p-3 text-sm font-semibold text-warning-ink">
            {state.message}
          </p>
        )}
      </div>
      <div className="flex flex-wrap gap-2">
        <Button
          type="submit"
          name="intent"
          value="masuk"
          size="lg"
          disabled={pending}
        >
          {pending ? "Memproses…" : "Masuk"}
        </Button>
        <Button
          type="submit"
          name="intent"
          value="daftar"
          size="lg"
          variant="outline"
          disabled={pending}
        >
          Buat akun baru
        </Button>
      </div>
    </form>
  );
}
