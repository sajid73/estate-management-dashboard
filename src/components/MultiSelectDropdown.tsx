import React, { useState, useRef, useEffect } from 'react';
import { ChevronDown, X, Check, Search, Plus } from 'lucide-react';

interface MultiSelectDropdownProps {
  label: string;
  options: string[];
  selected: string[];
  onChange: (selected: string[]) => void;
  placeholder?: string;
}

export const MultiSelectDropdown: React.FC<MultiSelectDropdownProps> = ({
  label,
  options,
  selected,
  onChange,
  placeholder = 'Select...',
}) => {
  const [isOpen, setIsOpen] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');
  const dropdownRef = useRef<HTMLDivElement | null>(null);

  // Close on outside click
  useEffect(() => {
    const handleClickOutside = (event: MouseEvent) => {
      if (
        dropdownRef.current &&
        !dropdownRef.current.contains(event.target as Node)
      ) {
        setIsOpen(false);
      }
    };
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  const filteredOptions = options.filter((opt) =>
    opt.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const toggleOption = (opt: string) => {
    if (selected.includes(opt)) {
      onChange(selected.filter((item) => item !== opt));
    } else {
      onChange([...selected, opt]);
    }
  };

  const removeOption = (opt: string, e: React.MouseEvent) => {
    e.stopPropagation();
    onChange(selected.filter((item) => item !== opt));
  };

  return (
    <div className="relative flex flex-col gap-1 text-xs" ref={dropdownRef}>
      <label className="font-semibold text-slate-700 h-[18px] flex items-center justify-between">
        <span>{label}</span>
        {selected.length > 0 && (
          <span className="text-[10px] text-blue-700 font-bold bg-blue-50 px-1.5 py-0.2 rounded">
            {selected.length} selected
          </span>
        )}
      </label>

      {/* Trigger Box with Selected Chips */}
      <div
        onClick={() => setIsOpen(!isOpen)}
        className="min-h-[34px] px-2.5 py-1 bg-white border border-slate-300 rounded-lg cursor-pointer flex items-center justify-between gap-1.5 hover:border-slate-400 focus-within:ring-2 focus-within:ring-blue-500/20 focus-within:border-blue-500 transition-all shadow-2xs"
      >
        <div className="flex flex-wrap gap-1 items-center flex-1">
          {selected.length === 0 ? (
            <span className="text-slate-400 text-xs">{placeholder}</span>
          ) : (
            selected.map((item) => (
              <span
                key={item}
                className="inline-flex items-center gap-1 bg-slate-100 border border-slate-200 text-slate-800 text-[11px] font-semibold px-2 py-0.5 rounded-md"
              >
                <span>{item}</span>
                <button
                  type="button"
                  onClick={(e) => removeOption(item, e)}
                  className="text-slate-400 hover:text-red-600 focus:outline-hidden"
                  aria-label={`Remove ${item}`}
                >
                  <X className="w-3 h-3" />
                </button>
              </span>
            ))
          )}

          {selected.length > 0 && (
            <span className="text-slate-400 hover:text-blue-600 p-0.5 rounded hover:bg-slate-100" title="Add more">
              <Plus className="w-3.5 h-3.5" />
            </span>
          )}
        </div>

        <ChevronDown
          className={`w-4 h-4 text-slate-400 shrink-0 transition-transform duration-150 ${
            isOpen ? 'rotate-180 text-blue-600' : ''
          }`}
        />
      </div>

      {/* Dropdown Menu */}
      {isOpen && (
        <div className="absolute top-full left-0 mt-1 z-50 w-full min-w-[240px] max-w-xs bg-white border border-slate-300 rounded-xl shadow-2xl py-2 px-1 text-xs animate-in fade-in zoom-in-95 duration-100">
          {/* Search Box */}
          <div className="px-2 pb-2 border-b border-slate-100">
            <div className="relative">
              <Search className="w-3.5 h-3.5 absolute left-2.5 top-1/2 -translate-y-1/2 text-slate-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder={`Search ${label.toLowerCase()}...`}
                className="w-full pl-8 pr-2 py-1.5 text-xs border border-slate-200 rounded-md focus:outline-hidden focus:border-blue-500 focus:ring-1 focus:ring-blue-500"
                onClick={(e) => e.stopPropagation()}
                autoFocus
              />
            </div>
          </div>

          {/* Quick actions */}
          <div className="flex items-center justify-between px-2 py-1 text-[10px] text-slate-500 border-b border-slate-100">
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange(options);
              }}
              className="text-blue-600 hover:underline font-bold"
            >
              Select All
            </button>
            <button
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                onChange([]);
              }}
              className="text-slate-500 hover:underline"
            >
              Clear
            </button>
          </div>

          {/* Options List */}
          <div className="max-h-52 overflow-y-auto mt-1 space-y-0.5 scrollbar-thin">
            {filteredOptions.length === 0 ? (
              <div className="p-3 text-center text-slate-400 text-xs">
                No matching options
              </div>
            ) : (
              filteredOptions.map((opt) => {
                const isChecked = selected.includes(opt);
                return (
                  <div
                    key={opt}
                    onClick={() => toggleOption(opt)}
                    className={`flex items-center justify-between px-2.5 py-1.5 rounded-md cursor-pointer transition-colors ${
                      isChecked
                        ? 'bg-blue-50/80 text-blue-900 font-semibold'
                        : 'text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <span>{opt}</span>
                    <div
                      className={`w-4 h-4 rounded-xs border flex items-center justify-center transition-colors ${
                        isChecked
                          ? 'bg-blue-600 border-blue-600 text-white'
                          : 'border-slate-300 bg-white'
                      }`}
                    >
                      {isChecked && <Check className="w-3 h-3" />}
                    </div>
                  </div>
                );
              })
            )}
          </div>
        </div>
      )}
    </div>
  );
};
