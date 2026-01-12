
import React, { useState, useEffect } from 'react';

interface Props {
  activityName: string;
  onClose: () => void;
  onConfirm: (quantity: number) => void;
}

const QuantityModal: React.FC<Props> = ({ activityName, onClose, onConfirm }) => {
  const [quantity, setQuantity] = useState<string>('1');

  // Auto-focus the input
  useEffect(() => {
    const input = document.getElementById('qty-input');
    if (input) input.focus();
  }, []);

  const handleConfirm = () => {
    const val = parseInt(quantity, 10);
    if (!isNaN(val) && val >= 0) {
      onConfirm(val);
      onClose();
    } else {
      alert('Por favor, informe uma quantidade válida.');
    }
  };

  const handleQuickAdd = (amount: number) => {
    const current = parseInt(quantity || '0', 10);
    setQuantity((current + amount).toString());
  };

  return (
    <div className="fixed inset-0 z-[100] flex items-center justify-center p-4 bg-slate-900/60 backdrop-blur-sm animate-in fade-in duration-200">
      <div className="bg-white rounded-2xl shadow-2xl w-full max-w-sm overflow-hidden animate-in zoom-in-95 duration-200">
        <div className="bg-blue-600 p-4 text-white">
          <h3 className="text-center font-bold text-lg uppercase">{activityName}</h3>
        </div>
        
        <div className="p-6">
          <label className="block text-center text-slate-500 text-sm mb-4">Informe a quantidade realizada:</label>
          
          <div className="flex items-center justify-center gap-4 mb-6">
            <button 
              onClick={() => handleQuickAdd(-1)}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-2xl font-bold hover:bg-slate-50 active:bg-slate-100"
            >
              -
            </button>
            <input
              id="qty-input"
              type="number"
              min="0"
              value={quantity}
              onChange={(e) => setQuantity(e.target.value)}
              className="w-24 text-center text-4xl font-bold border-b-2 border-blue-600 outline-none p-2"
            />
            <button 
              onClick={() => handleQuickAdd(1)}
              className="w-12 h-12 rounded-full border border-slate-200 flex items-center justify-center text-2xl font-bold hover:bg-slate-50 active:bg-slate-100"
            >
              +
            </button>
          </div>

          <div className="grid grid-cols-3 gap-2 mb-8">
            {[1, 5, 10, 20].map(n => (
              <button
                key={n}
                onClick={() => setQuantity(n.toString())}
                className="bg-slate-100 hover:bg-blue-100 hover:text-blue-700 py-2 rounded-lg text-sm font-semibold transition-colors"
              >
                +{n}
              </button>
            ))}
             <button
                onClick={() => setQuantity('0')}
                className="bg-slate-100 hover:bg-red-100 hover:text-red-700 py-2 rounded-lg text-sm font-semibold transition-colors col-span-1"
              >
                Zerar
              </button>
          </div>

          <div className="flex gap-3">
            <button
              onClick={onClose}
              className="flex-1 px-4 py-3 rounded-xl border border-slate-200 text-slate-600 font-bold hover:bg-slate-50 transition-colors"
            >
              Cancelar
            </button>
            <button
              onClick={handleConfirm}
              className="flex-1 px-4 py-3 rounded-xl bg-blue-600 text-white font-bold hover:bg-blue-700 transition-all shadow-lg shadow-blue-500/30"
            >
              Confirmar
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};

export default QuantityModal;
