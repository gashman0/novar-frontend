const routes = {
    auth: {
        signup: '/signup',
        login: '/login',
        logout: '/logout',
        forgotPassword: '/forgot-password',
        resetPassword: (token: string) => `/reset-password/${encodeURIComponent(token)}`,
        contact: '/contact',
    },

    dashboard: {
        me: '/me',
        dashboard: '/dashboard',
        wallet: '/wallet',
        investmenstPlans: '/investment-plans',
        userInvestments: '/investments',
        userInvestmentDetails: (investmentId: string) => `/investments/${encodeURIComponent(investmentId)}`,
        userInvestmentROIHistory: (investmentId: string) =>`/investments/${encodeURIComponent(investmentId)}/roi-history`,

        userTransactions: '/transactions',

        depositWallets: '/deposit-wallets',
        submitDeposit: '/deposit/confirm',

        createInvestment: '/investments/create',
        referrals: '/referrals',
        withdrawals: '/withdrawals',

        updateProfile: "/profile",
        updateEmail: "/profile/email",
        changePassword: "/profile/change-password",

        requestEmailVerification: "/profile/email/request-verification",
        verifyEmail: "/profile/email/verify", 
    }
}

export default routes;