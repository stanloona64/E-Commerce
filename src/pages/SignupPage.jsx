import { useEffect, useState } from "react";
import { AlertCircle, LoaderCircle } from "lucide-react";
import { useForm } from "react-hook-form";
import { useDispatch, useSelector } from "react-redux";
import { Link, useHistory } from "react-router-dom";
import { toast } from "react-toastify";
import { api } from "../services/api.js";
import { fetchRolesIfNeeded } from "../store/thunks.js";

const PASSWORD_RULES = {
  minLength: 8,
  lower: /[a-z]/,
  upper: /[A-Z]/,
  number: /\d/,
  special: /[^A-Za-z0-9\s]/,
};

function isValidTurkishPhone(value) {
  const phone = value.replace(/[\s()-]/g, "");
  return /^(?:(?:\+90|0090)|0)?[2-5]\d{9}$/.test(phone);
}

function isValidTurkishIban(value) {
  const iban = value.replace(/\s/g, "").toUpperCase();
  if (!/^TR\d{24}$/.test(iban)) return false;

  const rearranged = `${iban.slice(4)}${iban.slice(0, 4)}`;
  const digits = [...rearranged]
    .map((character) =>
      character >= "A" && character <= "Z"
        ? String(character.charCodeAt(0) - 55)
        : character,
    )
    .join("");

  let remainder = 0;
  for (const digit of digits) {
    remainder = (remainder * 10 + Number(digit)) % 97;
  }
  return remainder === 1;
}

function getErrorMessage(error) {
  const data = error.response?.data;
  if (typeof data === "string") return data;
  if (typeof data?.message === "string") return data.message;
  if (typeof data?.error === "string") return data.error;
  if (data?.errors) return Object.values(data.errors).flat().join(" ");
  return "Kayıt sırasında bir hata oluştu. Lütfen bilgilerinizi kontrol edip tekrar deneyin.";
}

function FieldError({ children }) {
  if (!children) return null;
  return <span className="text-sm font-medium text-rose-600">{children}</span>;
}

