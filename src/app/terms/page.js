import LegalPage from "@/components/layout/LegalPage";

export const metadata = { title: "Terms of Service - NobleVest" };

export default function Page() {
  return (
    <LegalPage
      title="Terms of Service"
      sections={[
        ["1. Acceptance of terms", "By creating an account or using NobleVest you agree to these Terms of Service. If you do not agree, please do not use the platform."],
        ["2. Eligibility", "You must be at least 18 years old and legally able to enter into binding agreements in your jurisdiction. You are responsible for complying with local laws."],
        ["3. Account responsibilities", "You are responsible for keeping your credentials secure and for all activity on your account. Provide accurate information and keep it up to date."],
        ["4. Deposits and withdrawals", "Deposits and withdrawals are subject to review and approval. Processing times may vary with network conditions and verification requirements."],
        ["5. Investment plans", "Plan rates, durations and limits are shown before you invest. Returns are not guaranteed and may be affected by market conditions."],
        ["6. Prohibited activity", "You may not use the platform for fraud, money laundering, multiple-account abuse or any unlawful purpose. We may suspend accounts that violate these terms."],
        ["7. Limitation of liability", "To the maximum extent permitted by law, NobleVest is not liable for indirect losses arising from use of the platform or from market volatility."],
        ["8. Changes", "We may update these terms from time to time. Continued use of the platform after changes means you accept the updated terms."],
      ]}
    />
  );
}
