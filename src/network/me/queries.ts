
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import { AxiosError } from "axios";
import {
  me,
  dashboard,
  wallet,
  investmentPlans,
  userInvestments,
  userInvestmentDetails,
  userInvestmentROIHistory,
  userTransactions,
  depositWallets,
  submitDeposit,
  createInvestment,
  referralDashboard,
  submitWithdrawal,
  submitContactMessage,
  updateProfile,
  updateEmail,
  requestEmailVerification,
  verifyEmail,
  changePassword,
} from ".";

import queryKeys from "../query-keys";

import type {
  MeResponse,
  DashboardSummaryResponse,
  GetWalletResponse,
  GetInvestmentPlansResponse,
  GetUserInvestmentsResponse,
  GetUserInvestmentDetailsResponse,
  GetUserInvestmentROIHistoryResponse,
  GetUserTransactionsResponse,
  GetDepositWalletsResponse,
  SubmitDepositPayload,
  SubmitDepositResponse,
  CreateInvestmentPayload,
  CreateInvestmentResponse, 
  ReferralDashboardResponse,
  SubmitWithdrawalPayload,
  SubmitWithdrawalResponse,
  SubmitContactPayload,
  SubmitContactResponse,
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

export const useMe = () => {
  return useQuery<MeResponse>({
    queryKey: [queryKeys.users.getMe],
    queryFn: me,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useDashboard = () => {
  return useQuery<DashboardSummaryResponse>({
    queryKey: [queryKeys.users.getDashboard],
    queryFn: dashboard,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};


export const useWallet = () => {
  return useQuery<GetWalletResponse>({
    queryKey: [queryKeys.users.getWallet],
    queryFn: wallet,
    retry: false,
    staleTime: 0,
    refetchInterval: 5 * 60 * 1000,
    refetchIntervalInBackground: false,
    refetchOnWindowFocus: true,
  });
};


export const useGetInvestmentPlans = () => {
  return useQuery<GetInvestmentPlansResponse>({
    queryKey: [queryKeys.users.getInvestmentPlans],
    queryFn: investmentPlans,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestments = () => {
  return useQuery<GetUserInvestmentsResponse>({
    queryKey: [queryKeys.users.getUserInvestments],
    queryFn: userInvestments,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestmentDetails = (
  investmentId: string
) => {
  return useQuery<GetUserInvestmentDetailsResponse>({
    queryKey: [
      queryKeys.users.getUserInvestmentDetails(investmentId),
    ],
    queryFn: () => userInvestmentDetails(investmentId),
    enabled: Boolean(investmentId),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserInvestmentROIHistory = (
  investmentId: string,
  page = 1,
  limit = 10
) => {
  return useQuery<GetUserInvestmentROIHistoryResponse>({
    queryKey: queryKeys.users.getUserInvestmentROIHistory(
      investmentId,
      page,
      limit
    ),
    queryFn: () =>
      userInvestmentROIHistory(investmentId, page, limit),
    enabled: Boolean(investmentId),
    retry: false,
    staleTime: 1000 * 60,
    refetchOnWindowFocus: false,
  });
};

export const useGetUserTransactions = () => {
  return useQuery<GetUserTransactionsResponse>({
    queryKey: [queryKeys.users.getUserTransactions],
    queryFn: userTransactions,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useDepositWallets = () => {
  return useQuery<GetDepositWalletsResponse>({
    queryKey: [queryKeys.users.getDepositWallets],
    queryFn: depositWallets,
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

// Submit deposit confirmation

export const useSubmitDeposit = () => {
  const queryClient = useQueryClient();

  return useMutation<SubmitDepositResponse, Error, SubmitDepositPayload>({
    mutationFn: submitDeposit,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });
    },
  });
};

// Create investment
export const useCreateInvestment = () => {
  const queryClient = useQueryClient();

  return useMutation<
    CreateInvestmentResponse,
    Error,
    CreateInvestmentPayload
  >({
    mutationFn: createInvestment,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserInvestments],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getDashboard],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });
    },
  });
};

export const useReferralDashboard = (
  page = 1,
  limit = 10
) => {
  return useQuery<ReferralDashboardResponse>({
    queryKey: [
      queryKeys.users.getReferralDashboard,
      page,
      limit,
    ],
    queryFn: () => referralDashboard(page, limit),
    retry: false,
    staleTime: 1000 * 60 * 5,
    refetchOnWindowFocus: false,
  });
};

export const useSubmitWithdrawal = () => {
  const queryClient = useQueryClient();

  return useMutation<
    SubmitWithdrawalResponse,
    Error,
    SubmitWithdrawalPayload
  >({
    mutationFn: submitWithdrawal,

    onSuccess: () => {
      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getWallet],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getDashboard],
      });

      queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getUserTransactions],
      });
    },
  });
};

export const useSubmitContactMessage = () => {
  return useMutation<
    SubmitContactResponse,
    Error,
    SubmitContactPayload
  >({
    mutationFn: submitContactMessage,
  });
};

// Update profile information
export const useUpdateProfile = () => {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateProfileResponse,
    AxiosError<{ message: string }>,
    UpdateProfilePayload
  >({
    mutationFn: updateProfile,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getMe],
      });
    },
  });
};

// Update email address
export const useUpdateEmail = () => {
  const queryClient = useQueryClient();

  return useMutation<
    UpdateEmailResponse,
    AxiosError<{ message: string }>,
    UpdateEmailPayload
  >({
    mutationFn: updateEmail,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getMe],
      });
    },
  });
};

// Request email verification
export const useRequestEmailVerification = () => {
  return useMutation<
    RequestEmailVerificationResponse,
    AxiosError<{ message: string }>,
    void
  >({
    mutationFn: requestEmailVerification,
  });
};

// Verify email address
export const useVerifyEmail = () => {
  const queryClient = useQueryClient();

  return useMutation<
    VerifyEmailResponse,
    AxiosError<{ message: string }>,
    VerifyEmailPayload
  >({
    mutationFn: verifyEmail,

    onSuccess: async () => {
      await queryClient.invalidateQueries({
        queryKey: [queryKeys.users.getMe],
      });
    },
  });
};

// Change password
export const useChangePassword = () => {
  return useMutation<
    ChangePasswordResponse,
    AxiosError<{ message: string }>,
    ChangePasswordPayload
  >({
    mutationFn: changePassword,
  });
};