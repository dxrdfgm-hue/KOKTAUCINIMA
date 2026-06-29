import { useState, useRef } from 'react';
import Tesseract from 'tesseract.js';
import { useLanguage } from '../contexts/LanguageContext';

interface PaymentVerificationProps {
  expectedAmount: number;
  onSuccess: () => void;
  onReject: (reason: string) => void;
}

export const PaymentVerification = ({ expectedAmount, onSuccess, onReject }: PaymentVerificationProps) => {
  const [isProcessing, setIsProcessing] = useState(false);
  const [progress, setProgress] = useState(0);
  const fileInputRef = useRef<HTMLInputElement>(null);
  const { t } = useLanguage();

  const RECEIVER_NAME = 'АМИР Ж.';

  const handleFileUpload = async (event: import('react').ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (!file) return;

    setIsProcessing(true);
    setProgress(0);

    try {
      const result = await Tesseract.recognize(
        file,
        'rus+kaz', // Assuming receipts are in Russian/Kazakh
        {
          logger: m => {
            if (m.status === 'recognizing text') {
              setProgress(Math.floor(m.progress * 100));
            }
          }
        }
      );

      const text = result.data.text.toUpperCase();
      console.log('Recognized Text:', text);

      verifyReceipt(text);
    } catch (error) {
      console.error('OCR Error:', error);
      onReject('Суретті оқу мүмкін болмады / Не удалось прочитать изображение');
    } finally {
      setIsProcessing(false);
      if (fileInputRef.current) {
        fileInputRef.current.value = '';
      }
    }
  };

  const verifyReceipt = (text: string) => {
    // 1. Check receiver name
    const hasCorrectReceiver = text.includes(RECEIVER_NAME);

    // 2. Check amount (basic extraction logic)
    // Looking for numbers in the text that match expectedAmount
    const expectedAmountStr = expectedAmount.toString();
    // Format expected amount with spaces (e.g., "1 500", "3 000") to match common receipt formats
    const expectedAmountFormatted = new Intl.NumberFormat('ru-RU').format(expectedAmount);

    const hasCorrectAmount = text.includes(expectedAmountStr) || text.includes(expectedAmountFormatted);

    // 3. Basic status check (optional based on exact receipt format, looking for success words)
    const hasSuccessStatus = text.includes('УСПЕШНО') || text.includes('СӘТТІ') || text.includes('ОДОБРЕНО') || text.includes('ПЕРЕВОД') || text.includes('ПЛАТЕЖ');

    if (!hasCorrectReceiver) {
      onReject(`Алушының аты қате / Неверное имя получателя. Күтілген: ${RECEIVER_NAME}`);
      return;
    }

    if (!hasCorrectAmount) {
      onReject(`Төлем сомасы қате / Неверная сумма оплаты. Күтілген: ${expectedAmount} ₸`);
      return;
    }

    if (!hasSuccessStatus && text.length > 50) {
      // If we got a lot of text but no clear success word, it might not be a completed payment receipt
      console.warn("Could not find explicit success keyword, but name and amount match. Proceeding with caution.");
    }

    // If both critical checks pass
    onSuccess();
  };

  return (
    <div className="flex flex-col items-center">
      <input
        type="file"
        accept="image/*"
        ref={fileInputRef}
        onChange={handleFileUpload}
        className="hidden"
        id="receipt-upload"
      />

      {!isProcessing ? (
        <label
          htmlFor="receipt-upload"
          className="w-full border-2 border-dashed border-slate-600 hover:border-primary bg-slate-800/50 hover:bg-slate-700/50 transition-colors rounded-xl p-8 flex flex-col items-center justify-center cursor-pointer text-center group"
        >
          <div className="w-16 h-16 bg-slate-700 group-hover:bg-primary/20 rounded-full flex items-center justify-center mb-4 transition-colors">
            <svg className="w-8 h-8 text-slate-400 group-hover:text-primary transition-colors" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M4 16v1a3 3 0 003 3h10a3 3 0 003-3v-1m-4-8l-4-4m0 0L8 8m4-4v12" /></svg>
          </div>
          <span className="font-bold text-lg mb-2">{t('upload_receipt')}</span>
          <span className="text-slate-400 text-sm">Kaspi чегін жүктеп салыңыз (Скриншот) / Загрузите чек Kaspi</span>
        </label>
      ) : (
        <div className="w-full bg-slate-800 rounded-xl p-8 flex flex-col items-center justify-center border border-slate-700">
          <div className="w-16 h-16 border-4 border-primary border-t-transparent rounded-full animate-spin mb-4"></div>
          <span className="font-bold text-lg mb-2 text-primary">{t('verifying')}</span>
          <div className="w-full bg-slate-700 rounded-full h-2 mt-4 overflow-hidden">
            <div
              className="bg-primary h-2 transition-all duration-300"
              style={{ width: `${progress}%` }}
            ></div>
          </div>
          <span className="text-slate-400 text-sm mt-2">AI Анализ: {progress}%</span>
        </div>
      )}
    </div>
  );
};