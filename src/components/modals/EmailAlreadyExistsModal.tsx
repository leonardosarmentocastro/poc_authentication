"use client";

import { Button, Modal } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { ForgotPasswordModal } from "./ForgotPasswordModal";

interface EmailAlreadyExistsModalProps {
  opened: boolean;
  onClose: () => void;
  email: string;
}

export function EmailAlreadyExistsModal({
  opened,
  onClose,
  email,
}: EmailAlreadyExistsModalProps) {
  const [forgotPasswordModalOpened, { open: openForgotPasswordModal, close: closeForgotPasswordModal }] = useDisclosure(false);

  const handleForgotPassword = () => {
    onClose();
    openForgotPasswordModal();
  };

  return (
    <>
      <ForgotPasswordModal
        opened={forgotPasswordModalOpened}
        onClose={closeForgotPasswordModal}
      />

      <Modal
        opened={opened}
        onClose={onClose}
        centered
        withCloseButton={false}
        size="md"
        overlayProps={{
          backgroundOpacity: 0.55,
          blur: 3,
        }}
        classNames={{
          content: "!rounded-lg !p-0",
          body: "!p-0",
        }}
      >
        <article className="p-6">
          <header className="text-center mb-4">
            <h2 className="text-[18px] font-extrabold text-gray-900 uppercase tracking-wide">
              Já existe uma conta utilizando este e-mail
            </h2>
            <p className="text-[14px] text-black text-center mt-3">
              Uma conta com o email &quot;{email}&quot; já existe em nossa plataforma.
            </p>
            <p className="text-[14px] text-black text-center mt-3">
              Clique no botão a seguir para utilizar suas informações cadastrais
              para entrar na plataforma.
            </p>
          </header>

          <Button
            fullWidth
            color="dark"
            size="md"
            radius="md"
            className="!text-[14px]"
            onClick={onClose}
          >
            Entendi, obrigado
          </Button>

          <div className="mt-4 text-center">
            <p className="text-[14px] font-normal">Esqueceu sua senha?</p>
            <button
              type="button"
              onClick={handleForgotPassword}
              className="!text-[14px] !font-semibold !text-sky-500 hover:!text-sky-600 hover:!underline !bg-transparent !border-none !cursor-pointer !p-0"
            >
              Clique aqui para redefinir sua senha
            </button>
          </div>
        </article>
      </Modal>
    </>
  );
}

