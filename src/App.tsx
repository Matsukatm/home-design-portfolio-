/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { Download, ExternalLink } from 'lucide-react';

/**
 * Minimal preview wrapper only.
 * The actual standalone deliverable lives untouched inside /public/custom-ac-studio/
 * (pure HTML5, CSS3, vanilla JS — zero frameworks, zero dependencies) and is
 * packaged cleanly as /public/Custom_AC_Studio_Website.zip.
 */
export default function App() {
  return (
    <div className="flex h-screen w-full flex-col bg-[#292622] text-[#F4F0E8]">
      <div className="flex h-12 shrink-0 items-center justify-between gap-4 border-b border-[#F4F0E8]/15 px-4 text-xs sm:px-6">
        <div className="flex min-w-0 items-center gap-3 truncate">
          <span className="font-medium tracking-wide whitespace-nowrap">
            Custom AC Studio
          </span>
          <span className="hidden text-[#D5C4AC]/80 sm:inline whitespace-nowrap">
            Standalone HTML / CSS / JS Preview
          </span>
        </div>

        <div className="flex shrink-0 items-center gap-2">
          <a
            href="/custom-ac-studio/index.html"
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex h-8 items-center gap-1.5 rounded-sm border border-[#F4F0E8]/25 px-3 font-medium whitespace-nowrap text-[#F4F0E8] transition-colors hover:border-[#F4F0E8] hover:bg-[#F4F0E8]/10"
          >
            <ExternalLink className="h-3.5 w-3.5" aria-hidden="true" />
            <span className="hidden sm:inline">Open Standalone</span>
          </a>
          <a
            href="/Custom_AC_Studio_Website.zip"
            download="Custom_AC_Studio_Website.zip"
            className="inline-flex h-8 items-center gap-1.5 rounded-sm bg-[#F4F0E8] px-3 font-medium whitespace-nowrap text-[#292622] transition-colors hover:bg-[#D5C4AC]"
          >
            <Download className="h-3.5 w-3.5" aria-hidden="true" />
            <span>Download ZIP</span>
          </a>
        </div>
      </div>

      <iframe
        src="/custom-ac-studio/index.html"
        title="Custom AC Studio standalone website preview"
        className="w-full flex-1 border-0 bg-[#F4F0E8]"
      />
    </div>
  );
}
