import React from 'react';

export default function ConfirmDialog({
  isOpen,
  title,
  message,
  confirmText = 'Confirm',
  cancelText = 'Cancel',
  isDangerous = false,
  isLoading = false,
  onConfirm,
  onCancel,
}) {
  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg md:rounded-2xl shadow-2xl p-6 md:p-8 max-w-sm w-full">
        <h2 className="text-lg md:text-xl font-bold text-gray-900 mb-2">{title}</h2>
        <p className="text-sm md:text-base text-gray-600 mb-6 md:mb-8">{message}</p>

        <div className="flex flex-col sm:flex-row gap-3 md:gap-4">
          <button
            onClick={onConfirm}
            disabled={isLoading}
            className={`flex-1 px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl font-bold text-sm md:text-base transition ${
              isDangerous
                ? 'bg-red-600 text-white hover:bg-red-700 disabled:bg-gray-400'
                : 'bg-blue-600 text-white hover:bg-blue-700 disabled:bg-gray-400'
            }`}
          >
            {isLoading ? '⏳ Processing...' : confirmText}
          </button>
          <button
            onClick={onCancel}
            disabled={isLoading}
            className="flex-1 bg-gray-200 text-gray-900 px-4 md:px-6 py-2 md:py-3 rounded-lg md:rounded-xl hover:bg-gray-300 disabled:opacity-50 font-bold text-sm md:text-base transition"
          >
            {cancelText}
          </button>
        </div>
      </div>
    </div>
  );
}
