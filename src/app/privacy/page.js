import LegalPage from "@/components/layout/LegalPage";

export const metadata = { title: "Privacy Policy - NobleVest" };

export default function Page() {
  return (
    <LegalPage
      title="Privacy Policy"
      sections={[
        ["1. Information we collect", "We collect the details you provide when you register (name, email), identity documents submitted for KYC, transaction records, and technical data such as device and browser information."],
        ["2. How we use your information", "We use your information to operate your account, process deposits and withdrawals, verify your identity, prevent fraud, send service notifications and improve the platform."],
        ["3. Data security", "We use encrypted connections, hashed passwords and restricted administrative access. No method of transmission is perfectly secure, but we work continuously to protect your data."],
        ["4. Sharing of information", "We do not sell your personal data. We may share information with service providers who help us operate the platform, or where required by law or to prevent fraud."],
        ["5. Cookies", "We use essential cookies to keep you signed in and optional cookies for language preferences. You can control cookies in your browser settings."],
        ["6. Your rights", "You may request access to, correction of, or deletion of your personal data by contacting our support team, subject to legal and regulatory obligations."],
        ["7. Contact", "For privacy questions, please use the contact page on this website."],
      ]}
    />
  );
}
