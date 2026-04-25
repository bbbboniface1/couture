import { EditorialImage } from "@/components/ui/EditorialImage";

type ProductGalleryProps = {
  name: string;
  images: string[];
};

export function ProductGallery({ name, images }: ProductGalleryProps) {
  const galleryImages = images.length > 0 ? images : ["/images/hero.jpg"];
  const featuredImage = galleryImages[0];
  const secondaryImages = galleryImages.slice(1, 4);
  const extraImages = galleryImages.slice(4);

  return (
    <div className="space-y-4 sm:space-y-5">
      <div>
        <p className="text-[11px] font-semibold uppercase tracking-[0.26em] text-[#d6b08a]">En images</p>
      </div>

      <div className="space-y-4 lg:hidden">
        <div className="scrollbar-none -mx-3 flex snap-x snap-mandatory gap-3 overflow-x-auto px-3 pb-2">
          {galleryImages.map((image, index) => (
            <div key={`${image}-${index}`} className="min-w-[82%] snap-center min-[430px]:min-w-[74%]">
              <EditorialImage
                src={image}
                alt={`${name} vue ${index + 1}`}
                sizes="(max-width: 640px) 84vw, 78vw"
                className="aspect-[4/5] rounded-[1.6rem] border border-white/10 bg-noir shadow-luxe"
                theme="dark"
              />
            </div>
          ))}
        </div>
      </div>

      <div className={`hidden gap-4 lg:grid ${secondaryImages.length > 0 ? "lg:grid-cols-[minmax(0,1.16fr)_minmax(15rem,0.84fr)]" : "grid-cols-1"}`}>
        <EditorialImage
          src={featuredImage}
          alt={name}
          sizes="(max-width: 1024px) 100vw, 54vw"
          className="min-h-[38rem] rounded-[2rem] border border-white/10 bg-noir shadow-luxe"
          theme="dark"
          priority
        />

        {secondaryImages.length > 0 ? (
          <div className="grid auto-rows-fr gap-4">
            {secondaryImages.map((image, index) => (
              <EditorialImage
                key={`${image}-${index}`}
                src={image}
                alt={`${name} detail ${index + 2}`}
                sizes="(max-width: 1024px) 50vw, 24vw"
                className="min-h-[11rem] rounded-[1.6rem] border border-white/10 bg-noir shadow-luxe"
                theme="dark"
              />
            ))}
          </div>
        ) : null}
      </div>

      {extraImages.length > 0 ? (
        <div className="hidden gap-4 lg:grid lg:grid-cols-3">
          {extraImages.map((image, index) => (
            <EditorialImage
              key={`${image}-${index + 4}`}
              src={image}
              alt={`${name} look ${index + 5}`}
              sizes="(max-width: 1024px) 50vw, 30vw"
              className="min-h-[16rem] rounded-[1.6rem] border border-white/10 bg-noir shadow-luxe"
              theme="dark"
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}
