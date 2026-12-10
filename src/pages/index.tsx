import Image from "next/image";
import Link from "next/link";
import { Estonia, Euphoria_Script } from "next/font/google";

const estonia = Estonia({
  weight: "400",
  subsets: ["latin"],
});

const euphoria = Euphoria_Script({
  weight: "400",
  subsets: ["latin"],
});

const galleryFrames = [
  {
    photo: "/welcome/pictures/pic5.jpg",
    frame: "/welcome/frames/frame2.png",
    type: "vertical",
  },
  {
    photo: "/welcome/pictures/85069.JPEG",
    frame: "/welcome/frames/frame3.png",
    type: "oval",
  },
  {
    photo: "/welcome/pictures/pic4.jpg",
    frame: "/welcome/frames/frame1.png",
    type: "horizontal",
  },
];

const sideFrames = [
  {
    photo: "/welcome/pictures/84378.JPEG",
    frame: "/welcome/frames/frame2.png",
    type: "vertical",
  },
  {
    photo: "/welcome/pictures/84405.JPEG",
    frame: "/welcome/frames/frame2.png",
    type: "vertical",
  },
];

function GalleryFrame({
  photo,
  frame,
  type,
  className,
  photoInset = "12%",
}: {
  photo: string;
  frame: string;
  type: string;
  className: string;
  photoInset?: string;
}) {
  return (
    <div className={`relative shrink-0 ${className}`}>
      <div
        className="absolute inset-[12%] overflow-hidden"
        style={{
          inset: photoInset,
          ...(type === "oval"
            ? { clipPath: "ellipse(42% 44% at 50% 50%)" }
            : undefined),
        }}
      >
        <Image
          src={photo}
          alt="Memory"
          fill
          sizes="240px"
          className="object-cover"
        />
      </div>

      <Image
        src={frame}
        alt=""
        fill
        sizes="240px"
        className="pointer-events-none z-10 object-fill drop-shadow-[0_5px_7px_rgba(0,0,0,0.35)]"
      />
    </div>
  );
}

export default function Home() {
  return (
    <main className="relative flex min-h-screen items-center justify-center overflow-hidden bg-[#560319] px-5 py-8">
      {/* Left side frame */}
      <div className="absolute left-[10%] top-[10%] hidden aspect-10/13 w-[26vw] max-w-95 lg:block">
        <GalleryFrame
          photo={sideFrames[0].photo}
          frame={sideFrames[0].frame}
          type="vertical"
          photoInset="16%"
          className="h-full w-full"
        />
      </div>

      {/* Right side frame */}
      <div className="absolute right-[10%] top-[18%] hidden aspect-10/13 w-[22vw] max-w-95 lg:block">
        <GalleryFrame
          photo={sideFrames[1].photo}
          frame={sideFrames[1].frame}
          type="vertical"
          photoInset="16%"
          className="h-full w-full"
        />
      </div>

      <div className="flex w-full max-w-85 flex-col items-center">
        {/* Gallery frames */}
        <section className="flex w-full flex-col items-center">
          <div className="flex w-full items-start justify-between px-1">
            <GalleryFrame
              photo={galleryFrames[0].photo}
              frame={galleryFrames[0].frame}
              type="vertical"
              photoInset="19%"
              className="mt-4 h-46 w-40 sm:h-50 sm:w-44"
            />

            <GalleryFrame
              photo={galleryFrames[1].photo}
              frame={galleryFrames[1].frame}
              type="oval"
              className="h-52 w-48 sm:h-54 sm:w-52"
            />
          </div>

          <GalleryFrame
            photo={galleryFrames[2].photo}
            frame={galleryFrames[2].frame}
            type="horizontal"
            className="mt-6 h-48 w-64 sm:h-52 sm:w-72"
          />
        </section>

        <section className="mt-2 flex w-full flex-col items-center text-center">
          <div className="text-center">
            <p
              className={`${estonia.className} text-center text-6xl font-normal`}
            >
              <span style={{ color: "#FFF1E2" }}>Digital Album</span>
            </p>
          </div>

          <p
            className={`${euphoria.className} mt-1 max-w-72.5 text-[18px] leading-tight text-[#E8C9B0] sm:text-xl`}
          >
            Turn your memories into something you will love looking back on.
          </p>

          <Link
            href="/login"
            className="mt-5 flex h-7.5 w-27 items-center justify-center rounded-none border border-[#F0CD75] bg-transparent font-serif text-sm text-[#FFF1E2] transition-all duration-300 hover:bg-[#F0CD75] hover:text-[#560319]"
          >
            Continue →
          </Link>
        </section>
      </div>
    </main>
  );
}
