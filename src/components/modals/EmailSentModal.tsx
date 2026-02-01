"use client";

import { Button, Modal } from "@mantine/core";

interface EmailSentModalProps {
  opened: boolean;
  onClose: () => void;
}

export function EmailSentModal({ opened, onClose }: EmailSentModalProps) {
  return (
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
            E-mail enviado
          </h2>
          <p className="text-[14px] text-black text-center mt-2">
            Procure em sua caixa de entrada por um e-mail de{" "}
            <span className="font-semibold">&quot;oficial@esportedez.org&quot;</span> com o título{" "}
            <span className="font-semibold">&quot;REDEFINIÇÃO DE SENHA&quot;</span>, e siga as
            instruções para criar uma nova senha.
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
      </article>
    </Modal>
  );
}

