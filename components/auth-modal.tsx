'use client';

import { signIn } from "next-auth/react";
import { Modal, ModalContent, ModalHeader, ModalBody, ModalFooter } from "@heroui/modal";
import { Button } from "@heroui/button";
import { FcGoogle } from "react-icons/fc";

interface AuthModalProps {
  isOpen: boolean;
  onClose: () => void;
  callbackUrl?: string;
}

export function AuthModal({ isOpen, onClose, callbackUrl = "/dashboard" }: AuthModalProps) {
  const handleSignIn = () => {
    signIn("google", { callbackUrl });
  };

  return (
    <Modal isOpen={isOpen} onClose={onClose} size="sm">
      <ModalContent>
        <ModalHeader className="flex flex-col gap-1 text-center">
          <h3 className="text-xl font-bold">Sign in required</h3>
        </ModalHeader>
        <ModalBody className="text-center">
          <p className="text-default-600 dark:text-default-400">
            Please sign in with your Google account to access this feature.
          </p>
        </ModalBody>
        <ModalFooter className="flex justify-center">
          <Button
            color="primary"
            size="lg"
            startContent={<FcGoogle className="text-xl" />}
            onPress={handleSignIn}
            className="w-full"
          >
            Sign in with Google
          </Button>
        </ModalFooter>
      </ModalContent>
    </Modal>
  );
}
