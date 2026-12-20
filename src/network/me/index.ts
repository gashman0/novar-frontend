
import api from "../../api/axios";
import routes from "../routes";
import type{ 
  CreateInvestmentPayload, 
  SubmitWithdrawalPayload, 
  SubmitContactPayload,
  UpdateProfilePayload,
  UpdateProfileResponse,
  UpdateEmailPayload,
  UpdateEmailResponse,
  RequestEmailVerificationResponse,
  VerifyEmailPayload,
  VerifyEmailResponse,
  ChangePasswordPayload,
  ChangePasswordResponse,
} from "./types";

export const me = async () => {
  const response = await api.get(routes.dashboard.me);
  return response.data.user;
};

export const dashboard = async () => {
  const response = await api.get(routes.dashboard.dashboard);
  return response.data;
};

export const wallet = async () => {
  const response = await api.get(routes.dashboard.wallet);
  return response.data;
};

export const investmentPlans = async () => {
  const response = await api.get(routes.dashboard.investmenstPlans);
  return response.data;
};

export const userInvestments = async () => {
  const response = await api.get(routes.dashboard.userInvestments);
  return response.data;
};

export const userInvestmentDetails = async (
  investmentId: string
) => {
  const response = await api.get(
    routes.dashboard.userInvestmentDetails(investmentId)
  );

  return response.data;
};

export const userInvestmentROIHistory = async (
  investmentId: string,
  page = 1,
  limit = 10
) => {
  const response = await api.get(
    routes.dashboard.userInvestmentROIHistory(investmentId),
    {
      params: { page, limit },
    }
  );

  return response.data;
};

export const userTransactions = async () => {
  const response = await api.get(routes.dashboard.userTransactions);
  return response.data;
};

export const depositWallets = async () => {
  const response = await api.get(routes.dashboard.depositWallets);
  return response.data;
};

// Submit deposit confirmation
export const submitDeposit = async (payload: import("./types").SubmitDepositPayload) => {
  const formData = new FormData();

  formData.append("asset", payload.asset);
  formData.append("network", payload.network);
  formData.append("amount", String(payload.amount));
  formData.append("txHash", payload.txHash);
  formData.append("screenshot", payload.screenshot);

  const response = await api.post(
    routes.dashboard.submitDeposit,
    formData
  );

  return response.data;
};

// Create investmen
export const createInvestment = async (
  payload: CreateInvestmentPayload
) => {
  const response = await api.post(
    routes.dashboard.createInvestment,
    payload
  );

  return response.data;
};

export const referralDashboard = async (page = 1, limit = 10) => {
  const response = await api.get(routes.dashboard.referrals, {
    params: { page, limit },
  });

  return response.data;
};

export const submitWithdrawal = async (
  payload: SubmitWithdrawalPayload
) => {
  const response = await api.post(
    routes.dashboard.withdrawals,
    payload
  );

  return response.data;
};

// Submit Contact Us message
export const submitContactMessage = async (
  payload: SubmitContactPayload
) => {
  const response = await api.post(
    routes.auth.contact,
    payload
  );

  return response.data;
};

// Update personal information
export const updateProfile = async (
  payload: UpdateProfilePayload
): Promise<UpdateProfileResponse> => {
  const response = await api.patch(
    routes.dashboard.updateProfile,
    payload
  );

  return response.data;
};

// Change email address
export const updateEmail = async (
  payload: UpdateEmailPayload
): Promise<UpdateEmailResponse> => {
  const response = await api.patch(
    routes.dashboard.updateEmail,
    payload
  );

  return response.data;
};

// Request email verification OTP
export const requestEmailVerification =
  async (): Promise<RequestEmailVerificationResponse> => {
    const response = await api.post(
      routes.dashboard.requestEmailVerification
    );

    return response.data;
  };

// Verify email address
export const verifyEmail = async (
  payload: VerifyEmailPayload
): Promise<VerifyEmailResponse> => {
  const response = await api.post(
    routes.dashboard.verifyEmail,
    payload
  );

  return response.data;
};

// Change account password
export const changePassword = async (
  payload: ChangePasswordPayload
): Promise<ChangePasswordResponse> => {
  const response = await api.patch(
    routes.dashboard.changePassword,
    payload
  );

  return response.data;
};