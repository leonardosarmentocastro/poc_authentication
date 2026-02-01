"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import { TextInput, Button, Modal, Loader } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";
import { EmailSentModal } from "./EmailSentModal";

// Zod schema for email validation
const emailSchema = z
  .email({ error: "Formato de e-mail inválido" })
  .min(1, { error: "E-mail é obrigatório" });

// Helper to create a validator from a Zod schema
function createSchemaValidator<T>(schema: z.ZodType<T>) {
  return ({ value }: { value: T }) => {
    const result = schema.safeParse(value);
    return result.success ? undefined : result.error.issues[0].message;
  };
}

// Reusable validator
const validateEmail = createSchemaValidator(emailSchema);

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

interface ForgotPasswordModalProps {
  opened: boolean;
  onClose: () => void;
}

export function ForgotPasswordModal({
  opened,
  onClose,
}: ForgotPasswordModalProps) {
  const pathname = usePathname();
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [emailSentModalOpened, { open: openEmailSentModal, close: closeEmailSentModal }] = useDisclosure(false);

  const isOnSignUpPage = pathname === "/signup";

  const form = useForm({
    defaultValues: {
      email: "",
    },
    onSubmit: async () => {
      setIsSubmitting(true);
      await sleep(2000);
      setIsSubmitting(false);
      form.reset();
      onClose();
      openEmailSentModal();
    },
  });

  const handleClose = () => {
    form.reset();
    setIsSubmitting(false);
    onClose();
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
      <article className="p-6 pt-0">
        <header className="text-center mb-4">
          <h2 className="text-[18px] font-extrabold text-gray-900 uppercase tracking-wide">
            Esqueceu sua senha?
          </h2>
          <p className="text-[14px] text-black text-center mt-2">
            <span className="font-semibold">
              Preencha a caixa de texto a seguir com o e-mail que você utilizou
              para entrar na plataforma
            </span>
            , e enviaremos um e-mail de redefinição de senha para que você possa
            criar uma nova senha e entrar novamente na plataforma.
          </p>
        </header>

        <form
          onSubmit={(e) => {
            e.preventDefault();
            e.stopPropagation();
            form.handleSubmit();
          }}
        >
          <fieldset disabled={isSubmitting} className="space-y-4">
            <div>
              <form.Field
                name="email"
                validators={{
                  onBlur: validateEmail,
                  onChange: validateEmail,
                }}
              >
                {(field) => (
                  <>
                    <TextInput
                      label="E-mail"
                      classNames={{
                        input: "!bg-[#F1F3F5] !border-none",
                        label: "!text-black !text-[14px] !font-semibold",
                      }}
                      placeholder="Clique aqui e digite seu e-mail de cadastro"
                      withAsterisk
                      value={field.state.value}
                      onChange={(e) => field.handleChange(e.target.value)}
                      onBlur={field.handleBlur}
                      error={
                        field.state.meta.isTouched &&
                        field.state.meta.errors.length > 0
                      }
                    />
                    {field.state.meta.isTouched &&
                      field.state.meta.errors.length > 0 && (
                        <p className="text-[14px] font-medium text-red-500 mt-[5px]">
                          {field.state.meta.errors[0]}
                        </p>
                      )}
                  </>
                )}
              </form.Field>
            </div>

            <form.Subscribe
              selector={(state) => {
                const fieldMetaValues = Object.values(state.fieldMeta);
                const allFieldsTouched =
                  fieldMetaValues.length > 0 &&
                  fieldMetaValues.every((meta) => meta?.isTouched);

                return {
                  canSubmit: state.canSubmit,
                  isValidating: state.isValidating,
                  allFieldsTouched,
                };
              }}
            >
              {({ canSubmit, isValidating, allFieldsTouched }) => (
                <Button
                  type="submit"
                  fullWidth
                  color="dark"
                  size="md"
                  radius="md"
                  className="!text-[14px]"
                  disabled={isSubmitting || isValidating || !canSubmit || !allFieldsTouched}
                >
                  {isSubmitting ? (
                    <Loader size="sm" color="white" />
                  ) : (
                    "Enviar e-mail de redefinição de senha"
                  )}
                </Button>
              )}
            </form.Subscribe>
          </fieldset>
        </form>

        {!isOnSignUpPage && (
          <footer className="mt-[20px] text-center">
            <p className="text-[14px] font-normal">Não tem uma conta?</p>
            <Link
              href="/signup"
              className="text-[14px] font-semibold text-sky-500 hover:text-sky-600 hover:underline"
            >
              Clique aqui para criar uma conta
            </Link>
          </footer>
        )}
      </article>
      </Modal>
    </>
  );
}

