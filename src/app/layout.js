import "./globals.css";
import Translator from "@/components/ui/Translator";
import WhatsAppButton from "@/components/ui/WhatsAppButton";

export const metadata = {
  title: "NobleVest - Smart Crypto Investment Platform",
  description: "Grow your wealth with NobleVest. Transparent plans, daily returns and fast, secure withdrawals.",
};

export default function RootLayout({ children }) {
  const smartsupp = process.env.NEXT_PUBLIC_SMARTSUPP_KEY;
  return (
    <html lang="en">
      <body>
        {children}
        <Translator />
        <WhatsAppButton />
        {smartsupp ? (
          <script
            dangerouslySetInnerHTML={{
              __html: `var _smartsupp = _smartsupp || {}; _smartsupp.key = '${smartsupp}'; _smartsupp.orientation = 'left';
window.smartsupp||(function(d){var s,c,o=smartsupp=function(){o._.push(arguments)};o._=[];s=d.getElementsByTagName('script')[0];c=d.createElement('script');c.type='text/javascript';c.charset='utf-8';c.async=true;c.src='https://www.smartsuppchat.com/loader.js?';s.parentNode.insertBefore(c,s);})(document);`,
            }}
          />
        ) : null}
      </body>
    </html>
  );
}
