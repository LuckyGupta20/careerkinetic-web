import Link from "next/link";
import Header from "@/app/components/layout/Header";
import Footer from "@/app/components/layout/Footer";
import CartPage from "@/app/components/cart/CartPage";
import { getSeo } from "@/lib/seo";

export function generateMetadata() { return getSeo("cart"); }

export default function CartV2Page() {
  return (
    <>
      <Header />
      <main id="main-content" className="bg-white pt-16 lg:pt-[100px]">
        <div className="mx-auto w-full max-w-[1126px] px-5 pb-20 pt-8 md:px-8 md:pt-12">
          <Link
            href="/#test-kits"
            className="mb-6 inline-flex items-center gap-2 font-display text-[14px] font-medium text-purple transition-colors hover:opacity-75"
          >
            <span aria-hidden="true">←</span>
            Continue shopping
          </Link>
          <CartPage />
        </div>
      </main>
      <Footer />
    </>
  );
}