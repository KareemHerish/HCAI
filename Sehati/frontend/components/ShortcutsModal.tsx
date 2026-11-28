/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import React, { useEffect } from 'react';
import { Keyboard, X } from 'lucide-react';
import { Language } from '../types';

interface ShortcutsModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Language;
}

interface ShortcutItem {
  labelAr: string;
  labelEn: string;
  keys: string[];
}

interface ShortcutSection {
  titleAr: string;
  titleEn: string;
  items: ShortcutItem[];
}

const SHORTCUT_SECTIONS: ShortcutSection[] = [
  {
    titleAr: 'التنقل والمحادثات',
    titleEn: 'Navigation & Chats',
    items: [
      {
        labelAr: 'دردشة جديدة',
        labelEn: 'New chat',
        keys: ['Ctrl', 'Shift', 'O'],
      },
      {
        labelAr: 'إظهار / إخفاء القائمة الجانبية',
        labelEn: 'Toggle sidebar',
        keys: ['Ctrl', 'B'],
      },
      {
        labelAr: 'البحث في سجل المحادثات',
        labelEn: 'Search chat history',
        keys: ['Ctrl', 'Shift', 'K'],
      },
    ],
  },
  {
    titleAr: 'الكتابة والصوت',
    titleEn: 'Writing & Voice',
    items: [
      {
        labelAr: 'الكتابة في مربع السؤال',
        labelEn: 'Focus prompt input',
        keys: ['\\'],
      },
      {
        labelAr: 'إرسال الرسالة',
        labelEn: 'Send message',
        keys: ['Enter'],
      },
      {
        labelAr: 'سطر جديد في مربع الكتابة',
        labelEn: 'New line in input',
        keys: ['Shift', 'Enter'],
      },
      {
        labelAr: 'بدء / إيقاف التسجيل الصوتي',
        labelEn: 'Record / stop voice',
        keys: ['V'],
      },
    ],
  },
  {
    titleAr: 'إدارة المحادثة الحالية',
    titleEn: 'Active Chat Actions',
    items: [
      {
        labelAr: 'تثبيت / إلغاء تثبيت المحادثة',
        labelEn: 'Pin / unpin chat',
        keys: ['P'],
      },
      {
        labelAr: 'إعادة تسمية المحادثة',
        labelEn: 'Rename chat',
        keys: ['R'],
      },
      {
        labelAr: 'حذف المحادثة',
        labelEn: 'Delete chat',
        keys: ['D'],
      },
    ],
  },
  {
    titleAr: 'الدليل والجولة التفاعلية',
    titleEn: 'Guide & Interactive Tour',
    items: [
      {
        labelAr: 'التالي / إنهاء الخطوات',
        labelEn: 'Next / Done step',
        keys: ['Enter'],
      },
      {
        labelAr: 'التنقل بين خطوات الدليل',
        labelEn: 'Switch guide steps',
        keys: ['←', '→'],
      },
      {
        labelAr: 'إغلاق النوافذ أو البحث',
        labelEn: 'Close modals or search',
        keys: ['Esc'],
      },
    ],
  },
];

export const ShortcutsModal: React.FC<ShortcutsModalProps> = ({
  isOpen,
  onClose,
  lang,
}) => {
  const isAr = lang === 'ar';

  useEffect(() => {
    if (!isOpen) return;
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        e.preventDefault();
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  return (
    <div
      dir={isAr ? 'rtl' : 'ltr'}
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-end sm:items-center justify-center p-3 sm:p-4 bg-black/45 backdrop-blur-xs animate-in fade-in duration-150"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="shortcuts-modal-title"
        onClick={(e) => e.stopPropagation()}
        className="w-full max-w-md max-h-[85dvh] flex flex-col bg-white dark:bg-zinc-900 border border-slate-200 dark:border-zinc-800 rounded-2xl shadow-2xl overflow-hidden animate-in zoom-in-95 duration-150 text-start"
      >
        {/* Header */}
        <div className="px-4 py-3 border-b border-slate-100 dark:border-zinc-800 flex items-center justify-between gap-2 shrink-0">
          <div className="flex items-center gap-2 min-w-0">
            <Keyboard className="w-4 h-4 text-emerald-600 dark:text-emerald-400 shrink-0" />
            <h3
              id="shortcuts-modal-title"
              className="font-bold text-sm text-slate-900 dark:text-white truncate"
            >
              {isAr ? 'اختصارات لوحة المفاتيح' : 'Keyboard Shortcuts'}
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label={isAr ? 'إغلاق' : 'Close'}
            className="p-1 rounded-lg text-slate-400 hover:text-slate-600 dark:hover:text-white hover:bg-slate-100 dark:hover:bg-zinc-800 transition-colors cursor-pointer shrink-0"
          >
            <X className="w-4 h-4" />
          </button>
        </div>

        {/* Shortcuts List */}
        <div className="flex-1 min-h-0 overflow-y-auto overscroll-y-contain px-4 py-3 space-y-4">
          {SHORTCUT_SECTIONS.map((section, sectionIdx) => (
            <div key={sectionIdx} className="space-y-1.5">
              <h4 className="text-[0.6875rem] font-bold text-emerald-700 dark:text-emerald-400 px-1">
                {isAr ? section.titleAr : section.titleEn}
              </h4>
              <div className="rounded-xl border border-slate-200/80 dark:border-zinc-800 divide-y divide-slate-100 dark:divide-zinc-800/80 bg-slate-50/60 dark:bg-zinc-950/40 overflow-hidden">
                {section.items.map((item, itemIdx) => (
                  <div
                    key={itemIdx}
                    className="px-3 py-2 flex items-center justify-between gap-3 text-xs"
                  >
                    <span className="text-slate-700 dark:text-zinc-200 font-medium leading-snug">
                      {isAr ? item.labelAr : item.labelEn}
                    </span>
                    <div
                      dir="ltr"
                      className="inline-flex items-center gap-1 shrink-0"
                    >
                      {item.keys.map((keyLabel, keyIdx) => (
                        <React.Fragment key={keyIdx}>
                          <kbd className="min-w-[1.5rem] px-1.5 py-0.5 text-center rounded-md border border-slate-200 dark:border-zinc-700 bg-white dark:bg-zinc-800 text-[0.6875rem] font-mono font-semibold text-slate-700 dark:text-zinc-100 shadow-2xs">
                            {keyLabel}
                          </kbd>
                          {keyIdx < item.keys.length - 1 &&
                            !(item.keys[0] === '←' && item.keys[1] === '→') && (
                              <span className="text-[0.65rem] text-slate-400 dark:text-zinc-500">
                                +
                              </span>
                            )}
                        </React.Fragment>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ))}
        </div>

        {/* Footer Note */}
        <div className="px-4 py-2.5 border-t border-slate-100 dark:border-zinc-800 bg-slate-50/70 dark:bg-zinc-950/50 shrink-0">
          <p className="text-[0.6875rem] text-slate-500 dark:text-zinc-400 leading-relaxed">
            {isAr
              ? 'الاختصارات ذات الحرف الواحد تعمل خارج مربعات الكتابة، وعلى أجهزة Mac يمكنك استخدام ⌘ بدلاً من Ctrl.'
              : 'Single-key shortcuts work when not typing in an input field. On Mac, use ⌘ instead of Ctrl.'}
          </p>
        </div>
      </div>
    </div>
  );
};
