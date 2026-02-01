"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  TextInput,
  PasswordInput,
  Button,
  Modal,
  Text,
  Loader,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { ForgotPasswordModal } from "@/components/modals/ForgotPasswordModal";

// Zod schemas for field-level validation
const emailSchema = z.email({ error: "Formato de e-mail inválido" }).min(1, { error: "E-mail é obrigatório" });
const passwordSchema = z.string().min(1, { error: "Senha é obrigatória" });

// Helper to create a validator from a Zod schema
function createSchemaValidator<T>(schema: z.ZodType<T>) {
  return ({ value }: { value: T }) => {
    const result = schema.safeParse(value);
    return result.success ? undefined : result.error.issues[0].message;
  };
}

// Reusable validators
const validateEmail = createSchemaValidator(emailSchema);
const validatePassword = createSchemaValidator(passwordSchema);

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function SignInPage() {
  const [resultModalOpened, { open: openResultModal, close: closeResultModal }] = useDisclosure(false);
  const [forgotPasswordModalOpened, { open: openForgotPasswordModal, close: closeForgotPasswordModal }] = useDisclosure(false);
  const [isSubmitting, setIsSubmitting] = useState(false);

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
    },
    onSubmit: async () => {
      setIsSubmitting(true);
      await sleep(2000);
      setIsSubmitting(false);
      openResultModal();
    },
  });

  return (
    <>
      <Modal opened={resultModalOpened} onClose={closeResultModal} title="Resultado" centered>
        <Text>TO-DO</Text>
      </Modal>

      <ForgotPasswordModal
        opened={forgotPasswordModalOpened}
        onClose={closeForgotPasswordModal}
      />

      <main className="min-h-screen flex items-center justify-center bg-[#f0f0f0] p-4">
        <article className="bg-white rounded-lg shadow-md w-full max-w-md p-8">
          <header className="flex flex-col items-center mb-[20px]">
            <figure className="mb-4">
              <Image
                src="/logo.svg"
                alt="Logo da empresa"
                width={80}
                height={80}
                priority
              />
            </figure>
            <h1 className="text-[20px] font-extrabold text-gray-900 uppercase tracking-wide">
              Entrar na sua conta
            </h1>
            <p className="text-[14px] text-black text-center">
              Bem vindo! Insira seus dados de cadastro
              <br />
              para entrar em nossa plataforma.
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
                        placeholder="Clique aqui e digite seu e-mail"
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

              <div>
                <form.Field
                  name="password"
                  validators={{
                    onBlur: validatePassword,
                    onChange: validatePassword,
                  }}
                >
                  {(field) => (
                    <>
                      <PasswordInput
                        label="Senha"
                        placeholder="Digite aqui sua senha de acesso"
                        classNames={{
                          input: "!bg-[#F1F3F5] !border-none",
                          label: "!text-black !text-[14px] !font-semibold",
                        }}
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

              <nav className="text-left">
                <button
                  type="button"
                  onClick={openForgotPasswordModal}
                  className="!text-[14px] !font-semibold !text-sky-500 hover:!text-sky-600 hover:!underline !bg-transparent !border-none !cursor-pointer !p-0"
                >
                  Esqueceu sua senha?
                </button>
              </nav>

              <form.Subscribe
                selector={(state) => {
                  // Check if ALL fields have been touched (and there are fields)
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
                      "Entrar na plataforma"
                    )}
                  </Button>
                )}
              </form.Subscribe>
            </fieldset>
          </form>

          <footer className="mt-[20px] text-center">
            <p className="text-[14px] font-normal">
              Não tem uma conta?
            </p>
            <Link
              href="/signup"
              className="text-[14px] font-semibold text-sky-500 hover:text-sky-600 hover:underline"
            >
              Clique aqui para criar uma conta
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}

