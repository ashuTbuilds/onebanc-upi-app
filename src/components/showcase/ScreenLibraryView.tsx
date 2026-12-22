import React, { useState } from 'react';
import { ArrowUpRight, Search, Layers } from 'lucide-react';
import { FLOW_CATALOG, TOTAL_FIGMA_SCREENS } from '../../data/screenCatalog';
import { useApp } from '../../state/AppContext';

export const ScreenLibraryView: React.FC = () => {
  const { openInPrototype } = useApp();
  const [query, setQuery] = useState('');

  const filtered = FLOW_CATALOG.map((flow) => ({
    ...flow,
    screens: flow.screens.filter(
      (s) =>
        s.title.toLowerCase().includes(query.toLowerCase()) ||
        flow.title.toLowerCase().includes(query.toLowerCase()) ||
        flow.summary.toLowerCase().includes(query.toLowerCase())
    ),
  })).filter((f) => f.screens.length > 0);

  return (
    <div className="max-w-[1380px] mx-auto px-4 sm:px-6 lg:px-8 py-8 space-y-6">
      <div className="bg-white rounded-[26px] border border-[#E2E8F0] p-6 flex flex-wrap items-center justify-between gap-4">
        <div>
          <div className="inline-flex items-center gap-2 text-[11px] font-extrabold tracking-[0.09em] uppercase text-[#14805A] bg-[#E7F6EF] px-3 py-1 rounded-full mb-2">
            <Layers className="w-3.5 h-3.5" /> Complete Screen Library
          </div>
          <h1 className="text-[24px] font-extrabold tracking-tight text-[#0D1120]">
            All 16 Feature Flows · {TOTAL_FIGMA_SCREENS} Figma Screens Mapped
          </h1>
          <p className="text-[13px] text-[#646D80] mt-1">
            Tap any screen card to jump straight into its live interactive prototype. No reviewer gets lost.
          </p>
        </div>
        <div className="h-[46px] min-w-[260px] rounded-full bg-[#F6F7F9] border border-[#DCE2EC] px-4 flex items-center gap-2">
          <Search className="w-4 h-4 text-[#8B93A5]" />
          <input
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search any flow or screen..."
            className="flex-1 bg-transparent text-[13px] outline-none text-[#0D1120]"
          />
        </div>
      </div>

      <div className="grid md:grid-cols-2 gap-4">
        {filtered.map((flow) => (
          <div
            key={flow.id}
            className="bg-white rounded-[24px] border border-[#E2E8F0] p-5 shadow-xs flex flex-col"
          >
            <div className="flex items-start justify-between gap-3 mb-2">
              <div>
                <div className="flex items-center gap-2">
                  <span className="text-[11px] font-extrabold px-2 py-0.5 rounded-full bg-[#0D1120] text-white tabular-nums">
                    {flow.number}
                  </span>
                  <h2 className="text-[16px] font-extrabold text-[#0D1120]">{flow.title}</h2>
                </div>
                <p className="text-[12px] text-[#646D80] mt-1">{flow.summary}</p>
              </div>
              <span className="text-[11px] font-bold px-2.5 py-1 rounded-full bg-[#F3F5F8] text-[#334155] shrink-0 tabular-nums">
                {flow.figmaCount} screens
              </span>
            </div>

            <div className="grid sm:grid-cols-2 gap-2 mt-3">
              {flow.screens.map((sc, idx) => (
                <button
                  key={`${flow.id}-${idx}-${sc.title}`}
                  type="button"
                  onClick={() => openInPrototype(sc.route)}
                  className="min-h-[46px] px-3.5 py-2 rounded-[14px] bg-[#F8FAFC] hover:bg-[#0D1120] hover:text-white border border-[#E8ECF2] flex items-center justify-between gap-2 text-left transition-colors group"
                >
                  <div className="min-w-0">
                    <div className="text-[12px] font-bold truncate">{sc.title}</div>
                    {sc.note && (
                      <div className="text-[10px] text-[#646D80] group-hover:text-white/70 truncate">
                        {sc.note}
                      </div>
                    )}
                  </div>
                  <ArrowUpRight className="w-3.5 h-3.5 shrink-0 opacity-50 group-hover:opacity-100" />
                </button>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
};
