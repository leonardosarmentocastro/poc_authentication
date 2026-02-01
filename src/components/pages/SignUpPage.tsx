"use client";

import { useForm } from "@tanstack/react-form";
import { z } from "zod";
import {
  TextInput,
  PasswordInput,
  Button,
  Loader,
  Progress,
} from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import Link from "next/link";
import Image from "next/image";
import { useState } from "react";
import { SignUpCompleteModal } from "@/components/modals/SignUpCompleteModal";
import { EmailAlreadyExistsModal } from "@/components/modals/EmailAlreadyExistsModal";

// Hardcoded email to simulate "email already exists" scenario
const EXISTING_EMAIL = "email@already-exists.com";

// Password strength validation utilities
const passwordStrengthCriteria = {
  hasNumber: /\d/,
  hasLowercase: /[a-z]/,
  hasUppercase: /[A-Z]/,
  hasSpecialChar: /[!@#$%^&*(),.?":{}|<>]/,
  minLength: 6,
};

function getPasswordStrength(password: string) {
  const criteria = {
    hasMinLength: password.length >= passwordStrengthCriteria.minLength,
    hasNumber: passwordStrengthCriteria.hasNumber.test(password),
    hasLowercase: passwordStrengthCriteria.hasLowercase.test(password),
    hasUppercase: passwordStrengthCriteria.hasUppercase.test(password),
    hasSpecialChar: passwordStrengthCriteria.hasSpecialChar.test(password),
  };

  const passedCount = Object.values(criteria).filter(Boolean).length;
  const totalCriteria = 5;
  const percentage = (passedCount / totalCriteria) * 100;

  let color: "red" | "yellow" | "green" = "red";
  if (passedCount >= totalCriteria) {
    color = "green";
  } else if (passedCount >= 3) {
    color = "yellow";
  }

  return { criteria, passedCount, percentage, color, totalCriteria };
}

function isPasswordStrong(password: string): boolean {
  const strength = getPasswordStrength(password);
  return strength.passedCount >= strength.totalCriteria;
}

// Zod schemas for field-level validation
const emailSchema = z
  .email({ error: "Formato de e-mail inválido" })
  .min(1, { error: "E-mail é obrigatório" });

const passwordSchema = z
  .string()
  .min(1, { error: "Senha é obrigatória" })
  .refine(isPasswordStrong, {
    error: "A senha não atende todos os critérios de segurança",
  });

const confirmPasswordSchema = z.string().min(1, { error: "Confirmação de senha é obrigatória" });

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

// Confirm password validator with password matching
// eslint-disable-next-line @typescript-eslint/no-explicit-any
function validateConfirmPassword({ value, fieldApi }: { value: string; fieldApi: any }) {
  const result = confirmPasswordSchema.safeParse(value);
  if (!result.success) return result.error.issues[0].message;
  const password = fieldApi.form.getFieldValue("password") as string;
  if (value !== password) return "As senhas não coincidem";
  return undefined;
}

function sleep(ms: number) {
  return new Promise((resolve) => setTimeout(resolve, ms));
}

export function SignUpPage() {
  const [signUpCompleteModalOpened, { open: openSignUpCompleteModal, close: closeSignUpCompleteModal }] =
    useDisclosure(false);
  const [emailAlreadyExistsModalOpened, { open: openEmailAlreadyExistsModal, close: closeEmailAlreadyExistsModal }] =
    useDisclosure(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [submittedEmail, setSubmittedEmail] = useState("");

  const form = useForm({
    defaultValues: {
      email: "",
      password: "",
      confirmPassword: "",
    },
    onSubmit: async ({ value }) => {
      setIsSubmitting(true);
      await sleep(2000);
      setIsSubmitting(false);
      setSubmittedEmail(value.email);
      form.reset();

      // Check if email already exists (simulated with hardcoded email)
      if (value.email.toLowerCase() === EXISTING_EMAIL) {
        openEmailAlreadyExistsModal();
      } else {
        openSignUpCompleteModal();
      }
    },
  });

  return (
    <>
      <SignUpCompleteModal
        opened={signUpCompleteModalOpened}
        onClose={closeSignUpCompleteModal}
        email={submittedEmail}
      />

      <EmailAlreadyExistsModal
        opened={emailAlreadyExistsModalOpened}
        onClose={closeEmailAlreadyExistsModal}
        email={submittedEmail}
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
              Criar uma conta
            </h1>
            <p className="text-[14px] text-black text-center">
              Defina seus dados de cadastro para ter acesso à nossa plataforma.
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
              {/* Email Field */}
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

              {/* Password Field with Strength Indicator */}
              <div>
                <form.Field
                  name="password"
                  validators={{
                    onBlur: validatePassword,
                    onChange: validatePassword,
                  }}
                >
                  {(field) => {
                    const strength = getPasswordStrength(field.state.value);
                    return (
                      <>
                        <PasswordInput
                          label="Senha"
                          placeholder="Clique aqui e digite sua senha de acesso"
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

                        {field.state.value && (
                          <div className="mt-2">
                            <Progress
                              value={strength.percentage}
                              color={strength.color}
                              size="sm"
                              radius="xl"
                            />
                            <ul className="mt-2 space-y-1 text-[12px]">
                              <li
                                className={
                                  strength.criteria.hasMinLength
                                    ? "text-green-600"
                                    : "text-gray-500"
                                }
                              >
                                {strength.criteria.hasMinLength ? "✓" : "○"}{" "}
                                Mínimo de 6 caracteres
                              </li>
                              <li
                                className={
                                  strength.criteria.hasLowercase
                                    ? "text-green-600"
                                    : "text-gray-500"
                                }
                              >
                                {strength.criteria.hasLowercase ? "✓" : "○"}{" "}
                                Contém letra minúscula
                              </li>
                              <li
                                className={
                                  strength.criteria.hasUppercase
                                    ? "text-green-600"
                                    : "text-gray-500"
                                }
                              >
                                {strength.criteria.hasUppercase ? "✓" : "○"}{" "}
                                Contém letra maiúscula
                              </li>
                              <li
                                className={
                                  strength.criteria.hasNumber
                                    ? "text-green-600"
                                    : "text-gray-500"
                                }
                              >
                                {strength.criteria.hasNumber ? "✓" : "○"} Contém
                                número
                              </li>
                              <li
                                className={
                                  strength.criteria.hasSpecialChar
                                    ? "text-green-600"
                                    : "text-gray-500"
                                }
                              >
                                {strength.criteria.hasSpecialChar ? "✓" : "○"}{" "}
                                Contém caractere especial (!@#$%^&*)
                              </li>
                            </ul>
                          </div>
                        )}

                        {field.state.meta.isTouched &&
                          field.state.meta.errors.length > 0 &&
                          !field.state.value && (
                            <p className="text-[14px] font-medium text-red-500 mt-[5px]">
                              {field.state.meta.errors[0]}
                            </p>
                          )}
                      </>
                    );
                  }}
                </form.Field>
              </div>

              {/* Confirm Password Field */}
              <div>
                <form.Field
                  name="confirmPassword"
                  validators={{
                    onBlur: validateConfirmPassword,
                    onChangeListenTo: ["password"],
                    onChange: validateConfirmPassword,
                  }}
                >
                  {(field) => (
                    <>
                      <PasswordInput
                        label="Digite sua senha novamente"
                        placeholder="Digite sua senha de acesso novamente"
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

              {/* Submit Button */}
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
                      "Criar uma conta na plataforma"
                    )}
                  </Button>
                )}
              </form.Subscribe>
            </fieldset>
          </form>

          <footer className="mt-[20px] text-center">
            <p className="text-[14px] font-normal">Já tem uma conta?</p>
            <Link
              href="/signin"
              className="text-[14px] font-semibold text-sky-500 hover:text-sky-600 hover:underline"
            >
              Clique aqui para entrar na plataforma
            </Link>
          </footer>
        </article>
      </main>
    </>
  );
}

