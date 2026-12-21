import LegalPage from "@/components/layout/LegalPage";

export const metadata = { title: "Risk Disclosure - NobleVest" };

export default function Page() {
  return (
    <LegalPage
      title="Risk Disclosure"
      sections={[
        ["High-risk assets", "Cryptocurrencies are volatile and can lose value rapidly. You should only invest money you can afford to lose."],
        ["No guarantee of returns", "Past performance is not a reliable indicator of future results. Stated plan rates are targets and are not a guarantee of profit."],
        ["Market and technology risk", "Prices can be affected by regulation, liquidity, network failures, security incidents and other factors outside our control."],
        ["Regulatory risk", "The legal status of digital assets differs between countries and may change. It is your responsibility to understand the rules that apply to you."],
        ["Seek independent advice", "Nothing on this website is financial, legal or tax advice. Consider consulting an independent professional before investing."],
      ]}
    />
  );
}
