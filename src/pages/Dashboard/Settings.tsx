
import { useEffect, useState } from "react";
import {
  UserRound,
  Mail,
  Phone,
  CalendarDays,
  ShieldCheck,
  LockKeyhole,
  KeyRound,
  CheckCircle2,
  AlertCircle,
  Loader2,
  RefreshCw,
  Save,
  Eye,
  EyeOff,
  Clock,
  ShieldAlert,
} from "lucide-react";

import {
  useMe,
  useUpdateProfile,
  useUpdateEmail,
  useRequestEmailVerification,
  useVerifyEmail,
  useChangePassword,
} from "../../network/me/queries";

import type {
  UpdateProfilePayload,
  UpdateEmailPayload,
  VerifyEmailPayload,
  ChangePasswordPayload,
} from "../../network/me/types";

type Feedback = {
  type: "success" | "error";
  message: string;
};

const getErrorMessage = (
  error: unknown,
  fallback: string
): string => {
  const axiosError = error as {
    response?: {
      data?: {
        message?: string;
      };
    };
  };

  return axiosError?.response?.data?.message || fallback;
};

const formatDate = (date?: string) => {
  if (!date) return "Not available";

  return new Date(date).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
  });
};

const FieldLabel = ({ children }: { children: React.ReactNode }) => (
  <label className="mb-2 block text-sm font-medium text-white/70">
    {children}
  </label>
);

const InputField = ({
  label,
  icon: Icon,
  value,
  onChange,
  type = "text",
  placeholder,
  disabled = false,
  max,
}: {
  label: string;
  icon: React.ElementType;
  value: string;
  onChange?: (value: string) => void;
  type?: string;
  placeholder?: string;
  disabled?: boolean;
  max?: string;
}) => (
  <div>
    <FieldLabel>{label}</FieldLabel>

    <div className="relative">
      <Icon
        size={17}
        className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
      />

      <input
        type={type}
        value={value}
        onChange={(e) => onChange?.(e.target.value)}
        placeholder={placeholder}
        disabled={disabled}
        max={max}
        className="w-full rounded-xl border border-white/10 bg-[#211014] py-3.5 pl-11 pr-4 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9B0F06] disabled:cursor-not-allowed disabled:opacity-60"
      />
    </div>
  </div>
);

const FeedbackMessage = ({ feedback }: { feedback: Feedback | null }) => {
  if (!feedback) return null;

  const success = feedback.type === "success";

  return (
    <div
      role="status"
      className={`flex items-start gap-2 rounded-xl border p-3 text-sm ${
        success
          ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
          : "border-red-500/20 bg-red-500/10 text-red-400"
      }`}
    >
      {success ? (
        <CheckCircle2 size={17} className="mt-0.5 shrink-0" />
      ) : (
        <AlertCircle size={17} className="mt-0.5 shrink-0" />
      )}

      <span>{feedback.message}</span>
    </div>
  );
};

const SectionCard = ({
  icon: Icon,
  title,
  description,
  children,
}: {
  icon: React.ElementType;
  title: string;
  description: string;
  children: React.ReactNode;
}) => (
  <section className="overflow-hidden rounded-2xl border border-white/10 bg-[#1B0D11]">
    <div className="flex items-start gap-4 border-b border-white/10 p-5 sm:p-6">
      <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#9B0F06]/15 text-[#D53E0F]">
        <Icon size={21} />
      </div>

      <div>
        <h2 className="font-semibold text-white">{title}</h2>
        <p className="mt-1 text-sm leading-6 text-white/45">
          {description}
        </p>
      </div>
    </div>

    <div className="space-y-5 p-5 sm:p-6">{children}</div>
  </section>
);

