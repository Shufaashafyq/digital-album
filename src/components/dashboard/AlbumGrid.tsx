import { AlbumCard } from "./AlbumCard";
import { Caveat_Brush, Estonia } from "next/font/google";

const caveatBrush = Caveat_Brush({
  weight: "400",
  subsets: ["latin"],
});

const estonia = Estonia({
  weight: "400",
  subsets: ["latin"],
});

type Album = {
  id: string;
  title: string;
  slug: string;
  coverImage: string | null;
  description: string | null;
  theme: string | null;
  isPublic: boolean;
  _count: {
    photos: number;
  };
};

type AlbumGridProps = {
  albums: Album[];
};

export function AlbumGrid({ albums }: AlbumGridProps) {
  return (
    <section>
      {/* Albums heading */}
      <div className="mb-7">
        <h2
          className={`${estonia.className} text-7xl`}
          style={{ color: "#552619" }}
        >
          Your Albums
        </h2>

        <p className="mt-1 text-sm text-[#8B665B]">
          Little collections holding your biggest memories.
        </p>
      </div>

      {/* Albums */}
      <div className="grid grid-cols-2 gap-x-4 gap-y-6 sm:gap-x-6 lg:grid-cols-4">
        {albums.map((album) => (
          <AlbumCard
            key={album.id}
            id={album.id}
            title={album.title}
            slug={album.slug}
            photoCount={album._count.photos}
            coverImage={album.coverImage}
            description={album.description}
            theme={album.theme}
            isPublic={album.isPublic}
          />
        ))}
      </div>
    </section>
  );
}