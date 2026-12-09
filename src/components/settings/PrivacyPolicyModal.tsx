import React from 'react';
import { Modal } from '../common/Modal';
import { ShieldCheck } from 'lucide-react';

interface PrivacyPolicyModalProps {
  isOpen: boolean;
  onClose: () => void;
}

export const PrivacyPolicyModal: React.FC<PrivacyPolicyModalProps> = ({ isOpen, onClose }) => {
  return (
    <Modal
      isOpen={isOpen}
      onClose={onClose}
      title="Política de Privacidad"
      subtitle="Última actualización: Septiembre 2026 - Guía Migraciones Perú"
      maxWidth="lg"
      footer={
        <button
          onClick={onClose}
          className="w-full py-2.5 bg-migra-primary text-white font-bold text-xs rounded-xl"
        >
          He leído y acepto la política
        </button>
      }
    >
      <div className="space-y-4 text-xs text-slate-700 dark:text-slate-300 leading-relaxed">
        <section className="space-y-1.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            1. Identidad, Creación y Titularidad de la Aplicación
          </h4>
          <p>
            <strong>Guía Migraciones Perú</strong> es una aplicación informativa, didáctica y de asistencia ciudadana creada, desarrollada y de titularidad exclusiva de la persona jurídica <strong>EBYZOM E.I.R.L.</strong> Todos los derechos de propiedad intelectual, autoría, compilación de datos y diseño pertenecen a <strong>EBYZOM E.I.R.L.</strong>
          </p>
          <p className="bg-amber-500/10 p-2.5 rounded-xl text-amber-900 dark:text-amber-200 border border-amber-500/20 font-medium">
            <strong>Descargo de Responsabilidad:</strong> Esta aplicación NO es una aplicación oficial de la Superintendencia Nacional de Migraciones ni del Estado Peruano. No representamos a ninguna entidad gubernamental. Todos los trámites oficiales deben ser realizados exclusivamente a través de los portales gubernamentales oficiales (www.gob.pe/migraciones y agenciavirtual.migraciones.gob.pe).
          </p>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            2. Recopilación y Privacidad de Datos
          </h4>
          <p>
            La privacidad del usuario es nuestra máxima prioridad. La aplicación opera con una arquitectura <strong>Local-First (Offline)</strong>:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>
              Los expedientes, notas, fechas y simulaciones se guardan en el almacenamiento local del teléfono (Preferencias de la app). Ese almacenamiento no es un cifrado adicional de la aplicación.
            </li>
            <li>
              Esos datos de trámites no se envían a servidores de EBYZOM. La app sí muestra anuncios de Google AdMob, que puede tratar el identificador de publicidad del dispositivo.
            </li>
            <li>
              No recopilamos contraseñas, claves SOL ni datos bancarios confidenciales.
            </li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            3. Permisos del Dispositivo
          </h4>
          <p>
            La aplicación solicita únicamente los siguientes permisos mínimos necesarios para su funcionamiento:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>
              <strong>Notificaciones Locales:</strong> Para emitir recordatorios de fechas de citas y vencimientos configurados voluntariamente por el usuario.
            </li>
            <li>
              <strong>Vibración / Háptica:</strong> Para mejorar la experiencia de interacción táctil.
            </li>
            <li>
              <strong>Internet e identificador de publicidad:</strong> Para abrir enlaces oficiales y mostrar el banner de Google AdMob.
            </li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            4. Fuentes de Información Pública
          </h4>
          <p>
            Toda la información sobre requisitos, tasas y procedimientos se basa en el Texto Único de Procedimientos Administrativos (TUPA) de Migraciones y el Decreto Legislativo N° 1350 y su Reglamento, de acceso público en los portales oficiales del Estado Peruano:
          </p>
          <ul className="list-disc list-inside space-y-1 pl-1">
            <li>Portal Oficial de Migraciones: https://www.gob.pe/migraciones</li>
            <li>TUPA de Migraciones: https://www.gob.pe/institucion/migraciones/informes-publicaciones/2770424-texto-unico-de-procedimientos-administrativos-tupa</li>
            <li>Guía Oficial de Págalo.pe (Banco de la Nación): https://www.gob.pe/7815-pagar-online-tramites-y-servicios-del-estado-pagalo-pe</li>
          </ul>
        </section>

        <section className="space-y-1.5">
          <h4 className="font-bold text-slate-900 dark:text-white text-sm">
            5. Titular y Contacto Oficial
          </h4>
          <p>
            Para consultas legales, de soporte o sobre los derechos de autor de esta obra:
          </p>
          <div className="bg-slate-100 dark:bg-slate-900 p-2.5 rounded-xl space-y-0.5 text-[11px]">
            <p><strong>Titular:</strong> EBYZOM E.I.R.L.</p>
            <p><strong>Contacto:</strong> <code>contacto@ebyzom.com</code> / <code>contacto@migraperu.app</code></p>
            <p><strong>Jurisdicción:</strong> República del Perú</p>
          </div>
        </section>
      </div>
    </Modal>
  );
};
