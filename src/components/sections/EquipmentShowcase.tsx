import React, { useState } from 'react';
import { ArrowRight, Check, Pencil, RotateCcw } from 'lucide-react';
import { EquipmentCategory, INITIAL_EQUIPMENT_CATEGORIES } from '../../data/siteData';
import { useRouter } from '../../context/RouterContext';
import { IndustrialImage } from '../ui/IndustrialImage';

interface EquipmentShowcaseProps {
  compactHeader?: boolean;
}

export const EquipmentShowcase: React.FC<EquipmentShowcaseProps> = ({ compactHeader = false }) => {
  const { navigate } = useRouter();
  const [categories, setCategories] = useState<EquipmentCategory[]>(INITIAL_EQUIPMENT_CATEGORIES);
  const [activeIdx, setActiveIdx] = useState(0);
  const [editing, setEditing] = useState(false);

  const current = categories[activeIdx];

  const handleFieldChange = (
    fieldKey: keyof EquipmentCategory['fields'],
    value: string
  ) => {
    setCategories((prev) =>
      prev.map((item, idx) =>
        idx === activeIdx
          ? { ...item, fields: { ...item.fields, [fieldKey]: value } }
          : item
      )
    );
  };

  const handleReset = () => {
    setCategories(INITIAL_EQUIPMENT_CATEGORIES);
    setEditing(false);
  };

  const specRows: { key: keyof EquipmentCategory['fields']; label: string }[] = [
    { key: 'equipmentCategory', label: 'Equipment Category' },
    { key: 'craneModel', label: 'Crane Model' },
    { key: 'liftingCapacity', label: 'Lifting Capacity' },
    { key: 'technicalSpecifications', label: 'Technical Specifications' },
    { key: 'typicalApplications', label: 'Typical Applications' },
    { key: 'availability', label: 'Availability' },
  ];

  return (
    <section
      id="equipment-showcase"
      className="bg-[#FFF9F5] py-20 lg:py-28 border-b border-[#5B3758]/10"
    >
      <div className="max-w-[1380px] mx-auto px-6 sm:px-10">
        {/* Editorial Magazine Header */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-end mb-12">
          <div className="lg:col-span-7 space-y-3">
            {!compactHeader && (
              <p className="font-mono text-xs tracking-wider text-[#B64C6D]">
                06. Equipment Showcase — Designed for the Job
              </p>
            )}
            <h2 className="font-display text-3xl sm:text-4xl lg:text-[44px] font-semibold tracking-tight leading-[1.12] text-[#5B3758]">
              The equipment matters. The requirement matters more.
            </h2>
          </div>
          <div className="lg:col-span-5 space-y-4">
            <p className="text-sm sm:text-[15px] text-[#29242A]/80 leading-relaxed">
              Rather than listing generic fleet claims, our specification sheets are structured
              around verified company equipment profiles and confirmed against your actual project
              load, reach, and access conditions.
            </p>
            <div className="flex flex-wrap items-center gap-3">
              <button
                type="button"
                onClick={() => setEditing((e) => !e)}
                className={`inline-flex items-center gap-2 px-3.5 py-2 text-xs font-mono border transition-colors cursor-pointer ${
                  editing
                    ? 'bg-[#5B3758] text-[#FFF9F5] border-[#5B3758]'
                    : 'bg-[#F1EEF0] text-[#5B3758] border-[#5B3758]/20 hover:border-[#B64C6D]'
                }`}
              >
                {editing ? <Check className="w-3.5 h-3.5 text-[#94C9A4]" /> : <Pencil className="w-3.5 h-3.5" />}
                <span>{editing ? 'Done Editing Spec Fields' : 'Edit Equipment Fields'}</span>
              </button>
              {editing && (
                <button
                  type="button"
                  onClick={handleReset}
                  className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-mono text-[#B64C6D] hover:text-[#5B3758] cursor-pointer"
                >
                  <RotateCcw className="w-3.5 h-3.5" />
                  <span>Reset Placeholders</span>
                </button>
              )}
            </div>
          </div>
        </div>

        {/* Category Selector Tabs */}
        <div
          className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 border border-[#5B3758]/15 mb-10"
          role="tablist"
          aria-label="Equipment Categories"
        >
          {categories.map((cat, idx) => {
            const active = idx === activeIdx;
            return (
              <button
                key={cat.id}
                type="button"
                role="tab"
                aria-selected={active}
                onClick={() => setActiveIdx(idx)}
                className={`text-left p-4 sm:p-5 transition-colors border-b sm:border-b-0 sm:border-r last:border-r-0 border-[#5B3758]/15 cursor-pointer ${
                  active
                    ? 'bg-[#5B3758] text-[#FFF9F5]'
                    : 'bg-[#FFF9F5] text-[#29242A] hover:bg-[#F1EEF0]'
                }`}
              >
                <div className="flex items-center justify-between mb-1.5">
                  <span
                    className={`font-mono text-xs font-semibold tabular-nums ${
                      active ? 'text-[#94C9A4]' : 'text-[#B64C6D]'
                    }`}
                  >
                    {cat.index}
                  </span>
                  {active && <span className="w-5 h-[2px] bg-[#F46A83]" aria-hidden="true" />}
                </div>
                <div className="font-display text-sm font-semibold leading-snug">
                  {cat.category}
                </div>
              </button>
            );
          })}
        </div>

        {/* Magazine-Inspired Asymmetric Horizontal Visual Composition */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
          {/* Dominant Equipment Photograph (6 cols) */}
          <div className="lg:col-span-6 flex flex-col">
            <div className="relative flex-1 min-h-[340px] lg:min-h-[520px] border border-[#5B3758]/15">
              <IndustrialImage
                key={current.id + '-main'}
                src={current.mainImage}
                alt={current.mainImageAlt}
                className="w-full h-full"
                imgClassName="object-cover"
                overlay="blush"
              />
              {/* Oversized Category Marker */}
              <div className="absolute top-5 left-5 bg-[#5B3758]/92 text-[#FFF9F5] px-4 py-2.5 border border-[#94C9A4]/40">
                <span className="font-mono text-[11px] text-[#94C9A4] block tabular-nums">
                  Category {current.index}
                </span>
                <span className="font-display text-sm font-semibold">
                  {current.category}
                </span>
              </div>
            </div>
          </div>

          {/* Narrow Supporting Vertical Strip Image (2 cols on desktop) */}
          <div className="hidden lg:flex lg:col-span-2 flex-col gap-4">
            <div className="flex-1 border border-[#5B3758]/15 overflow-hidden">
              <IndustrialImage
                key={current.id + '-strip'}
                src={current.stripImage}
                alt={current.stripImageAlt}
                className="w-full h-full"
                imgClassName="object-cover"
                overlay="plum"
              />
            </div>
            <div className="bg-[#EAF3EB] border border-[#94C9A4]/50 p-4">
              <p className="font-mono text-[11px] text-[#5B3758] leading-relaxed">
                Equipment details reflect verified company inventory once configured.
              </p>
            </div>
          </div>

          {/* Vertical Technical Description & Editable Specification Panel (4 cols) */}
          <div className="lg:col-span-4 bg-[#F1EEF0] border border-[#5B3758]/15 p-6 sm:p-8 flex flex-col justify-between">
            <div className="space-y-5">
              <div>
                <h3 className="font-display text-xl sm:text-2xl font-semibold text-[#5B3758] leading-snug mb-2">
                  {current.editorialHeadline}
                </h3>
                <p className="text-sm text-[#29242A]/80 leading-relaxed">
                  {current.overview}
                </p>
              </div>

              {/* 6 Editable Specification Fields */}
              <div className="divide-y divide-[#5B3758]/12 border-y border-[#5B3758]/15">
                {specRows.map((row) => (
                  <div key={row.key} className="py-3 space-y-1">
                    <label
                      htmlFor={`equip-${current.id}-${row.key}`}
                      className="block font-mono text-[11px] text-[#B64C6D]"
                    >
                      {row.label}
                    </label>
                    {editing ? (
                      <input
                        id={`equip-${current.id}-${row.key}`}
                        type="text"
                        value={current.fields[row.key]}
                        onChange={(e) => handleFieldChange(row.key, e.target.value)}
                        className="w-full px-2.5 py-1.5 text-xs bg-white border border-[#5B3758]/30 text-[#29242A] focus:border-[#B64C6D] focus:outline-none"
                      />
                    ) : (
                      <p className="text-xs sm:text-[13px] text-[#29242A] leading-snug">
                        {current.fields[row.key]}
                      </p>
                    )}
                  </div>
                ))}
              </div>
            </div>

            <div className="pt-6">
              <button
                type="button"
                onClick={() => navigate('/request-a-quote')}
                className="w-full px-5 py-3.5 bg-[#F46A83] hover:bg-[#E55570] text-[#29242A] font-display font-semibold text-sm inline-flex items-center justify-between transition-colors cursor-pointer"
              >
                <span>Enquire About Equipment Fit</span>
                <ArrowRight className="w-4 h-4" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
};
