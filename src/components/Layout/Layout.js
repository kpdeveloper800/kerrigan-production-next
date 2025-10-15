import { Header, Footer } from "src/components";

export const Layout = ({ children }) => (
  <>
    <Header />
    {children}
    <Footer />
  </>
);
