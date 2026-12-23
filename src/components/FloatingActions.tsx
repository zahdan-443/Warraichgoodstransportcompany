import React, { useState } from 'react';
import { MessageCircle, Search, Bell, CalendarPlus, X, Loader2, ExternalLink } from 'lucide-react';
import { COMPANY_INFO } from '../data/companyData';
import { useLanguage } from '../context/LanguageContext';
import { internetSearch, InternetSearchResult } from '../lib/api';
import { requestNotificationPermission, saveReminder, showLocalNotification } from '../lib/notificationService';
import { downloadReminderIcs, googleCalendarUrl } from '../lib/calendarService';
import { MOTION_CONFIG } from '../config/motionConfig';
import { trackEvent } from '../utils/analytics';

type ActiveDialog = 'search' | 'reminder' | null;

export const FloatingActions: React.FC = () => {
  const { language } = useLanguage();
  const isUrdu = language === 'ur';

  const [activeDialog, setActiveDialog] = useState<ActiveDialog>(null);

  // Web search dialog state
  const [searchQuery, setSearchQuery] = useState('');
  const [searchLoading, setSearchLoading] = useState(false);
  const [searchError, setSearchError] = useState('');
  const [searchResults, setSearchResults] = useState<InternetSearchResult[]>([]);

  // Reminder dialog state
  const [reminderTitle, setReminderTitle] = useState('');
  const [reminderWhen, setReminderWhen] = useState('');
  const [reminderNotes, setReminderNotes] = useState('');
  const [reminderError, setReminderError] = useState('');
  const [reminderStatus, setReminderStatus] = useState('');
  const [savedReminder, setSavedReminder] = useState<{ title: string; notes: string; when: string } | null>(null);

  const prefilledText = isUrdu
    ? 'السلام علیکم! وڑائچ گڈز ٹرانسپورٹ کمپنی سے لوڈنگ، مکمل گاڑی (FTL) بکنگ اور کرایہ معلوم کرنا ہے۔'
    : 'Hello Warraich Goods! I would like to inquire about FTL truck booking, rates, and dispatch.';

  const whatsappUrl = `https://wa.me/${COMPANY_INFO.whatsappNumber}?text=${encodeURIComponent(prefilledText)}`;

  const dismissKeyboard = () => {
    const active = document.activeElement;
    if (active instanceof HTMLElement && typeof active.blur === 'function') {
      active.blur();
    }
  };

  const closeDialog = () => {
    dismissKeyboard();
    setActiveDialog(null);
    setSearchLoading(false);
    setSearchError('');
    setSearchResults([]);
    setSearchQuery('');
    setReminderTitle('');
    setReminderWhen('');
    setReminderNotes('');
    setReminderError('');
    setReminderStatus('');
    setSavedReminder(null);
  };

  const openSearchDialog = () => {
    dismissKeyboard();
    setSearchQuery('');
    setSearchError('');
    setSearchResults([]);
    setSearchLoading(false);
    setActiveDialog('search');
  };

  const openReminderDialog = () => {
    dismissKeyboard();
    setReminderTitle('');
    setReminderWhen('');
    setReminderNotes('');
    setReminderError('');
    setReminderStatus('');
    setSavedReminder(null);
    setActiveDialog('reminder');
  };

  const handleSearchSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    const query = searchQuery.trim();
    if (!query) {
      setSearchError(isUrdu ? 'براہ کرم تلاش کے لیے سوال لکھیں۔' : 'Please enter a search query.');
      return;
    }

    setSearchError('');
    setSearchResults([]);
    setSearchLoading(true);
    trackEvent('internet_search_fab_click', { language, query });

    const result = await internetSearch(query);
    setSearchLoading(false);

    if (typeof result === 'string') {
      setSearchError(result);
      return;
    }

    setSearchResults(result.slice(0, 3));
  };

  const handleReminderSubmit = async (event: React.FormEvent) => {
    event.preventDefault();
    setReminderError('');
    setReminderStatus('');

    const title = reminderTitle.trim();
    if (!title) {
      setReminderError(isUrdu ? 'براہ کرم ری مائنڈر کا عنوان لکھیں۔' : 'Please enter a reminder title.');
      return;
    }

    const whenInput = reminderWhen.trim();
    if (!whenInput) {
      setReminderError(
        isUrdu
          ? 'براہ کرم تاریخ اور وقت منتخب کریں۔'
          : 'Please choose a date and time.'
      );
      return;
    }

    const when = new Date(whenInput);
    if (Number.isNaN(when.getTime())) {
      setReminderError(isUrdu ? 'غلط تاریخ/وقت۔' : 'Invalid date/time.');
      return;
    }

    const reminder = saveReminder({ title, notes: reminderNotes.trim(), when: when.toISOString() });
    setSavedReminder(reminder);

    const perm = await requestNotificationPermission();
    if (perm === 'granted') {
      showLocalNotification(isUrdu ? 'ری مائنڈر محفوظ ہوگیا' : 'Reminder saved', reminder.title);
      setReminderStatus(isUrdu ? 'ری مائنڈر محفوظ ہوگیا۔' : 'Reminder saved.');
    } else {
      setReminderStatus(
        isUrdu
          ? 'ری مائنڈر محفوظ ہوگیا۔ نوٹیفکیشن کی اجازت نہیں ملی، اس لیے خودکار الارم/پش اس ڈیوائس پر محدود ہو سکتا ہے۔'
          : 'Reminder saved. Notification permission was not granted, so automatic alerts may be limited on this device.'
      );
    }

    trackEvent('reminder_created', { language, notificationPermission: perm });
  };

  const handleAddToCalendar = () => {
    if (!savedReminder) return;
    downloadReminderIcs(savedReminder);
    window.open(googleCalendarUrl(savedReminder), '_blank', 'noopener,noreferrer');
  };

  const handleNotificationPermission = async () => {
    const perm = await requestNotificationPermission();
    if (perm === 'granted') {
      showLocalNotification(isUrdu ? 'نوٹیفکیشن فعال ہیں' : 'Notifications enabled', isUrdu ? 'منشی آپ کو ری مائنڈرز دکھا سکے گا۔' : 'Munshi can show reminders on this device.');
    } else {
      window.alert(
        isUrdu
          ? 'نوٹیفکیشن کی اجازت نہیں ملی۔ براؤزر/فون سیٹنگز میں اجازت دیں۔'
          : 'Notification permission was not granted. Enable it in browser/phone settings.'
      );
    }
    trackEvent('notification_permission_requested', { language, permission: perm });
  };

  return (
    <>
      <aside
        aria-label={isUrdu ? 'فوری ایکشنز' : 'Quick actions'}
        className={`fixed bottom-5 right-4 sm:bottom-8 sm:right-8 z-50 flex flex-col items-end gap-2 ${
          MOTION_CONFIG.footerAndFabMotion ? 'fab-enter' : ''
        }`}
      >
        <button
          type="button"
          onClick={openSearchDialog}
          className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-blue-600 hover:bg-blue-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-blue-400/30"
          aria-label={isUrdu ? 'ویب سرچ' : 'Web search'}
          title={isUrdu ? 'ویب سرچ (آن لائن)' : 'Web search (online)'}
        >
          <Search className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={openReminderDialog}
          className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-amber-500 hover:bg-amber-400 text-slate-950 shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-amber-300/40"
          aria-label={isUrdu ? 'ری مائنڈر بنائیں' : 'Create reminder'}
          title={isUrdu ? 'ری مائنڈر / کیلنڈر' : 'Reminder / Calendar'}
        >
          <CalendarPlus className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <button
          type="button"
          onClick={handleNotificationPermission}
          className="relative flex items-center justify-center w-12 h-12 sm:w-14 sm:h-14 rounded-full bg-slate-800 hover:bg-slate-700 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 cursor-pointer focus:outline-none focus:ring-4 focus:ring-slate-300/30"
          aria-label={isUrdu ? 'نوٹیفکیشن اجازت' : 'Notification permission'}
          title={isUrdu ? 'نوٹیفکیشن اجازت' : 'Notification permission'}
        >
          <Bell className="w-5 h-5 sm:w-6 sm:h-6" />
        </button>

        <a
          id="floating-whatsapp-btn"
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          onClick={() => trackEvent('whatsapp_fab_click', { language })}
          className="relative flex items-center justify-center w-14 h-14 sm:w-16 sm:h-16 rounded-full bg-emerald-600 hover:bg-emerald-500 text-white shadow-lg hover:shadow-xl hover:-translate-y-0.5 active:scale-95 transition-all duration-300 group cursor-pointer focus:outline-none focus:ring-4 focus:ring-emerald-400/40"
          aria-label={isUrdu ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Chat on WhatsApp'}
          title={isUrdu ? 'واٹس ایپ پر فوری رابطہ کریں' : 'Chat on WhatsApp'}
        >
          {MOTION_CONFIG.footerAndFabMotion && (
            <span className="wa-soft-ring absolute inset-0 rounded-full bg-emerald-400/60 pointer-events-none" aria-hidden="true" />
          )}
          <MessageCircle className="w-7 h-7 sm:w-8 sm:h-8 fill-current text-white relative z-10" />
        </a>
      </aside>

      {activeDialog && (
        <div
          className="fixed inset-0 z-[100] flex items-center justify-center bg-slate-950/60 p-4 backdrop-blur-sm"
          onClick={closeDialog}
          role="presentation"
        >
          <div
            role="dialog"
            aria-modal="true"
            aria-labelledby="floating-dialog-title"
            className="w-full max-w-md rounded-2xl bg-white p-5 shadow-2xl border border-slate-200"
            onClick={(e) => e.stopPropagation()}
          >
            {activeDialog === 'search' ? (
              <>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 id="floating-dialog-title" className={`text-lg font-bold text-slate-900 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'ویب سرچ' : 'Web Search'}
                    </h2>
                    <p className={`text-xs text-slate-500 mt-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu
                        ? 'تلاش کے لیے نیچے باکس میں لکھیں۔'
                        : 'Type in the box below to search online.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeDialog}
                    aria-label={isUrdu ? 'بند کریں' : 'Close'}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleSearchSubmit} className="space-y-3">
                  <input
                    id="floating-search-input"
                    type="search"
                    value={searchQuery}
                    onChange={(e) => setSearchQuery(e.target.value)}
                    placeholder={isUrdu ? 'مثال: Pakistan transport trends 2026' : 'e.g. Pakistan transport trends 2026'}
                    autoComplete="off"
                    className={`w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-blue-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-blue-500/20 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                  />
                  <button
                    type="submit"
                    disabled={searchLoading}
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-blue-600 px-4 py-2.5 text-sm font-bold text-white hover:bg-blue-700 disabled:opacity-60 disabled:cursor-not-allowed transition-colors cursor-pointer"
                  >
                    {searchLoading && <Loader2 className="w-4 h-4 animate-spin" />}
                    <span>{searchLoading ? (isUrdu ? 'تلاش جاری ہے…' : 'Searching…') : (isUrdu ? 'تلاش کریں' : 'Search')}</span>
                  </button>
                </form>

                {searchError && (
                  <p className={`mt-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {searchError}
                  </p>
                )}

                {searchResults.length > 0 && (
                  <div className="mt-3 space-y-2 max-h-64 overflow-y-auto">
                    {searchResults.map((result, index) => (
                      <div key={index} className="rounded-xl border border-slate-200 bg-slate-50 p-3">
                        <p className="text-[11px] font-bold uppercase tracking-wide text-blue-600 mb-1">
                          {isUrdu ? `نتیجہ ${index + 1}` : `Result ${index + 1}`}
                        </p>
                        <p className="text-xs leading-relaxed text-slate-700">{result.snippet}</p>
                      </div>
                    ))}
                  </div>
                )}
              </>
            ) : (
              <>
                <div className="flex items-start justify-between gap-3 mb-4">
                  <div>
                    <h2 id="floating-dialog-title" className={`text-lg font-bold text-slate-900 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'ری مائنڈر بنائیں' : 'Create Reminder'}
                    </h2>
                    <p className={`text-xs text-slate-500 mt-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu
                        ? 'تفصیل نیچے دیے گئے باکسز میں لکھیں۔'
                        : 'Fill in the boxes below to save a reminder.'}
                    </p>
                  </div>
                  <button
                    type="button"
                    onClick={closeDialog}
                    aria-label={isUrdu ? 'بند کریں' : 'Close'}
                    className="p-1.5 rounded-lg text-slate-500 hover:text-slate-900 hover:bg-slate-100 transition-colors cursor-pointer"
                  >
                    <X className="w-5 h-5" />
                  </button>
                </div>

                <form onSubmit={handleReminderSubmit} className="space-y-3">
                  <div>
                    <label htmlFor="floating-reminder-title" className={`block text-xs font-semibold text-slate-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'عنوان' : 'Title'}
                    </label>
                    <input
                      id="floating-reminder-title"
                      type="text"
                      value={reminderTitle}
                      onChange={(e) => setReminderTitle(e.target.value)}
                      placeholder={isUrdu ? 'مثلاً: گاڑی ڈسپچ کریں' : 'e.g. Truck dispatch follow-up'}
                      autoComplete="off"
                      className={`w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    />
                  </div>

                  <div>
                    <label htmlFor="floating-reminder-when" className={`block text-xs font-semibold text-slate-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'تاریخ اور وقت' : 'Date and time'}
                    </label>
                    <input
                      id="floating-reminder-when"
                      type="datetime-local"
                      value={reminderWhen}
                      onChange={(e) => setReminderWhen(e.target.value)}
                      className="w-full rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20"
                    />
                  </div>

                  <div>
                    <label htmlFor="floating-reminder-notes" className={`block text-xs font-semibold text-slate-700 mb-1 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {isUrdu ? 'نوٹ (اختیاری)' : 'Notes (optional)'}
                    </label>
                    <textarea
                      id="floating-reminder-notes"
                      value={reminderNotes}
                      onChange={(e) => setReminderNotes(e.target.value)}
                      rows={3}
                      placeholder={isUrdu ? 'اضافی تفصیل…' : 'Any extra details…'}
                      className={`w-full resize-none rounded-xl border border-slate-300 bg-slate-50 px-3.5 py-2.5 text-sm text-slate-900 placeholder:text-slate-400 focus:border-amber-500 focus:bg-white focus:outline-none focus:ring-2 focus:ring-amber-500/20 ${isUrdu ? 'font-urdu' : 'font-sans'}`}
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 rounded-xl bg-amber-500 px-4 py-2.5 text-sm font-bold text-slate-950 hover:bg-amber-400 transition-colors cursor-pointer"
                  >
                    {isUrdu ? 'ری مائنڈر محفوظ کریں' : 'Save Reminder'}
                  </button>
                </form>

                {reminderError && (
                  <p className={`mt-3 rounded-xl bg-red-50 border border-red-200 px-3 py-2 text-xs text-red-700 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                    {reminderError}
                  </p>
                )}

                {reminderStatus && (
                  <div className="mt-3 space-y-2">
                    <p className={`rounded-xl bg-emerald-50 border border-emerald-200 px-3 py-2 text-xs text-emerald-800 ${isUrdu ? 'font-urdu' : 'font-sans'}`}>
                      {reminderStatus}
                    </p>
                    {savedReminder && (
                      <button
                        type="button"
                        onClick={handleAddToCalendar}
                        className="w-full inline-flex items-center justify-center gap-2 rounded-xl border border-slate-300 bg-white px-4 py-2.5 text-sm font-bold text-slate-800 hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <ExternalLink className="w-4 h-4" />
                        <span className={isUrdu ? 'font-urdu' : 'font-sans'}>
                          {isUrdu ? 'کیلنڈر میں شامل کریں' : 'Add to Calendar'}
                        </span>
                      </button>
                    )}
                  </div>
                )}
              </>
            )}
          </div>
        </div>
      )}
    </>
  );
};
