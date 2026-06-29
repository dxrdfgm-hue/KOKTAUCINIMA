import { createContext, useContext, useState, ReactNode } from 'react';

type Language = 'kk' | 'ru';

interface Translations {
  [key: string]: {
    kk: string;
    ru: string;
  };
}

const translations: Translations = {
  landing_title: { kk: 'Афиша', ru: 'Афиша' },
  sessions_title: { kk: 'Сеанстар', ru: 'Сеансы' },
  buy_ticket: { kk: 'Билет алу', ru: 'Купить билет' },
  select_seat: { kk: 'Орынды таңдаңыз', ru: 'Выберите место' },
  total_price: { kk: 'Жалпы сома', ru: 'Итого' },
  pay: { kk: 'Төлеу', ru: 'Оплатить' },
  admin_panel: { kk: 'Басқару панелі', ru: 'Панель управления' },
  enter_pin: { kk: 'PIN-код енгізіңіз', ru: 'Введите PIN-код' },
  wrong_pin: { kk: 'PIN-код қате', ru: 'Неверный PIN-код' },
  upload_receipt: { kk: 'Чекті жүктеңіз', ru: 'Загрузите чек' },
  verifying: { kk: 'Тексерілуде...', ru: 'Проверка...' },
  payment_success: { kk: 'Төлем сәтті өтті!', ru: 'Оплата прошла успешно!' },
  payment_failed: { kk: 'Төлем қабылданбады', ru: 'Оплата отклонена' },
  sessions: { kk: 'Сеанстар', ru: 'Сеансы' },
  layout: { kk: 'Зал', ru: 'Зал' },
  analytics: { kk: 'Аналитика', ru: 'Аналитика' },
  back: { kk: 'Артқа', ru: 'Назад' },
};

interface LanguageContextType {
  language: Language;
  toggleLanguage: () => void;
  t: (key: keyof typeof translations) => string;
}

const LanguageContext = createContext<LanguageContextType | undefined>(undefined);

export const LanguageProvider = ({ children }: { children: ReactNode }) => {
  const [language, setLanguage] = useState<Language>('kk');

  const toggleLanguage = () => {
    setLanguage((prev) => (prev === 'kk' ? 'ru' : 'kk'));
  };

  const t = (key: keyof typeof translations) => {
    if (!translations[key]) return key;
    return translations[key][language];
  };

  return (
    <LanguageContext.Provider value={{ language, toggleLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};

export const useLanguage = () => {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
};