export function SignupPage() {
  const history = useHistory();
  const dispatch = useDispatch();
  const roles = useSelector((state) => state.client.roles);
  const [rolesLoading, setRolesLoading] = useState(true);
  const [rolesError, setRolesError] = useState("");
  const [rolesRetry, setRolesRetry] = useState(0);
  const [submitError, setSubmitError] = useState("");
  const {
    register,
    handleSubmit,
    watch,
    getValues,
    setValue,
    formState: { errors, isSubmitting },
  } = useForm({ defaultValues: { role_id: "" } });
  const selectedRoleId = watch("role_id");
  const selectedRole = roles.find(
    (role) => String(role.id) === String(selectedRoleId),
  );
  const isStore = selectedRole?.code?.toLowerCase() === "store";

  useEffect(() => {
    let active = true;
    setRolesLoading(true);

    dispatch(fetchRolesIfNeeded())
      .then((data) => {
        if (!active) return;
        const customerRole = data.find(
          (role) =>
            role.code?.toLowerCase() === "customer" ||
            role.name?.toLowerCase() === "customer" ||
            role.name?.toLocaleLowerCase("tr") === "müşteri",
        );
        if (customerRole) {
          setValue("role_id", String(customerRole.id), { shouldValidate: true });
        }
        setRolesError("");
      })
      .catch((error) => {
        if (active) {
          setRolesError(
            error.response
              ? getErrorMessage(error)
              : error.message || "Roller yüklenemedi. Lütfen tekrar deneyin.",
          );
        }
      })
      .finally(() => {
        if (active) setRolesLoading(false);
      });

    return () => {
      active = false;
    };
  }, [dispatch, rolesRetry, setValue]);

  async function onSubmit(values) {
    setSubmitError("");
    const role = roles.find((item) => String(item.id) === String(values.role_id));
    if (!role) {
      setSubmitError("Lütfen geçerli bir kullanıcı rolü seçin.");
      return;
    }

    const payload = {
      name: values.name.trim(),
      email: values.email.trim(),
      password: values.password,
      role_id: Number(values.role_id),
    };

    if (role.code?.toLowerCase() === "store") {
      payload.store = {
        name: values.store_name.trim(),
        phone: values.phone.trim(),
        tax_no: values.tax_no.trim(),
        bank_account: values.bank_account.replace(/\s/g, "").toUpperCase(),
      };
    }

    try {
      await api.post("/signup", payload);
      toast.success("Registration successful.");
      history.goBack();
    } catch (error) {
      const message = getErrorMessage(error);
      setSubmitError(message);
      toast.error(message);
    }
  }

  const inputClassName =
    "h-12 w-full rounded-md border border-slate-200 bg-white px-4 text-slate-800 outline-none transition placeholder:text-slate-400 focus:border-sky-400";

  return (
    <main className="flex w-full flex-1 flex-col">
      <section className="flex w-full bg-slate-50">
        <div className="mx-auto flex w-full max-w-[1200px] flex-col gap-5 px-5 py-8 sm:flex-row sm:items-center sm:justify-between sm:px-8 sm:py-10 lg:px-10">
          <h1 className="text-2xl font-bold text-slate-800">Create account</h1>
          <nav aria-label="Breadcrumb" className="flex items-center gap-3 text-sm font-bold">
            <Link className="text-slate-800 hover:text-sky-500" to="/">
              Home
            </Link>
            <span aria-hidden="true" className="text-slate-300">/</span>
            <span aria-current="page" className="text-slate-400">Sign Up</span>
          </nav>
        </div>
      </section>

      <section className="flex w-full flex-1">
        <div className="mx-auto flex w-full max-w-2xl flex-col px-5 py-10 sm:px-8 sm:py-14">
          <form
            className="flex flex-col gap-6 rounded-xl border border-slate-100 bg-white p-5 shadow-sm sm:p-8"
            noValidate
            onSubmit={handleSubmit(onSubmit)}
          >
            <div className="flex flex-col gap-2">
              <h2 className="text-2xl font-bold text-slate-800">Join Bandage</h2>
              <p className="text-sm leading-6 text-slate-500">
                Create an account to get started. All fields are required.
              </p>
            </div>

            {submitError && (
              <div
                className="flex items-start gap-3 rounded-md border border-rose-200 bg-rose-50 p-4 text-sm text-rose-700"
                role="alert"
              >
                <AlertCircle aria-hidden="true" className="mt-0.5 shrink-0" size={18} />
                <p>{submitError}</p>
              </div>
            )}

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Name
              <input
                autoComplete="name"
                className={inputClassName}
                placeholder="Your full name"
                {...register("name", {
                  required: "Name is required.",
                  validate: (value) =>
                    value.trim().length >= 3 || "Name must be at least 3 characters.",
                })}
              />
              <FieldError>{errors.name?.message}</FieldError>
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Email
              <input
                autoComplete="email"
                className={inputClassName}
                placeholder="you@example.com"
                type="email"
                {...register("email", {
                  required: "Email is required.",
                  validate: (value) =>
                    /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(value.trim()) ||
                    "Enter a valid email address.",
                })}
              />
              <FieldError>{errors.email?.message}</FieldError>
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Password
              <input
                autoComplete="new-password"
                className={inputClassName}
                type="password"
                {...register("password", {
                  required: "Password is required.",
                  validate: (value) =>
                    (value.length >= PASSWORD_RULES.minLength &&
                      PASSWORD_RULES.lower.test(value) &&
                      PASSWORD_RULES.upper.test(value) &&
                      PASSWORD_RULES.number.test(value) &&
                      PASSWORD_RULES.special.test(value)) ||
                    "Use at least 8 characters with uppercase, lowercase, a number, and a special character.",
                })}
              />
              <FieldError>{errors.password?.message}</FieldError>
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Confirm password
              <input
                autoComplete="new-password"
                className={inputClassName}
                type="password"
                {...register("confirmPassword", {
                  required: "Please confirm your password.",
                  validate: (value) =>
                    value === getValues("password") || "Passwords do not match.",
                })}
              />
              <FieldError>{errors.confirmPassword?.message}</FieldError>
            </label>

            <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
              Role
              <select
                className={inputClassName}
                disabled={rolesLoading || Boolean(rolesError)}
                {...register("role_id", { required: "Please select a role." })}
              >
                <option value="">
                  {rolesLoading ? "Loading roles..." : "Select a role"}
                </option>
                {roles.map((role) => (
                  <option key={role.id} value={role.id}>
                    {role.name}
                  </option>
                ))}
              </select>
              <FieldError>{errors.role_id?.message}</FieldError>
            </label>

            {rolesError && (
              <div
                className="flex flex-col gap-3 rounded-md border border-amber-200 bg-amber-50 p-4 text-sm text-amber-800"
                role="alert"
              >
                <p>{rolesError}</p>
                <button
                  className="w-fit font-bold underline"
                  onClick={() => setRolesRetry((retry) => retry + 1)}
                  type="button"
                >
                  Retry loading roles
                </button>
              </div>
            )}

            {isStore && (
              <div className="flex flex-col gap-5 border-t border-slate-100 pt-6">
                <h3 className="text-lg font-bold text-slate-800">Store details</h3>
                <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                  Store name
                  <input
                    className={inputClassName}
                    {...register("store_name", {
                      required: "Store name is required.",
                      validate: (value) =>
                        value.trim().length >= 3 ||
                        "Store name must be at least 3 characters.",
                    })}
                  />
                  <FieldError>{errors.store_name?.message}</FieldError>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                  Store phone (Türkiye)
                  <input
                    autoComplete="tel"
                    className={inputClassName}
                    placeholder="+90 5XX XXX XX XX"
                    type="tel"
                    {...register("phone", {
                      required: "Store phone is required.",
                      validate: (value) =>
                        isValidTurkishPhone(value) ||
                        "Enter a valid Türkiye phone number.",
                    })}
                  />
                  <FieldError>{errors.phone?.message}</FieldError>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                  Tax ID
                  <input
                    className={inputClassName}
                    placeholder="T1234V123456"
                    {...register("tax_no", {
                      required: "Tax ID is required.",
                      pattern: {
                        value: /^T\d{4}V\d{6}$/,
                        message: "Tax ID must match TXXXXVXXXXXX.",
                      },
                    })}
                  />
                  <FieldError>{errors.tax_no?.message}</FieldError>
                </label>
                <label className="flex flex-col gap-2 text-sm font-semibold text-slate-700">
                  Bank account (Turkish IBAN)
                  <input
                    autoComplete="off"
                    className={inputClassName}
                    placeholder="TR00 0000 0000 0000 0000 0000 00"
                    {...register("bank_account", {
                      required: "Bank account is required.",
                      validate: (value) =>
                        isValidTurkishIban(value) ||
                        "Enter a valid Turkish IBAN.",
                    })}
                  />
                  <FieldError>{errors.bank_account?.message}</FieldError>
                </label>
              </div>
            )}

            <button
              className="flex min-h-12 w-full items-center justify-center gap-2 rounded-md bg-sky-500 px-6 text-sm font-bold text-white transition hover:bg-sky-400 disabled:cursor-not-allowed disabled:opacity-60"
              disabled={isSubmitting || rolesLoading || Boolean(rolesError)}
              type="submit"
            >
              {isSubmitting && (
                <LoaderCircle aria-hidden="true" className="animate-spin" size={18} />
              )}
              {isSubmitting ? "Creating account..." : "Create account"}
            </button>
          </form>
        </div>
      </section>
    </main>
  );
}
