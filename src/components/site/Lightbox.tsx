import * as Dialog from "@radix-ui/react-dialog";
import { ChevronLeft, ChevronRight, X } from "lucide-react";
import { LoadingImage } from "@/components/site/Media";

export type LightboxItem = {
  src: string;
  alt: string;
  caption?: string;
  /** MP4 link: when present the item plays as a film with controls. */
  video?: string;
  captions?: string;
};

/** Accessible viewer for photographs and films. Arrow keys move between items. */
export function Lightbox({
  items,
  index,
  onIndex,
}: {
  items: LightboxItem[];
  index: number | null;
  onIndex: (i: number | null) => void;
}) {
  const item = index === null ? undefined : items[index];
  const step = (d: number) => {
    if (index === null || items.length === 0) return;
    onIndex((index + d + items.length) % items.length);
  };

  return (
    <Dialog.Root open={item !== undefined} onOpenChange={(o) => !o && onIndex(null)}>
      <Dialog.Portal>
        <Dialog.Overlay className="fixed inset-0 z-[70] bg-navy/95 duration-500 data-[state=closed]:animate-out data-[state=closed]:fade-out-0 data-[state=open]:animate-in data-[state=open]:fade-in-0" />
        <Dialog.Content
          aria-describedby={undefined}
          onKeyDown={(e) => {
            if (e.key === "ArrowRight") step(1);
            if (e.key === "ArrowLeft") step(-1);
          }}
          className="fixed inset-0 z-[71] flex flex-col text-ivory outline-hidden"
        >
          <div className="flex items-center justify-between px-5 py-4 lg:px-10">
            <Dialog.Title className="eyebrow font-sans">
              {index !== null ? `${String(index + 1).padStart(2, "0")} / ${String(items.length).padStart(2, "0")}` : ""}
            </Dialog.Title>
            <Dialog.Close className="grid size-12 place-items-center border border-ivory/30 hover:bg-ivory hover:text-navy" aria-label="Close viewer">
              <X className="size-5" />
            </Dialog.Close>
          </div>
          <div className="relative flex min-h-0 flex-1 items-center justify-center px-5 lg:px-24">
            {item ? (
              item.video ? (
                <video key={item.video} src={item.video} poster={item.src} controls autoPlay playsInline className="max-h-full max-w-full">
                  {item.captions ? <track kind="captions" src={item.captions} srcLang="en" label="English" default /> : null}
                </video>
              ) : (
                <LoadingImage src={item.src} alt={item.alt} decoding="async" className="object-contain" />
              )
            ) : null}
            {items.length > 1 ? (
              <>
                <button type="button" onClick={() => step(-1)} aria-label="Previous" className="absolute left-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-ivory/30 bg-navy/60 hover:bg-ivory hover:text-navy lg:left-8">
                  <ChevronLeft className="size-5" />
                </button>
                <button type="button" onClick={() => step(1)} aria-label="Next" className="absolute right-3 top-1/2 grid size-12 -translate-y-1/2 place-items-center border border-ivory/30 bg-navy/60 hover:bg-ivory hover:text-navy lg:right-8">
                  <ChevronRight className="size-5" />
                </button>
              </>
            ) : null}
          </div>
          <p className="min-h-14 px-5 py-4 text-center text-sm text-ivory/75 lg:px-10">{item?.caption ?? item?.alt}</p>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}
