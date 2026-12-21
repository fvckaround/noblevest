import Navbar from "./Navbar";
import Footer from "./Footer";

export default function PublicShell({ children }) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
