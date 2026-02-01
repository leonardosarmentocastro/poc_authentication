"use client";

import { Button, Modal, Loader } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { EmailSentModal } from "./EmailSentModal";

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface SignUpCompleteModalProps {
  opened: boolean;
  onClose: () => void;
  email: string;
}

export function SignUpCompleteModal({
  opened,
  onClose,
  email,
}: SignUpCompleteModalProps) {
  const router = useRouter();
  const [isResending, setIsResending] = useState(false);
  const [emailSentModalOpened, { open: openEmailSentModal, close: closeEmailSentModal }] = useDisclosure(false);

  const handleResendEmail = async () => {
    setIsResending(true);
    await sleep(2000);
    setIsResending(false);
    onClose();
    openEmailSentModal();
  };

  const handleClose = () => {
    setIsResending(false);
    onClose();
  };

  const handleConfirm = () => {
    handleClose();
    router.push("/signin");
  };

  return (
    <>
      <EmailSentModal
        opened={emailSentModalOpened}
        onClose={closeEmailSentModal}
      />

      <Modal
        opened={opened}
        onClose={handleClose}
        centered
        withCloseButton={false}
        size="md"
        closeOnClickOutside={!isResending}
        closeOnEscape={!isResending}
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
          {isResending ? (
            <div className="flex flex-col items-center justify-center py-12">
              <Loader size="lg" color="dark" />
              <p className="text-[14px] text-gray-600 mt-4">
                Reenviando e-mail de cadastro...
              </p>
            </div>
          ) : (
            <>
              <header className="text-center mb-4">
                <h2 className="text-[18px] font-extrabold text-gray-900 uppercase tracking-wide">
                  Seu cadastro está quase concluído...
                </h2>
                <p className="text-[14px] text-sky-500 text-center mt-3 font-semibold">
                  Um e-mail de confirmação de cadastro foi enviado para &quot;{email}&quot;.
                </p>
                <p className="text-[14px] text-black text-center mt-3">
                  Para que possamos finalizar seu cadastro, e ter certeza de que não
                  estamos lidando com tentativas fraudulentas de cadastro, precisamos
                  que você:
                </p>
              </header>

              <ol className="list-decimal list-inside text-[14px] text-black space-y-1 mb-4">
                <li>Abra sua caixa de e-mail</li>
                <li>
                  Procure por um e-mail de{" "}
                  <span className="font-semibold">&quot;oficial@esportedez.org&quot;</span>{" "}
                  com o título de{" "}
                  <span className="font-semibold">&quot;CONCLUSÃO DE CADASTRO&quot;</span>
                </li>
                <li>
                  Clique no botão{" "}
                  <span className="font-semibold">&quot;CONCLUIR CADASTRO&quot;</span>
                </li>
              </ol>

              <p className="text-[14px] text-black text-center mb-4">
                E então, você poderá utilizar suas credenciais para acessar a nossa
                plataforma.
              </p>

              <Button
                fullWidth
                color="dark"
                size="md"
                radius="md"
                className="!text-[14px]"
                onClick={handleConfirm}
              >
                Entendi, obrigado
              </Button>

              <div className="mt-4 text-center">
                <p className="text-[14px] font-normal">Não recebeu e-mail algum?</p>
                <button
                  type="button"
                  onClick={handleResendEmail}
                  className="!text-[14px] !font-semibold !text-sky-500 hover:!text-sky-600 hover:!underline !bg-transparent !border-none !cursor-pointer !p-0"
                >
                  Clique aqui para re-enviar o e-mail de cadastro
                </button>
              </div>
            </>
          )}
        </article>
      </Modal>
    </>
  );
}

