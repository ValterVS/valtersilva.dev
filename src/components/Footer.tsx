import React from 'react';
import { content } from '../content';
export function Footer() {
  return <footer className="bg-[#0A0A0A] py-8 border-t border-[#1E1E1E]">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center">
          <p className="text-[#E0E0E0] mb-2">{content.footer.text}</p>
          <p className="text-[#E0E0E0]/60 text-sm">
            {content.footer.signature}
          </p>
        </div>
      </div>
    </footer>;
}