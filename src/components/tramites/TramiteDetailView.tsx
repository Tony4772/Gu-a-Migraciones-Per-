import React, { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  Share2,
  CheckCircle2,
  Circle,
  CreditCard,
  AlertTriangle,
  HelpCircle,
  ExternalLink,
  Sparkles,
  BookmarkPlus,
  RotateCcw,
  CheckCheck,
  FileCheck
} from 'lucide-react';
import { useApp } from '../../context/AppContext';
import { Tramite } from '../../types/tramites';
import { Badge } from '../common/Badge';
import { PagaloModal } from './PagaloModal';
import { shareContent, formatPEN, triggerHaptic } from '../../utils/formatters';

interface TramiteDetailViewProps {
  tramite: Tramite;
  onBack: () => void;
  onOpenNewExpediente?: (tramite: Tramite) => void;
}

export const TramiteDetailView: React.FC<TramiteDetailViewProps> = ({
  tramite,
  onBack,
  onOpenNewExpediente
}) => {
  const {
    checklists,
    toggleRequirement,
    toggleStep,
    setTramiteNotes,
    resetChecklist
  } = useApp();

  const [activeSubTab, setActiveSubTab] = useState<'requisitos' | 'pasos' | 'faqs'>('requisitos');
  const [showPagaloModal, setShowPagaloModal] = useState(false);

  const currentChecklist = checklists[tramite.id] || {
    tramiteId: tramite.id,
    completedRequirements: [],
    completedSteps: [],
    userNotes: '',
    updatedAt: new Date().toISOString()
  };
  const [notesDraft, setNotesDraft] = useState(currentChecklist.userNotes);
  const notesTimer = useRef<number | null>(null);

  useEffect(() => {
    setNotesDraft(currentChecklist.userNotes);
  }, [tramite.id, currentChecklist.userNotes]);

  const totalReqs = tramite.requirements.length;
  const completedReqsCount = currentChecklist.completedRequirements.length;
  const progressPercent = totalReqs > 0 ? Math.round((completedReqsCount / totalReqs) * 100) : 0;

  const totalSteps = tramite.steps.length;
  const completedStepsCount = currentChecklist.completedSteps.length;

  const handleShare = () => {
    shareContent(
      `Guía de Trámite: ${tramite.title}`,
      `Requisitos y pasos para ${tramite.title} en Migraciones Perú. Revisa los códigos de pago y checklists actualizados.`
    );
  };

  return (
    <div className="space-y-4 pb-20 animate-in fade-in duration-200">
      {/* Top Bar */}
      <div className="flex items-center justify-between">
        <button
          onClick={onBack}
          className="inline-flex items-center gap-1.5 text-xs font-semibold text-slate-600 dark:text-slate-300 hover:text-migra-primary dark:hover:text-white px-2.5 py-1.5 rounded-xl bg-slate-100 dark:bg-slate-800/80 transition-colors"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Volver a Trámites</span>
        </button>

        <div className="flex items-center gap-1.5">
          {onOpenNewExpediente && (
            <button
              onClick={() => onOpenNewExpediente(tramite)}
              className="inline-flex items-center gap-1 text-xs font-semibold text-migra-primary dark:text-sky-300 px-3 py-1.5 rounded-xl bg-migra-primary/10 dark:bg-sky-950/60 hover:bg-migra-primary/20 transition-colors"
            >
              <BookmarkPlus className="w-4 h-4" />
              <span>Guardar Trámite</span>
            </button>
          )}

          <button
            onClick={handleShare}
            className="p-2 text-slate-500 hover:text-slate-800 dark:text-slate-400 dark:hover:text-white rounded-xl bg-slate-100 dark:bg-slate-800 transition-colors"
            aria-label="Compartir"
          >
            <Share2 className="w-4 h-4" />
          </button>
        </div>
      </div>

      {/* Header Info Card */}
      <div className="bg-white dark:bg-migra-darkCard rounded-3xl p-5 border border-slate-200/80 dark:border-migra-darkBorder shadow-xs space-y-3">
        <div className="flex flex-wrap items-center gap-2">
          <Badge variant="secondary">{tramite.badge}</Badge>
          <Badge variant="primary">{tramite.targetAudience}</Badge>
          <span className="text-[11px] text-slate-500 dark:text-slate-400 font-medium ml-auto">
            ⏱ {tramite.estimatedDuration}
          </span>
        </div>

        <h2 className="text-xl font-extrabold text-slate-900 dark:text-white leading-tight">
          {tramite.title}
        </h2>

        <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
          {tramite.overview}
        </p>

        {/* Quick Rate & Action */}
        {tramite.pagaloFee && (
          <div className="pt-3 border-t border-slate-100 dark:border-migra-darkBorder flex items-center justify-between gap-3">
            <div>
              <span className="text-xs text-slate-400 uppercase tracking-wider block">Tasa de pago</span>
              <span className="font-extrabold text-base text-slate-900 dark:text-white">
                {tramite.pagaloFee.gratuito ? 'Gratuito' : formatPEN(tramite.pagaloFee.amount)}
              </span>
              {tramite.pagaloFee.code && (
                <span className="text-xs text-slate-500 ml-1.5 font-mono font-medium">
                  (Cód. {tramite.pagaloFee.code})
                </span>
              )}
            </div>

            <button
              onClick={() => {
                triggerHaptic();
                setShowPagaloModal(true);
              }}
              className="px-3.5 py-2 bg-rose-600 hover:bg-rose-700 active:bg-rose-800 text-white text-xs font-bold rounded-xl shadow-xs shadow-rose-900/20 flex items-center gap-1.5 transition-all"
            >
              <CreditCard className="w-4 h-4" />
              <span>Ver Código de Pago</span>
            </button>
          </div>
        )}

        {/* Progress Bar */}
        <div className="pt-3 border-t border-slate-100 dark:border-migra-darkBorder space-y-1.5">
          <div className="flex items-center justify-between text-xs">
            <span className="font-semibold text-slate-700 dark:text-slate-300 flex items-center gap-1">
              <FileCheck className="w-3.5 h-3.5 text-migra-secondary" />
              Progreso de Requisitos:
            </span>
            <span className="font-bold text-migra-secondary">{progressPercent}% ({completedReqsCount}/{totalReqs})</span>
          </div>
          <div className="w-full h-2 bg-slate-100 dark:bg-slate-800 rounded-full overflow-hidden">
            <div
              className="h-full bg-gradient-to-r from-migra-secondary to-rose-500 rounded-full transition-all duration-300"
              style={{ width: `${progressPercent}%` }}
            />
          </div>
        </div>
      </div>

      {/* Sub Tab Switcher */}
      <div className="grid grid-cols-3 gap-1 p-1 bg-slate-200/70 dark:bg-slate-900/60 rounded-2xl">
        <button
          onClick={() => setActiveSubTab('requisitos')}
          className={`py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'requisitos'
              ? 'bg-white dark:bg-migra-darkCard text-migra-primary dark:text-sky-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Requisitos ({completedReqsCount}/{totalReqs})
        </button>

        <button
          onClick={() => setActiveSubTab('pasos')}
          className={`py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'pasos'
              ? 'bg-white dark:bg-migra-darkCard text-migra-primary dark:text-sky-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Guía ({completedStepsCount}/{totalSteps})
        </button>

        <button
          onClick={() => setActiveSubTab('faqs')}
          className={`py-2 text-xs font-bold rounded-xl transition-all ${
            activeSubTab === 'faqs'
              ? 'bg-white dark:bg-migra-darkCard text-migra-primary dark:text-sky-400 shadow-xs'
              : 'text-slate-600 dark:text-slate-400 hover:text-slate-900'
          }`}
        >
          Avisos & FAQs
        </button>
      </div>

      {/* Tab 1: Requisitos Checklists */}
      {activeSubTab === 'requisitos' && (
        <div className="space-y-3">
          <div className="flex items-center justify-between px-1">
            <p className="text-xs text-slate-500 dark:text-slate-400 font-medium">
              Marca los documentos que ya tienes listos:
            </p>
            {completedReqsCount > 0 && (
              <button
                onClick={() => resetChecklist(tramite.id)}
                className="text-[11px] text-rose-500 hover:underline inline-flex items-center gap-1"
              >
                <RotateCcw className="w-3 h-3" />
                Reiniciar
              </button>
            )}
          </div>

          <div className="space-y-2.5">
            {tramite.requirements.map(req => {
              const isChecked = currentChecklist.completedRequirements.includes(req.id);
              return (
                <div
                  key={req.id}
                  onClick={() => toggleRequirement(tramite.id, req.id)}
                  className={`p-3.5 rounded-2xl border transition-all cursor-pointer flex items-start gap-3 select-none ${
                    isChecked
                      ? 'bg-emerald-50/70 dark:bg-emerald-950/20 border-emerald-300 dark:border-emerald-900/50'
                      : 'bg-white dark:bg-migra-darkCard border-slate-200/80 dark:border-migra-darkBorder hover:border-slate-300'
                  }`}
                >
                  <div className="mt-0.5 shrink-0">
                    {isChecked ? (
                      <CheckCircle2 className="w-5 h-5 text-emerald-600 dark:text-emerald-400" />
                    ) : (
                      <Circle className="w-5 h-5 text-slate-300 dark:text-slate-600" />
                    )}
                  </div>

                  <div className="space-y-1 flex-1">
                    <div className="flex items-center justify-between gap-2">
                      <h4
                        className={`text-xs font-bold ${
                          isChecked
                            ? 'line-through text-slate-500 dark:text-slate-400'
                            : 'text-slate-900 dark:text-white'
                        }`}
                      >
                        {req.title}
                      </h4>
                      {req.mandatory && (
                        <span className="text-[9px] bg-rose-500/10 text-rose-600 dark:text-rose-400 font-bold px-1.5 py-0.5 rounded-md shrink-0">
                          OBLIGATORIO
                        </span>
                      )}
                    </div>
                    <p className="text-[11px] text-slate-600 dark:text-slate-300 leading-relaxed">
                      {req.description}
                    </p>
                    {req.notes && (
                      <div className="text-[10px] text-amber-700 dark:text-amber-300 bg-amber-500/10 p-2 rounded-lg mt-1 font-medium">
                        💡 {req.notes}
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>

          {/* Personal Notes Section */}
          <div className="bg-white dark:bg-migra-darkCard rounded-2xl p-4 border border-slate-200/80 dark:border-migra-darkBorder space-y-2 mt-4">
            <h4 className="font-bold text-xs text-slate-800 dark:text-slate-200">
              Mis Notas y Recordatorios Personales:
            </h4>
            <textarea
              value={notesDraft}
              onChange={e => {
                const value = e.target.value;
                setNotesDraft(value);
                if (notesTimer.current) window.clearTimeout(notesTimer.current);
                notesTimer.current = window.setTimeout(() => setTramiteNotes(tramite.id, value), 400);
              }}
              placeholder="Ej: Tengo cita el jueves a las 10am en Breña, llevar 2 copias del DNI..."
              rows={3}
              className="w-full text-xs p-3 rounded-xl bg-slate-50 dark:bg-slate-900 border border-slate-200 dark:border-slate-800 text-slate-800 dark:text-slate-200 focus:outline-hidden focus:ring-2 focus:ring-migra-primary resize-none"
            />
          </div>
        </div>
      )}

      {/* Tab 2: Guía Paso a Paso */}
      {activeSubTab === 'pasos' && (
        <div className="space-y-3">
          <p className="text-xs text-slate-500 dark:text-slate-400 px-1 font-medium">
            Sigue estos pasos ordenados para completar tu trámite sin errores:
          </p>

          <div className="space-y-3">
            {tramite.steps.map(step => {
              const isStepDone = currentChecklist.completedSteps.includes(step.stepNumber);
              return (
                <div
                  key={step.stepNumber}
                  className={`bg-white dark:bg-migra-darkCard rounded-2xl p-4 border transition-all ${
                    isStepDone
                      ? 'border-emerald-300 dark:border-emerald-900/50 bg-emerald-50/20'
                      : 'border-slate-200/80 dark:border-migra-darkBorder'
                  }`}
                >
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div className="flex items-center gap-2">
                      <span
                        className={`w-6 h-6 rounded-full flex items-center justify-center text-xs font-bold ${
                          isStepDone
                            ? 'bg-emerald-600 text-white'
                            : 'bg-migra-primary text-white dark:bg-sky-500'
                        }`}
                      >
                        {step.stepNumber}
                      </span>
                      <h4 className="text-xs font-bold text-slate-900 dark:text-white">
                        {step.title}
                      </h4>
                    </div>

                    <span className="text-[10px] bg-slate-100 dark:bg-slate-800 text-slate-600 dark:text-slate-300 font-semibold px-2 py-0.5 rounded-full">
                      {step.platform}
                    </span>
                  </div>

                  <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed mb-3">
                    {step.fullInstruction}
                  </p>

                  {step.tips.length > 0 && (
                    <div className="bg-slate-50 dark:bg-slate-900/50 p-2.5 rounded-xl border border-slate-100 dark:border-slate-800 space-y-1 mb-3">
                      {step.tips.map((tip, idx) => (
                        <p key={idx} className="text-[11px] text-slate-600 dark:text-slate-300 flex items-start gap-1.5">
                          <Sparkles className="w-3.5 h-3.5 text-amber-500 shrink-0 mt-0.5" />
                          <span>{tip}</span>
                        </p>
                      ))}
                    </div>
                  )}

                  <div className="flex items-center justify-between gap-2 pt-2 border-t border-slate-100 dark:border-migra-darkBorder">
                    <button
                      onClick={() => toggleStep(tramite.id, step.stepNumber)}
                      className={`text-xs font-semibold px-3 py-1.5 rounded-xl inline-flex items-center gap-1.5 transition-colors ${
                        isStepDone
                          ? 'bg-emerald-100 text-emerald-800 dark:bg-emerald-950/60 dark:text-emerald-300'
                          : 'bg-slate-100 dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:bg-slate-200'
                      }`}
                    >
                      <CheckCheck className="w-4 h-4" />
                      <span>{isStepDone ? 'Paso Completado' : 'Marcar como Hecho'}</span>
                    </button>

                    {step.directLink && (
                      <a
                        href={step.directLink}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-xs font-semibold text-migra-secondary hover:underline inline-flex items-center gap-1"
                      >
                        <span>Abrir enlace</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      )}

      {/* Tab 3: Avisos & FAQs */}
      {activeSubTab === 'faqs' && (
        <div className="space-y-4">
          {/* Important Warnings */}
          <div className="bg-rose-500/10 border border-rose-500/20 rounded-2xl p-4 space-y-2.5">
            <h4 className="font-bold text-xs text-rose-700 dark:text-rose-400 flex items-center gap-1.5 uppercase tracking-wider">
              <AlertTriangle className="w-4 h-4" />
              Advertencias Cruciales
            </h4>
            <ul className="space-y-1.5 text-xs text-rose-900 dark:text-rose-200 list-disc list-inside leading-relaxed">
              {tramite.importantWarnings.map((warning, i) => (
                <li key={i} className="pl-1">
                  {warning}
                </li>
              ))}
            </ul>
          </div>

          {/* FAQs */}
          <div className="space-y-2.5">
            <h4 className="font-bold text-xs text-slate-500 dark:text-slate-400 uppercase tracking-wider px-1 flex items-center gap-1.5">
              <HelpCircle className="w-4 h-4 text-migra-primary dark:text-sky-400" />
              Preguntas Frecuentes
            </h4>

            {tramite.faqs.map((faq, i) => (
              <div
                key={i}
                className="bg-white dark:bg-migra-darkCard rounded-2xl p-4 border border-slate-200/80 dark:border-migra-darkBorder space-y-1.5"
              >
                <h5 className="font-bold text-xs text-slate-900 dark:text-white">
                  {faq.question}
                </h5>
                <p className="text-xs text-slate-600 dark:text-slate-300 leading-relaxed">
                  {faq.answer}
                </p>
              </div>
            ))}
          </div>

          {/* Legal Base */}
          <div className="p-3 bg-slate-100 dark:bg-slate-900 rounded-xl text-[11px] text-slate-500 dark:text-slate-400 text-center">
            Base Legal: {tramite.legalBase}
          </div>
        </div>
      )}

      {/* Pagalo Modal */}
      <PagaloModal
        isOpen={showPagaloModal}
        onClose={() => setShowPagaloModal(false)}
        fee={tramite.pagaloFee}
      />
    </div>
  );
};
