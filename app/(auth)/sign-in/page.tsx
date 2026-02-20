"use client";
import FooterLink from "@/components/form/FooterLink";
import InputField from "@/components/form/InputField";
import { Button } from "@/components/ui/button";
import { useForm } from "react-hook-form";

function SignUp() {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<SignUpFormData>({
    defaultValues: {
      email: "",
      password: "",
    },
    mode: "onBlur",
  });

  function onSubmit() {
    console.log("Here");
  }

  return (
    <>
      <div className="p-5">
        <h1 className="form-title">Welcome Back</h1>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <InputField
            name="email"
            label="Email"
            placeholder="contact@jsmastery.com"
            register={register}
            error={errors.email}
            validation={{
              required: "Email name is required",
              pattern: /^\w+@\w+\.\w+$/,
              message: "Email address is required",
            }}
          />

          <InputField
            name="password"
            label="Password"
            placeholder="Enter a strong password"
            type="password"
            register={register}
            error={errors.password}
            validation={{ required: "Password is required", minLength: 8 }}
          />

          <Button
            type="submit"
            className="w-full yellow-btn mt-5"
            disabled={isSubmitting}
          >
            {isSubmitting ? "Signing in" : "Sign In"}
          </Button>

          <FooterLink
            text="Don't have an account?  "
            linkText="Sign up"
            href="/sign-up"
          />
        </form>
      </div>
    </>
  );
}

export default SignUp;
