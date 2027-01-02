"use client";

import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import { doiHref } from "@/lib/citations";
import { annotateCopy } from "@/lib/residue-links";
import type { Segment, ViewerData } from "@/lib/types";

type Props = {
  text: string;
  data?: ViewerData | null;
  segment?: Segment | null;
  onJump?: (n: number) => void;
  className?: string;
};

function citationLinkLabel(doi: string): string {
  if (/^https?:\/\/(?:www\.)?pubmed\.ncbi\.nlm\.nih\.gov\//i.test(doi)) {
    return doi;
  }
  if (/^https?:\/\//i.test(doi)) {
    return doi;
  }
  return `doi:${doi}`;
}

export function RichCopy({ text, data, segment, onJump, className }: Props) {
  const parts = annotateCopy(text, data, segment);
  return (
    <p className={className}>
      {parts.map((part, i) => {
        if (part.kind === "residue" && onJump) {
          return (
            <button
              key={`r-${part.ebv}-${i}`}
              type="button"
              onClick={() => onJump(part.ebv)}
              className="cursor-pointer font-mono text-[0.95em] underline decoration-dotted underline-offset-2 hover:text-foreground"
              title={`Select EBV residue ${part.ebv}`}
            >
              {part.text}
            </button>
          );
        }
        if (part.kind === "cite") {
          return (
            <Popover key={`c-${part.cite.id}-${i}`}>
              <PopoverTrigger className="inline cursor-pointer border-0 bg-transparent p-0 font-[inherit] text-[inherit] underline decoration-dotted underline-offset-2 hover:text-foreground">
                {part.text}
              </PopoverTrigger>
              <PopoverContent
                side="top"
                align="start"
                className="w-80 max-w-[min(20rem,calc(100vw-2rem))] p-2.5"
              >
                <a
                  href={doiHref(part.cite.doi)}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="block text-left text-[13px] leading-snug text-foreground hover:underline"
                >
                  {part.cite.full}
                  <span className="mt-1 block font-mono text-[11px] text-muted-foreground no-underline">
                    {citationLinkLabel(part.cite.doi)}
                  </span>
                </a>
              </PopoverContent>
            </Popover>
          );
        }
        return <span key={`t-${i}`}>{part.text}</span>;
      })}
    </p>
  );
}
