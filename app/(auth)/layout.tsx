import { ReactNode } from "react";
import Image from "next/image";

function AuthLayout({ children }: { children: ReactNode }) {
  return (
    <main className="grid grid-cols-1 md:grid-cols-2">
      <section className="container py-10">{children}</section>

      <section className="container py-10 z-10 bg-gray-800 min-h-screen px-10">
        <div className="md:mb-10">
          <blockquote className="font-medium text-base mb-2.5">
            Signalist turned my watchlist inta a winning list. The alerts are
            spot-on, and I feel more confident making moves in the market.
          </blockquote>
          <div className="flex items-center justify-between">
            <div>
              <cite className="font-bold">Ethan R.</cite>
              <br />
              <span>Retail Investor</span>
            </div>
            <div className="flex items-center gap-1">
              {[1, 2, 3, 4, 5].map((n) => (
                <Image
                  src="assets/icons/star.svg"
                  alt="A star"
                  key={n}
                  width={20}
                  height={20}
                />
              ))}
            </div>
          </div>
        </div>
        <div className="hidden md:block">
          <Image
            src="/assets/images/dashboard.png"
            alt="Signalist Website Preview"
            width={768}
            height={315}
          />
        </div>
      </section>
    </main>
  );
}

export default AuthLayout;
