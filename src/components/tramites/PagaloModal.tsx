import React, { useState } from 'react';
import { Copy, Check, ExternalLink, CreditCard, AlertCircle } from 'lucide-react';
import { Modal } from '../common/Modal';
import { PagaloFee } from '../../types/tramites';
import { copyToClipboard, formatPEN } from '../../utils/formatters';

interface PagaloModalProps {
  isOpen: boolean;
  onClose: () => void;
  fee?: PagaloFee;
}

export const PagaloModal: React.FC<PagaloModalProps> = ({ isOpen, onClose, fee }) => {
  const [copied, setCopied] = useState(false);

  if (!fee) return null;

  const handleCopyCode = async () => {
    if (!fee.code) return;
    const success = await copyToClipboard(fee.code);
    if (success) {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Pago en Págalo.pe / Banco de la Nación"
      subtitle={fee.concept}
      maxWidth="md"
      footer={
        <div className="flex gap-2">
          <button
            onClick={onClose}
            className="flex-1 py-2.5 bg-slate-200 dark:bg-slate-800 text-slate-700 dark:text-slate-200 font-semibold text-xs rounded-xl hover:bg-slate-300 dark:hover:bg-slate-700 transition-colors"
          >
            Cerrar
          </button>
          <a
            href={fee.paymentUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="flex-1 py-2.5 bg-migra-secondary hover:bg-rose-700 text-white font-semibold text-xs rounded-xl flex items-center justify-center gap-1.5 shadow-md shadow-rose-900/20 transition-colors"
          >
            <span>{fee.gratuito ? 'Ir a la Agencia Digital' : 'Ir a Págalo.pe (Gob.pe)'}</span>
            <ExternalLink className="w-3.5 h-3.5" />
          </a>
        </div>
      }
    >
      <div className="space-y-4">
        {/* Fee Highlight Card */}
        <div className="bg-gradient-to-br from-slate-900 to-migra-primary text-white p-4 rounded-2xl shadow-md">
          <div className="flex items-center justify-between text-xs text-slate-300 mb-1">
            <span>Código de Tributo</span>
            <span className="bg-white/10 px-2 py-0.5 rounded-md font-mono text-[10px]">{fee.tupaItem}</span>
          </div>

          <div className="flex items-center justify-between my-2">
            <div className="flex items-baseline gap-2">
              <span className="font-mono text-3xl font-extrabold tracking-wider text-migra-accent">
                {fee.gratuito ? 'Gratis' : fee.code}
              </span>
            </div>
            {fee.code && (
              <button
                onClick={handleCopyCode}
                className="flex items-center gap-1.5 px-3 py-1.5 bg-white/10 hover:bg-white/20 active:bg-white/30 rounded-xl text-xs font-semibold text-white transition-colors"
              >
                {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
                <span>{copied ? 'Copiado' : 'Copiar Código'}</span>
              </button>
            )}
          </div>

          <div className="pt-2 border-t border-white/10 flex items-center justify-between">
            <span className="text-xs text-slate-300">Tasa publicada:</span>
            <span className="text-xl font-bold text-white">{fee.gratuito ? 'Gratuito' : formatPEN(fee.amount)}</span>
          </div>
        </div>

        {/* Instructions */}
        <div className="space-y-2.5">
          <h4 className="font-bold text-xs uppercase tracking-wider text-slate-500 dark:text-slate-400 flex items-center gap-1.5">
            <CreditCard className="w-4 h-4 text-migra-secondary" />
            Pasos para pagar en línea:
          </h4>
          {fee.nota && (
            <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">{fee.nota}</p>
          )}
          <ol className="space-y-2 text-xs text-slate-700 dark:text-slate-300 list-decimal list-inside leading-relaxed bg-slate-50 dark:bg-slate-900/50 p-3.5 rounded-xl border border-slate-100 dark:border-slate-800">
            {fee.gratuito ? (
              <li>Este trámite no tiene tasa. Continúa en la Agencia Digital con el formulario correspondiente.</li>
            ) : (
              <li>
                Entra a <strong>Págalo.pe</strong> y busca el código <span className="font-mono font-bold text-migra-secondary">{fee.code}</span>. Confirma que el concepto y el monto coincidan antes de pagar.
              </li>
            )}
            <li>
              En el buscador también puedes escribir "MIGRACIONES" y elegir el concepto exacto.
            </li>
            <li>
              Ingresa el <strong>número de documento</strong> del titular del trámite (para menores de edad, digita el <strong>DNI del menor</strong>).
            </li>
            <li>
              Paga con cualquier tarjeta Visa, MasterCard, American Express o mediante billetera <strong>Yape</strong>.
            </li>
            <li>
              Descarga el comprobante PDF y anota el <strong>Número de Secuencia</strong> y la <strong>Fecha de Emisión</strong>.
            </li>
          </ol>
        </div>

        {/* Warning Note */}
        <div className="flex items-start gap-2 p-3 bg-amber-500/10 border border-amber-500/20 rounded-xl text-amber-800 dark:text-amber-300 text-xs">
          <AlertCircle className="w-4 h-4 shrink-0 mt-0.5 text-amber-600 dark:text-amber-400" />
          <p>
            También puedes realizar este pago en efectivo en cualquier agencia del <strong>Banco de la Nación</strong> o agentes Multired indicando el código <strong>{fee.code}</strong>.
          </p>
        </div>
      </div>
    </Modal>
  );
};
