import Header from "@/app/components/header";
import Footer from "@/app/components/footer";


export default function RootLayout({ children }) {
  return (
    <>
        <nav>
          <Header/>
        </nav>
        {children}
        <footer>
          <Footer/>
        </footer>
    </>
  );
}