"use client";

import { useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { zodResolver } from "@hookform/resolvers/zod";
import { Controller, useForm } from "react-hook-form";
import { toast } from "sonner";
import * as z from "zod";

import { Button } from "@/components/ui/button";
import { Card, CardContent } from "@/components/ui/card";
import {
  Field,
  FieldError,
  FieldGroup,
  FieldLabel,
} from "@/components/ui/field";
import { Input } from "@/components/ui/input";
import { createAccount, signInUser } from "@/lib/actions/user.actions";
import OtpModal from "./OTPModal";

type FormType = "sign-in" | "sign-up";

const authFormSchema = (formType: FormType) => {
  return z.object({
    email: z.string().email("Please enter a valid email address."),

    fullName:
      formType === "sign-up"
        ? z
            .string()
            .min(2, "Full name must be at least 2 characters.")
            .max(50, "Full name must be at most 50 characters.")
        : z.string().optional(),
  });
};

const AuthForm = ({ type }: { type: FormType }) => {
  const [isLoading, setIsLoading] = useState(false);
  const [errorMessage, setErrorMessage] = useState("");
  const [accountId, setAccountId] = useState(null);

  const formSchema = authFormSchema(type);

  const form = useForm<z.infer<typeof formSchema>>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      fullName: "",
      email: "",
    },
  });

  const onSubmit = async (values: z.infer<typeof formSchema>) => {
    setIsLoading(true);
    setErrorMessage("");

    try {
      const user =
        type === "sign-up"
          ? await createAccount({
              fullname: values.fullName || "",
              email: values.email,
            })
          : await signInUser({ email: values.email });

      setAccountId(user.accountId);
    } catch (error) {
      console.error(error);
      setErrorMessage("There's an error. Please try again");
      toast.error("Failed to create account");
    } finally {
      setIsLoading(false);
    }
  };

  const onError = (errors: typeof form.formState.errors) => {
    console.log("❌ VALIDATION ERRORS:", errors);
  };

  return (
    <Card className="w-full sm:max-w-md">
      <CardContent>
        <form
          id="form-rhf-input"
          onSubmit={form.handleSubmit(onSubmit, onError)}
          className="auth-form"
        >
          <h1 className="form-title">
            {type === "sign-in" ? "Sign In" : "Sign Up"}
          </h1>

          {type === "sign-up" && (
            <FieldGroup>
              <Controller
                name="fullName"
                control={form.control}
                render={({ field, fieldState }) => (
                  <Field data-invalid={fieldState.invalid}>
                    <div className="shad-form-item">
                      <FieldLabel
                        className="shad-form-label"
                        htmlFor="form-rhf-input-fullName"
                      >
                        Full Name
                      </FieldLabel>

                      <Input
                        {...field}
                        id="form-rhf-input-fullName"
                        aria-invalid={fieldState.invalid}
                        placeholder="Enter your full name"
                        autoComplete="name"
                        className="shad-input"
                      />
                    </div>

                    {fieldState.invalid && (
                      <FieldError
                        className="shad-form-message"
                        errors={[fieldState.error]}
                      />
                    )}
                  </Field>
                )}
              />
            </FieldGroup>
          )}

          <FieldGroup>
            <Controller
              name="email"
              control={form.control}
              render={({ field, fieldState }) => (
                <Field data-invalid={fieldState.invalid}>
                  <div className="shad-form-item">
                    <FieldLabel
                      className="shad-form-label"
                      htmlFor="form-rhf-input-email"
                    >
                      Email
                    </FieldLabel>

                    <Input
                      {...field}
                      id="form-rhf-input-email"
                      type="email"
                      aria-invalid={fieldState.invalid}
                      placeholder="Enter your email"
                      autoComplete="email"
                      className="shad-input"
                    />
                  </div>

                  {fieldState.invalid && (
                    <FieldError
                      className="shad-form-message"
                      errors={[fieldState.error]}
                    />
                  )}
                </Field>
              )}
            />
          </FieldGroup>

          <Button
            type="submit"
            className="form-submit-button w-full text-white"
            disabled={isLoading}
          >
            {type === "sign-in" ? "Sign In" : "Sign Up"}

            {isLoading && (
              <Image
                src="/assets/icons/loader.svg"
                alt="loader"
                width={24}
                height={24}
                className="ml-2 animate-spin"
              />
            )}
          </Button>

          {errorMessage && <p className="error-message">*{errorMessage}</p>}

          <div className="body-2 flex justify-center">
            <p className="text-light-100">
              {type === "sign-in"
                ? "Don't have an account?"
                : "Already have an account?"}
            </p>

            <Link
              href={type === "sign-in" ? "/sign-up" : "/sign-in"}
              className="ml-1 font-medium text-brand"
            >
              {type === "sign-in" ? "Sign Up" : "Sign In"}
            </Link>
          </div>
        </form>

        {accountId && (
          <OtpModal email={form.getValues("email")} accountId={accountId} />
        )}
      </CardContent>
    </Card>
  );
};

export default AuthForm;