const Settings = () => {
  const { data: user, isLoading, isError, refetch } = useMe();

  const updateProfileMutation = useUpdateProfile();
  const updateEmailMutation = useUpdateEmail();
  const requestVerificationMutation = useRequestEmailVerification();
  const verifyEmailMutation = useVerifyEmail();
  const changePasswordMutation = useChangePassword();

  // Personal information
  const [name, setName] = useState("");
  const [phone, setPhone] = useState("");
  const [dateOfBirth, setDateOfBirth] = useState("");

  const [profileFeedback, setProfileFeedback] =
    useState<Feedback | null>(null);

  // Email address
  const [email, setEmail] = useState("");
  const [emailPassword, setEmailPassword] = useState("");
  const [emailFeedback, setEmailFeedback] =
    useState<Feedback | null>(null);

  // Email verification
  const [otp, setOtp] = useState("");
  const [otpFeedback, setOtpFeedback] =
    useState<Feedback | null>(null);
  const [resendSeconds, setResendSeconds] = useState(0);
  const [otpRequested, setOtpRequested] = useState(false);

  // Password
  const [currentPassword, setCurrentPassword] = useState("");
  const [newPassword, setNewPassword] = useState("");
  const [confirmPassword, setConfirmPassword] = useState("");
  const [showCurrentPassword, setShowCurrentPassword] = useState(false);
    const [showNewPassword, setShowNewPassword] = useState(false);
    const [showConfirmPassword, setShowConfirmPassword] = useState(false);

  const [passwordFeedback, setPasswordFeedback] =
    useState<Feedback | null>(null);

  // Populate form when account data loads or refreshes
  useEffect(() => {
    if (!user) return;

    setName(user.name || "");
    setPhone(user.phone || "");
    setEmail(user.email || "");

    setDateOfBirth(
      user.dateOfBirth
        ? new Date(user.dateOfBirth).toISOString().split("T")[0]
        : ""
    );
  }, [user]);

  // Email verification resend countdown
  useEffect(() => {
    if (resendSeconds <= 0) return;

    const timer = window.setTimeout(() => {
      setResendSeconds((previous) => previous - 1);
    }, 1000);

    return () => window.clearTimeout(timer);
  }, [resendSeconds]);

  const handleProfileUpdate = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setProfileFeedback(null);

    if (!name.trim() || !phone.trim()) {
      setProfileFeedback({
        type: "error",
        message: "Name and phone number are required.",
      });
      return;
    }

    const payload: UpdateProfilePayload = {
      name: name.trim(),
      phone: phone.trim(),
      dateOfBirth: dateOfBirth || null,
    };

    updateProfileMutation.mutate(payload, {
      onSuccess: async (response) => {
        setProfileFeedback({
          type: "success",
          message: response.message || "Profile updated successfully.",
        });

        await refetch();
      },
      onError: (error) => {
        setProfileFeedback({
          type: "error",
          message: getErrorMessage(
            error,
            "Unable to update your profile."
          ),
        });
      },
    });
  };

  const handleEmailUpdate = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setEmailFeedback(null);

    if (!email.trim() || !emailPassword) {
      setEmailFeedback({
        type: "error",
        message: "Please provide your new email and current password.",
      });
      return;
    }

    const payload: UpdateEmailPayload = {
      email: email.trim(),
      currentPassword: emailPassword,
    };

    updateEmailMutation.mutate(payload, {
      onSuccess: async (response) => {
        setEmailPassword("");
        setOtp("");
        setOtpRequested(false);
        setResendSeconds(0);
        setOtpFeedback(null);

        setEmailFeedback({
          type: "success",
          message: response.message,
        });

        await refetch();
      },
      onError: (error) => {
        setEmailFeedback({
          type: "error",
          message: getErrorMessage(
            error,
            "Unable to update your email address."
          ),
        });
      },
    });
  };

  const handleRequestVerification = () => {
    setOtpFeedback(null);

    requestVerificationMutation.mutate(undefined, {
      onSuccess: (response) => {
        setOtpRequested(true);
        setResendSeconds(response.resendAfter || 60);

        setOtpFeedback({
          type: "success",
          message: response.message || "Verification code sent successfully.",
        });
      },
      onError: (error) => {
        setOtpFeedback({
          type: "error",
          message: getErrorMessage(
            error,
            "Unable to send verification code."
          ),
        });
      },
    });
  };

  const handleVerifyEmail = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setOtpFeedback(null);

    if (!/^\d{6}$/.test(otp)) {
      setOtpFeedback({
        type: "error",
        message: "Please enter a valid 6-digit verification code.",
      });
      return;
    }

    const payload: VerifyEmailPayload = { otp };

    verifyEmailMutation.mutate(payload, {
      onSuccess: async (response) => {
        setOtp("");
        setOtpRequested(false);
        setResendSeconds(0);

        setOtpFeedback({
          type: "success",
          message: response.message || "Your email has been verified.",
        });

        await refetch();
      },
      onError: (error) => {
        setOtpFeedback({
          type: "error",
          message: getErrorMessage(
            error,
            "Unable to verify your email address."
          ),
        });
      },
    });
  };

  const handlePasswordChange = (
    e: React.FormEvent<HTMLFormElement>
  ) => {
    e.preventDefault();
    setPasswordFeedback(null);

    if (
      !currentPassword ||
      !newPassword ||
      !confirmPassword
    ) {
      setPasswordFeedback({
        type: "error",
        message: "Please complete all password fields.",
      });
      return;
    }

    if (newPassword.length < 8) {
      setPasswordFeedback({
        type: "error",
        message: "Your new password must contain at least 8 characters.",
      });
      return;
    }

    if (newPassword !== confirmPassword) {
      setPasswordFeedback({
        type: "error",
        message: "Your new passwords do not match.",
      });
      return;
    }

    const payload: ChangePasswordPayload = {
      currentPassword,
      newPassword,
      confirmPassword,
    };

    changePasswordMutation.mutate(payload, {
      onSuccess: (response) => {
        setCurrentPassword("");
        setNewPassword("");
        setConfirmPassword("");

        setPasswordFeedback({
          type: "success",
          message: response.message || "Password changed successfully.",
        });
      },
      onError: (error) => {
        setPasswordFeedback({
          type: "error",
          message: getErrorMessage(
            error,
            "Unable to change your password."
          ),
        });
      },
    });
  };

  if (isLoading) {
    return (
      <div className="flex min-h-[60vh] items-center justify-center">
        <Loader2 className="animate-spin text-[#D53E0F]" size={32} />
      </div>
    );
  }

  if (isError || !user) {
    return (
      <div className="flex min-h-[50vh] flex-col items-center justify-center gap-4 text-center">
        <AlertCircle size={32} className="text-[#D53E0F]" />

        <h2 className="text-lg font-semibold text-white">
          Unable to load your account
        </h2>

        <p className="text-sm text-white/50">
          Please try again.
        </p>

        <button
          onClick={() => refetch()}
          className="rounded-lg bg-[#9B0F06] px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D53E0F]"
        >
          Try again
        </button>
      </div>
    );
  }

  return (
    <div className="mx-auto w-full max-w-5xl space-y-7 pb-12">
      {/* Page heading */}
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D53E0F]">
          Account Management
        </p>

        <h1 className="text-2xl font-bold text-white sm:text-3xl">
          Settings
        </h1>

        <p className="mt-2 text-sm leading-6 text-white/45">
          Manage your personal information, email address, and account security.
        </p>
      </div>

      {/* Account overview */}
      <div className="flex flex-col gap-4 rounded-2xl border border-[#9B0F06]/25 bg-gradient-to-br from-[#5E0006]/30 to-[#1B0D11] p-5 sm:flex-row sm:items-center sm:justify-between sm:p-6">
        <div className="flex items-center gap-4">
          <div className="flex h-14 w-14 items-center justify-center rounded-full bg-[#9B0F06] text-xl font-bold text-white">
            {user.name?.charAt(0)?.toUpperCase() || "U"}
          </div>

          <div>
            <h2 className="font-semibold text-white">
              {user.name}
            </h2>

            <p className="mt-1 text-sm text-white/50">
              {user.email}
            </p>

            <p className="mt-1 text-xs text-white/35">
              @{user.username}
            </p>
          </div>
        </div>

        <div>
          <span
            className={`inline-flex items-center gap-2 rounded-full border px-3 py-1.5 text-xs font-semibold ${
              user.status === "Active"
                ? "border-emerald-500/20 bg-emerald-500/10 text-emerald-400"
                : "border-amber-500/20 bg-amber-500/10 text-amber-400"
            }`}
          >
            <span className="h-1.5 w-1.5 rounded-full bg-current" />
            {user.status || "Unknown"}
          </span>
        </div>
      </div>

      {/* Personal Information */}
      <SectionCard
        icon={UserRound}
        title="Personal Information"
        description="Update your personal details and profile information."
      >
        <form onSubmit={handleProfileUpdate} className="space-y-5">
          <div className="grid gap-5 md:grid-cols-2">
            <InputField
              label="Full Name"
              icon={UserRound}
              value={name}
              onChange={setName}
              placeholder="Enter your full name"
            />

            <InputField
              label="Phone Number"
              icon={Phone}
              value={phone}
              onChange={setPhone}
              placeholder="Enter your phone number"
            />

            <InputField
              label="Date of Birth"
              icon={CalendarDays}
              type="date"
              value={dateOfBirth}
              onChange={setDateOfBirth}
              max={new Date().toISOString().split("T")[0]}
            />

            <InputField
              label="Username"
              icon={UserRound}
              value={user.username}
              disabled
            />
          </div>

          <FeedbackMessage feedback={profileFeedback} />

          <div className="flex justify-end">
            <button
              type="submit"
              disabled={updateProfileMutation.isPending}
              className="flex items-center justify-center gap-2 rounded-xl bg-[#9B0F06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-60"
            >
              {updateProfileMutation.isPending ? (
                <Loader2 size={17} className="animate-spin" />
              ) : (
                <Save size={17} />
              )}
              {updateProfileMutation.isPending
                ? "Saving..."
                : "Save Changes"}
            </button>
          </div>
        </form>
      </SectionCard>

      {/* Email Address */}
      <SectionCard
        icon={Mail}
        title="Email Address"
        description="Manage your account email and verify your address."
      >
        <div className="flex flex-col gap-3 rounded-xl border border-white/10 bg-[#211014] p-4 sm:flex-row sm:items-center sm:justify-between">
          <div className="flex min-w-0 items-center gap-3">
            <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-lg bg-white/5 text-white/50">
              <Mail size={18} />
            </div>

            <div className="min-w-0">
              <p className="break-all text-sm font-medium text-white">
                {user.email}
              </p>

              <p className="mt-1 text-xs text-white/40">
                Current account email
              </p>
            </div>
          </div>

          <span
            className={`flex w-fit shrink-0 items-center gap-1.5 rounded-full px-3 py-1.5 text-xs font-semibold ${
              user.emailVerified
                ? "bg-emerald-500/10 text-emerald-400"
                : "bg-amber-500/10 text-amber-400"
            }`}
          >
            {user.emailVerified ? (
              <CheckCircle2 size={14} />
            ) : (
              <AlertCircle size={14} />
            )}

            {user.emailVerified ? "Verified" : "Not verified"}
          </span>
        </div>

        {!user.emailVerified && (
          <div className="rounded-xl border border-amber-500/15 bg-amber-500/5 p-4">
            <div className="flex items-start gap-3">
              <ShieldAlert
                size={19}
                className="mt-0.5 shrink-0 text-amber-400"
              />

              <div className="flex-1">
                <p className="text-sm font-semibold text-white">
                  Your email is not verified
                </p>

                <p className="mt-1 text-sm leading-6 text-white/45">
                  Email verification is optional. You can continue using
                  InvestNovar, but verifying your email helps secure your account.
                </p>

                <button
                  type="button"
                  onClick={handleRequestVerification}
                  disabled={
                    requestVerificationMutation.isPending ||
                    resendSeconds > 0
                  }
                  className="mt-4 flex items-center gap-2 rounded-lg bg-[#9B0F06] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-50"
                >
                  {requestVerificationMutation.isPending ? (
                    <Loader2 size={16} className="animate-spin" />
                  ) : (
                    <Mail size={16} />
                  )}

                  {requestVerificationMutation.isPending
                    ? "Sending code..."
                    : resendSeconds > 0
                      ? `Resend in ${resendSeconds}s`
                      : otpRequested
                        ? "Resend verification code"
                        : "Verify Email"}
                </button>
              </div>
            </div>
          </div>
        )}

        <FeedbackMessage feedback={otpFeedback} />

        {otpRequested && !user.emailVerified && (
          <form
            onSubmit={handleVerifyEmail}
            className="space-y-4 rounded-xl border border-white/10 bg-[#211014] p-4"
          >
            <div>
              <h3 className="font-semibold text-white">
                Enter verification code
              </h3>

              <p className="mt-1 text-sm leading-6 text-white/45">
                Enter the 6-digit code sent to your email address.
                The code expires after 10 minutes.
              </p>
            </div>

            <div className="max-w-sm">
              <FieldLabel>Verification Code</FieldLabel>

              <input
                type="text"
                inputMode="numeric"
                autoComplete="one-time-code"
                maxLength={6}
                value={otp}
                onChange={(e) =>
                  setOtp(e.target.value.replace(/\D/g, "").slice(0, 6))
                }
                placeholder="000000"
                className="w-full rounded-xl border border-white/10 bg-[#160609] px-4 py-4 text-center text-xl font-bold tracking-[0.5em] text-white outline-none transition placeholder:text-white/20 focus:border-[#9B0F06]"
              />
            </div>

            <button
              type="submit"
              disabled={verifyEmailMutation.isPending || otp.length !== 6}
              className="flex items-center gap-2 rounded-xl bg-[#9B0F06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-50"
            >
              {verifyEmailMutation.isPending && (
                <Loader2 size={16} className="animate-spin" />
              )}

              {verifyEmailMutation.isPending
                ? "Verifying..."
                : "Verify Email Address"}
            </button>
          </form>
        )}

        <div className="border-t border-white/10 pt-5">
          <h3 className="mb-4 text-sm font-semibold text-white">
            Change Email Address
          </h3>

          <form onSubmit={handleEmailUpdate} className="space-y-4">
            <div className="grid gap-5 md:grid-cols-2">
              <InputField
                label="New Email Address"
                icon={Mail}
                type="email"
                value={email}
                onChange={setEmail}
                placeholder="Enter your new email"
              />

              <InputField
                label="Current Password"
                icon={LockKeyhole}
                type="password"
                value={emailPassword}
                onChange={setEmailPassword}
                placeholder="Confirm your current password"
              />
            </div>

            <p className="text-xs leading-5 text-white/40">
              Changing your email address will reset its verification
              status. You can request a new verification code afterward.
            </p>

            <FeedbackMessage feedback={emailFeedback} />

            <div className="flex justify-end">
              <button
                type="submit"
                disabled={updateEmailMutation.isPending}
                className="flex items-center gap-2 rounded-xl border border-[#9B0F06]/60 px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#9B0F06]/15 disabled:cursor-not-allowed disabled:opacity-50"
              >
                {updateEmailMutation.isPending ? (
                  <Loader2 size={16} className="animate-spin" />
                ) : (
                  <RefreshCw size={16} />
                )}

                {updateEmailMutation.isPending
                  ? "Updating..."
                  : "Update Email"}
              </button>
            </div>
          </form>
        </div>
      </SectionCard>


