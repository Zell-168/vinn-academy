import React from 'react';
import type { StudentResult } from '../data/event';

interface StudentResultsProps {
  heading: string;
  items: StudentResult[];
}

/**
 * Ready-to-enable Student Results section.
 * Stays completely hidden while its data array is empty.
 */
export const StudentResults: React.FC<StudentResultsProps> = ({ heading, items }) => {
  if (!items || items.length === 0) {
    return null;
  }

  return (
    <div className="mt-16 border-t border-[#2A2A2A]/15 pt-14">
      <h3 className="display-heading text-2xl font-bold text-[#0A0A0A] sm:text-3xl">
        {heading}
      </h3>
      <div className="mt-8 grid grid-cols-1 gap-6 md:grid-cols-3">
        {items.map((item) => (
          <article
            key={item.id}
            className="flex flex-col justify-between rounded-[20px] border border-[#2A2A2A]/15 bg-[#FFFFFF] p-6"
          >
            <div>
              <div className="flex items-center gap-3">
                {item.photoUrl ? (
                  <img
                    src={item.photoUrl}
                    alt={item.name}
                    referrerPolicy="no-referrer"
                    className="h-12 w-12 rounded-full object-cover"
                  />
                ) : (
                  <div className="flex h-12 w-12 items-center justify-center rounded-full border border-[#E10600] bg-[#0A0A0A] text-sm font-bold text-[#FFFFFF]">
                    {item.name.slice(0, 1)}
                  </div>
                )}
                <div>
                  <p className="text-base font-bold text-[#0A0A0A]">{item.name}</p>
                  <p className="text-xs text-[#2A2A2A]">{item.business}</p>
                </div>
              </div>
              <p className="mt-4 text-sm text-[#1A1A1A]">“{item.quote}”</p>
            </div>
            <p className="mt-4 border-t border-[#2A2A2A]/10 pt-3 text-sm font-bold text-[#E10600]">
              {item.result}
            </p>
          </article>
        ))}
      </div>
    </div>
  );
};
