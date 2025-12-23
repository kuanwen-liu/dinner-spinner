/**
 * ResultModal Component
 * Displays the winning dinner option with celebration
 */

import { useEffect } from 'react';
import type { DinnerOption } from '../types';
import { ConfettiEffect } from './ConfettiEffect';

interface ResultModalProps {
  /** Whether the modal is open */
  isOpen: boolean;
  /** The winning dinner option to display */
  selectedOption: DinnerOption | null;
  /** Callback when user closes the modal */
  onClose: () => void;
  /** Callback when user clicks "Spin Again" */
  onSpinAgain: () => void;
}

/**
 * Modal that displays the winning dinner option with confetti
 */
export function ResultModal({
  isOpen,
  selectedOption,
  onClose,
  onSpinAgain,
}: ResultModalProps) {
  // Handle ESC key to close modal
  useEffect(() => {
    if (!isOpen) return;

    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };

    window.addEventListener('keydown', handleEscape);
    return () => window.removeEventListener('keydown', handleEscape);
  }, [isOpen, onClose]);

  // Modal visibility logic (T052)
  if (!isOpen || !selectedOption) {
    return null;
  }

  return (
    <>
      {/* Confetti effect (T060) */}
      <ConfettiEffect trigger={isOpen} />

      {/* Modal overlay (T053) */}
      <div
        className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4 animate-fadeIn"
        onClick={onClose}
        aria-modal="true"
        role="dialog"
        aria-labelledby="modal-title"
      >
        {/* Modal content (T054, T064) */}
        <div
          className="bg-gradient-to-br from-purple-500 to-pink-500 rounded-2xl shadow-2xl max-w-md w-full p-8 transform animate-scaleIn"
          onClick={(e) => e.stopPropagation()}
        >
          {/* Close button (T055) */}
          <button
            onClick={onClose}
            className="absolute top-4 right-4 w-8 h-8 flex items-center justify-center text-white hover:bg-white hover:bg-opacity-20 rounded-full transition-all"
            aria-label="Close modal"
          >
            <svg
              className="w-6 h-6"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M6 18L18 6M6 6l12 12"
              />
            </svg>
          </button>

          {/* Winner announcement */}
          <div className="text-center">
            {/* Celebration icon */}
            <div className="mb-4 animate-bounce">
              <svg
                className="w-20 h-20 mx-auto text-yellow-300"
                fill="currentColor"
                viewBox="0 0 20 20"
              >
                <path d="M9.049 2.927c.3-.921 1.603-.921 1.902 0l1.07 3.292a1 1 0 00.95.69h3.462c.969 0 1.371 1.24.588 1.81l-2.8 2.034a1 1 0 00-.364 1.118l1.07 3.292c.3.921-.755 1.688-1.54 1.118l-2.8-2.034a1 1 0 00-1.175 0l-2.8 2.034c-.784.57-1.838-.197-1.539-1.118l1.07-3.292a1 1 0 00-.364-1.118L2.98 8.72c-.783-.57-.38-1.81.588-1.81h3.461a1 1 0 00.951-.69l1.07-3.292z" />
              </svg>
            </div>

            {/* Title */}
            <h2
              id="modal-title"
              className="text-3xl font-bold text-white mb-2"
            >
              Tonight's Dinner!
            </h2>

            {/* Winning option */}
            <div className="bg-white rounded-xl p-6 mb-6 shadow-lg">
              <p className="text-5xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-purple-600 to-pink-600 break-words">
                {selectedOption.name}
              </p>
            </div>

            {/* Action buttons */}
            <div className="flex flex-col gap-3">
              {/* Spin Again button (T056) */}
              <button
                onClick={onSpinAgain}
                className="w-full py-3 bg-white text-purple-600 font-bold text-lg rounded-xl hover:bg-opacity-90 transition-all transform hover:scale-105 active:scale-95 shadow-lg"
              >
                🎡 Spin Again
              </button>

              {/* Close button alternative */}
              <button
                onClick={onClose}
                className="w-full py-3 bg-transparent text-white font-semibold text-lg rounded-xl border-2 border-white hover:bg-white hover:bg-opacity-10 transition-all"
              >
                Close
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* CSS animations */}
      <style>{`
        @keyframes fadeIn {
          from {
            opacity: 0;
          }
          to {
            opacity: 1;
          }
        }

        @keyframes scaleIn {
          from {
            transform: scale(0.9);
            opacity: 0;
          }
          to {
            transform: scale(1);
            opacity: 1;
          }
        }

        .animate-fadeIn {
          animation: fadeIn 0.2s ease-out;
        }

        .animate-scaleIn {
          animation: scaleIn 0.3s ease-out;
        }
      `}</style>
    </>
  );
}
