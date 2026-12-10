"use client";
import { Caveat_Brush, Estonia } from "next/font/google";
import { AboutDialog } from "../dialogs/AboutDialog";
import { useState } from "react";
import { CreateAlbumDialog } from "../dialogs/CreateAlbumDialog";
import Image from "next/image";

const caveatBrush = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
});

const estonia = Estonia({
  weight: "400",
  subsets: ["latin"],
});

export function WelcomeSection() {
  const [createAlbumOpen, setCreateAlbumOpen] = useState(false);

  return (
    <section className="-mt-6 mb-8 sm:-mt-18">
      <div className="relative w-full max-w-2xl mx-auto text-center">
        <div className="absolute right-full top-0 -mr-30 hidden aspect-12/13 w-80 rotate-6 lg:block xl:w-104">
          <div className="absolute left-[20%] right-[20%] top-[10%] bottom-[25%] overflow-hidden">
            <Image
              src="/welcome/pictures/quote.jpg"
              alt=""
              fill
              sizes="220px"
              className="object-cover"
            />
          </div>

          <Image
            src="/welcome/frames/polaroid.png"
            alt=""
            fill
            sizes="325px"
            className="pointer-events-none z-10 object-fill drop-shadow-[0_5px_7px_rgba(0,0,0,0.35)]"
          />
        </div>

        <div className="absolute left-full top-0 -ml-53 hidden aspect-4/5 w-80 rotate-2 lg:block xl:w-136">
          <Image
            src="/welcome/pictures/album-book.png"
            alt="Photo album"
            fill
            sizes="360px"
            className="object-contain drop-shadow-[0_5px_10px_rgba(0,0,0,0.25)]"
          />
        </div>
        <h2
          className={`${estonia.className} text-center text-4xl leading-tight sm:text-5xl md:text-8xl`}
          style={{ color: "#552619" }}
        >
          <span className="flex items-center justify-center gap-6">
            <span>Library</span>
            <span className="-ml-1">
              <AboutDialog />
            </span>
          </span>

          <span className="block -mt-7">of Memories.</span>
        </h2>

        <p className="mt-5 max-w-xl text-sm leading-6 text-[#8B665B]">
          Create albums, add your favorite photographs,
          <br /> turn your memories into something you'll love looking back on.
        </p>

        <div className="relative mt-12 inline-block -translate-x-30">
          <button
            type="button"
            onClick={() => setCreateAlbumOpen(true)}
            aria-label="Create a new album"
            className="group cursor-pointer border-0 bg-transparent p-0"
          >
            <Image
              src="/stickers/button1.png"
              alt=""
              width={100}
              height={100}
              priority
              className="
        transition-all
        duration-200
        group-hover:scale-105
        group-active:scale-95
      "
            />
          </button>

          <span
            className="
      pointer-events-none
      absolute
      inset-0
      flex
      flex-col
      items-center
      justify-center
      text-sm
      font-bold
      leading-tight
      text-[#FBEAE7]
    "
          >
            <span
              className="-translate-y-2"
              style={{
                WebkitTextStroke: "1.5px #B2456E",
                paintOrder: "stroke fill",
              }}
            >
              Create
            </span>
            <span
              style={{
                WebkitTextStroke: "1.5px #B2456E",
                paintOrder: "stroke fill",
              }}
            >
              Album
            </span>
          </span>
        </div>

        <CreateAlbumDialog
          open={createAlbumOpen}
          onOpenChange={setCreateAlbumOpen}
        />
      </div>
    </section>
  );
}
