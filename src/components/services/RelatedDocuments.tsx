import React from 'react';
import { Eye, FileText } from 'lucide-react';
import type { PatentPublication } from '../../data/patents';

interface RelatedDocumentsProps {
  documents: PatentPublication[];
  onPreviewDocument: (doc: PatentPublication) => void;
}

export const RelatedDocuments: React.FC<RelatedDocumentsProps> = ({
  documents,
  onPreviewDocument,
}) => {
  if (documents.length === 0) return null;

  return (
    <section aria-labelledby="service-related-docs-heading" className="space-y-3.5">
      <div className="flex items-center justify-between gap-3">
        <div className="flex items-center gap-2">
          <span className="h-4 w-1 rounded-full bg-red-500 shadow-[0_0_8px_rgba(239,68,68,0.85)]" />
          <h3
            id="service-related-docs-heading"
            className="text-xs sm:text-sm uppercase tracking-[0.2em] text-white"
          >
            RELATED DOCUMENTS &amp; INNOVATIONS
          </h3>
        </div>
        <span className="text-[11px] font-mono text-gray-400">
          {documents.length} Published Disclosures
        </span>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-3.5">
        {documents.map((doc) => (
          <div
            key={doc.id}
            className="group glass-panel-card flex flex-col rounded-2xl overflow-hidden transition-all duration-300 hover:border-red-500/45"
          >
            <button
              type="button"
              onClick={() => onPreviewDocument(doc)}
              className="relative aspect-[16/10] w-full overflow-hidden bg-black/80 border-b border-white/[0.07] text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-red-500/60"
            >
              <img
                src={doc.image}
                alt={doc.shortTitle}
                loading="lazy"
                className="h-full w-full object-cover object-top transition-transform duration-500 group-hover:scale-105"
              />
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-0 bg-gradient-to-t from-black/85 via-black/20 to-transparent"
              />
              <span className="absolute top-2.5 left-2.5 inline-flex items-center gap-1 rounded-full bg-red-950/85 border border-red-500/40 px-2.5 py-0.5 text-[10px] font-semibold uppercase tracking-wider text-red-200 backdrop-blur-md">
                <FileText className="w-2.5 h-2.5 text-red-400" />
                {doc.status}
              </span>
              <span className="absolute bottom-2.5 right-2.5 inline-flex items-center gap-1 rounded-full bg-black/75 border border-white/15 px-2.5 py-1 text-[10px] font-medium text-white backdrop-blur-md opacity-90 group-hover:opacity-100 group-hover:border-red-500/50 transition-all">
                <Eye className="w-3 h-3 text-red-400" />
                Preview
              </span>
            </button>

            <div className="flex flex-1 flex-col justify-between gap-2.5 p-3.5">
              <div>
                <div className="flex items-center justify-between gap-2 text-[10px] font-mono text-gray-400 mb-1">
                  <span className="truncate">{doc.category}</span>
                  <span className="shrink-0 text-red-400/90">{doc.applicationNumber}</span>
                </div>
                <h4 className="text-sm leading-snug text-white line-clamp-2">{doc.shortTitle}</h4>
                <p className="mt-1.5 text-xs text-gray-400 leading-relaxed line-clamp-2">
                  {doc.overview}
                </p>
              </div>

              <div className="flex items-center justify-between gap-2 pt-2 border-t border-white/[0.06]">
                <span className="truncate text-[10px] font-mono text-gray-400">
                  {doc.pagesAndClaims}
                </span>
                <button
                  type="button"
                  onClick={() => onPreviewDocument(doc)}
                  className="inline-flex items-center gap-1 text-[11px] font-semibold uppercase tracking-wider text-red-400 hover:text-red-300 transition-colors shrink-0"
                >
                  <Eye className="w-3.5 h-3.5" />
                  View
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>
    </section>
  );
};
