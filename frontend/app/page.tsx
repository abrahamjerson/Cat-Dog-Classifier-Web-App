import Link from "next/link";
import { aleo } from "./fonts";

export default function HomePage() {
  return (
    <main
      className="h-[100svh] overflow-hidden flex items-center justify-center px-4"
      style={{
        backgroundImage: "url(/assets/bg-landing.svg)",
        backgroundSize: "cover",
        backgroundPosition: "center",
      }}
    >
      <div className="w-full max-w-4xl text-center">
        <div className="flex items-center justify-center gap-[clamp(12px,4vw,40px)]">
          <img
            src="/assets/paw-left.svg"
            alt="paw left"
            className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]"
          />

          <h1 className="text-[clamp(22px,4vw,40px)] font-semibold text-orange-600">
            Cat vs Dog Classifier
          </h1>

          <img
            src="/assets/paw-right.svg"
            alt="paw right"
            className="w-[clamp(24px,3vw,40px)] h-[clamp(24px,3vw,40px)]"
          />
        </div>

        <p
          className={`${aleo.className} mt-[clamp(6px,1vh,10px)] text-[clamp(14px,2vw,18px)] font-medium italic text-black/70`}
        >
          Upload a photo, and let our model determine if it’s a dog or a cat!
        </p>

        <div className="mt-[clamp(14px,3vh,40px)] flex flex-col sm:flex-row items-center justify-center gap-[clamp(12px,3vw,24px)]">
          <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-orange-200">
            <img
              src="/assets/dog.png"
              alt="Dog"
              className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl"
            />
            <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">
              Dog
            </div>
          </div>

          <div className="w-[clamp(180px,40vw,256px)] rounded-2xl bg-white/80 shadow-lg p-[clamp(12px,2vw,20px)] border-2 border-pink-200">
            <img
              src="/assets/cat.png"
              alt="Cat"
              className="w-full h-[clamp(90px,18svh,160px)] object-cover rounded-xl"
            />
            <div className="mt-3 text-[clamp(16px,2.2vw,20px)] font-bold text-black">
              Cat
            </div>
          </div>
        </div>

        <Link
          href="/upload"
          className="inline-flex items-center justify-center mt-[clamp(14px,3vh,40px)] px-[clamp(18px,4vw,32px)] py-[clamp(10px,2vh,16px)] rounded-full
                     text-white font-semibold shadow-lg bg-gradient-to-r
                     from-orange-500 to-pink-500 transition-all duration-200 ease-out hover:-translate-y-0.5 hover:shadow-xl active:translate-y-0 active:shadow-lg"
        >
          Start Classifying →
        </Link>
      </div>
    </main>
  );
}