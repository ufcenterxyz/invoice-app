'use client';

import { signIn } from "next-auth/react";
import { Button } from "@heroui/button";
import { FcGoogle } from "react-icons/fc";

export function SignInButton() {
  return (
    <div className="flex flex-col items-center gap-2">
      <Button
        color="primary"
        variant="flat"
        startContent={<FcGoogle className="text-xl" />}
        onPress={() => signIn("google", { callbackUrl: "/dashboard" })}
      >
        Sign in with Google
      </Button>
      <p className="text-xs text-default-500">
        New users will be automatically registered
      </p>
    </div>
  );
}