{/* Security */}
<SectionCard
  icon={ShieldCheck}
  title="Security"
  description="Keep your account secure by using a strong password."
>
  <form onSubmit={handlePasswordChange} className="space-y-5">
    <div className="space-y-5">
      {/* Current Password */}
      <div>
        <FieldLabel>Current Password</FieldLabel>

        <div className="relative">
          <LockKeyhole
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />

          <input
            type={showCurrentPassword ? "text" : "password"}
            value={currentPassword}
            onChange={(e) => setCurrentPassword(e.target.value)}
            placeholder="Enter current password"
            autoComplete="current-password"
            className="w-full rounded-xl border border-white/10 bg-[#211014] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9B0F06]"
          />

          <button
            type="button"
            onClick={() =>
              setShowCurrentPassword((previous) => !previous)
            }
            aria-label={
              showCurrentPassword ? "Hide current password" : "Show current password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-[#D53E0F]"
          >
            {showCurrentPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      {/* New Password */}
      <div>
        <FieldLabel>New Password</FieldLabel>

        <div className="relative">
          <KeyRound
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />

          <input
            type={showNewPassword ? "text" : "password"}
            value={newPassword}
            onChange={(e) => setNewPassword(e.target.value)}
            placeholder="Enter new password"
            autoComplete="new-password"
            className="w-full rounded-xl border border-white/10 bg-[#211014] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9B0F06]"
          />

          <button
            type="button"
            onClick={() =>
              setShowNewPassword((previous) => !previous)
            }
            aria-label={
              showNewPassword ? "Hide new password" : "Show new password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-[#D53E0F]"
          >
            {showNewPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>

      {/* Confirm New Password */}
      <div>
        <FieldLabel>Confirm New Password</FieldLabel>

        <div className="relative">
          <KeyRound
            size={17}
            className="absolute left-4 top-1/2 -translate-y-1/2 text-white/35"
          />

          <input
            type={showConfirmPassword ? "text" : "password"}
            value={confirmPassword}
            onChange={(e) => setConfirmPassword(e.target.value)}
            placeholder="Confirm new password"
            autoComplete="new-password"
            className="w-full rounded-xl border border-white/10 bg-[#211014] py-3.5 pl-11 pr-12 text-sm text-white outline-none transition placeholder:text-white/25 focus:border-[#9B0F06]"
          />

          <button
            type="button"
            onClick={() =>
              setShowConfirmPassword((previous) => !previous)
            }
            aria-label={
              showConfirmPassword
                ? "Hide confirmation password"
                : "Show confirmation password"
            }
            className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 transition hover:text-[#D53E0F]"
          >
            {showConfirmPassword ? (
              <EyeOff size={18} />
            ) : (
              <Eye size={18} />
            )}
          </button>
        </div>
      </div>
    </div>

    <p className="text-xs text-white/40">
      Your new password must contain at least 8 characters.
    </p>

    <FeedbackMessage feedback={passwordFeedback} />

    <div className="flex justify-end">
      <button
        type="submit"
        disabled={changePasswordMutation.isPending}
        className="flex items-center gap-2 rounded-xl bg-[#9B0F06] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#D53E0F] disabled:cursor-not-allowed disabled:opacity-50"
      >
        {changePasswordMutation.isPending ? (
          <Loader2 size={17} className="animate-spin" />
        ) : (
          <ShieldCheck size={17} />
        )}

        {changePasswordMutation.isPending
          ? "Updating..."
          : "Change Password"}
      </button>
    </div>
  </form>
</SectionCard>


      {/* Account Information */}
      <SectionCard
        icon={ShieldCheck}
        title="Account Information"
        description="An overview of your InvestNovar account."
      >
        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#211014] p-4">
            <div className="flex items-center gap-2 text-white/40">
              <ShieldCheck size={17} />
              <span className="text-xs font-medium">
                Account Status
              </span>
            </div>

            <p className="mt-3 text-lg font-semibold text-white">
              {user.status || "Unknown"}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#211014] p-4">
            <div className="flex items-center gap-2 text-white/40">
              <CalendarDays size={17} />
              <span className="text-xs font-medium">
                Registration Date
              </span>
            </div>

            <p className="mt-3 text-lg font-semibold text-white">
              {formatDate(user.createdAt)}
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#211014] p-4 sm:col-span-2">
            <div className="flex items-center gap-2 text-white/40">
              <Clock size={17} />
              <span className="text-xs font-medium">
                Account Username
              </span>
            </div>

            <p className="mt-3 text-sm font-semibold text-white">
              @{user.username}
            </p>
          </div>
        </div>
      </SectionCard>
    </div>
  );
};

export default Settings;
