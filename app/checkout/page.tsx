import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import CheckoutPage from "@/app/components/cart/CheckoutPage";
import { getSeo } from "@/lib/seo";

export function generateMetadata() { return getSeo("checkout"); }

export default function CheckoutRoute() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-white pt-16 lg:pt-[100px]">
        <div className="mx-auto w-full max-w-[1126px] px-5 pb-20 pt-8 md:px-8 md:pt-12">
          <CheckoutPage />
        </div>
      </main>
      <Footer />
    </>
  );
}