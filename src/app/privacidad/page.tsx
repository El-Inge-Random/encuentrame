import type { Metadata } from 'next'
import Link from 'next/link'

export const metadata: Metadata = {
  title: 'Aviso de Privacidad — Encuentrame',
  description: 'Aviso de privacidad de Encuentrame conforme a la LFPDPPP.',
}

export default function PrivacidadPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <div className="max-w-3xl mx-auto px-4 py-16">
        <div className="bg-white rounded-2xl shadow-sm p-8 md:p-12">

          <h1 className="text-3xl font-bold text-gray-900 mb-2">Aviso de Privacidad</h1>
          <p className="text-sm text-gray-500 mb-8">
            <strong>Encuentrame</strong> · Responsable: Luis Alberto Alanis Heredia ·
            Última actualización: noviembre de 2026
          </p>

          <Section title="1. Identidad y domicilio del Responsable">
            <p>
              Luis Alberto Alanis Heredia, con domicilio en San Bernardo KM 89 S/N,
              Tierra Blanca, Veracruz, México, es el responsable del uso y protección
              de sus datos personales.
            </p>
            <p className="mt-3">
              Para cualquier asunto relacionado con este aviso de privacidad puede
              contactarnos al correo electrónico:{' '}
              <a href="mailto:luislive100614@gmail.com" className="text-brand underline">
                luislive100614@gmail.com
              </a>
            </p>
          </Section>

          <Section title="2. Datos personales que recabamos">
            <p className="font-medium text-gray-800 mb-1">Para usuarios registrados:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Nombre completo</li>
              <li>Correo electrónico</li>
              <li>Contraseña (almacenada de forma cifrada)</li>
            </ul>
            <p className="font-medium text-gray-800 mt-4 mb-1">Para dueños de negocio:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Nombre completo y correo electrónico</li>
              <li>Nombre, dirección y teléfono del negocio</li>
              <li>Fotografías del negocio y sus instalaciones</li>
              <li>Horarios de atención</li>
              <li>Sitio web, Facebook e Instagram (opcionales)</li>
            </ul>
            <p className="mt-3 text-gray-600">
              No recabamos datos sensibles como información financiera, de salud,
              biométricos o de origen étnico.
            </p>
          </Section>

          <Section title="3. Finalidades del tratamiento">
            <p className="font-medium text-gray-800 mb-1">Finalidades necesarias:</p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Crear y administrar su cuenta de usuario</li>
              <li>Publicar y mostrar la información de su negocio en el directorio público</li>
              <li>Permitirle actualizar y gestionar los datos de su establecimiento</li>
              <li>Validar y aprobar el registro de negocios en la plataforma</li>
              <li>Garantizar la seguridad e integridad de la plataforma</li>
            </ul>
            <p className="font-medium text-gray-800 mt-4 mb-1">
              Finalidades secundarias (puede oponerse sin afectar el servicio):
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Enviarle recordatorios para mantener actualizada la información de su negocio</li>
              <li>Informarle sobre nuevas funcionalidades de la plataforma</li>
            </ul>
            <p className="mt-3 text-gray-600">
              Para oponerse a las finalidades secundarias, envíe un correo a{' '}
              <a href="mailto:luislive100614@gmail.com" className="text-brand underline">
                luislive100614@gmail.com
              </a>{' '}
              con el asunto <em>"Oposición finalidades secundarias"</em>.
            </p>
          </Section>

          <Section title="4. Transferencia de datos a terceros">
            <p className="text-gray-600 mb-4">
              Sus datos pueden ser compartidos con los siguientes proveedores de
              servicios tecnológicos para cumplir las finalidades descritas:
            </p>
            <div className="overflow-x-auto">
              <table className="w-full text-sm border-collapse">
                <thead>
                  <tr className="bg-slate-50">
                    <th className="text-left px-4 py-2 border border-gray-200 font-medium text-gray-700">Proveedor</th>
                    <th className="text-left px-4 py-2 border border-gray-200 font-medium text-gray-700">Finalidad</th>
                    <th className="text-left px-4 py-2 border border-gray-200 font-medium text-gray-700">País</th>
                  </tr>
                </thead>
                <tbody className="text-gray-600">
                  <tr>
                    <td className="px-4 py-2 border border-gray-200">Supabase Inc.</td>
                    <td className="px-4 py-2 border border-gray-200">Base de datos y autenticación</td>
                    <td className="px-4 py-2 border border-gray-200">Estados Unidos</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border border-gray-200">Vercel Inc.</td>
                    <td className="px-4 py-2 border border-gray-200">Alojamiento de la plataforma</td>
                    <td className="px-4 py-2 border border-gray-200">Estados Unidos</td>
                  </tr>
                  <tr>
                    <td className="px-4 py-2 border border-gray-200">Proveedor de notificaciones (por integrar)</td>
                    <td className="px-4 py-2 border border-gray-200">Envío de recordatorios por correo</td>
                    <td className="px-4 py-2 border border-gray-200">Por definir</td>
                  </tr>
                </tbody>
              </table>
            </div>
            <p className="mt-3 text-gray-600">
              No compartimos sus datos con terceros para fines comerciales o
              publicitarios sin su consentimiento previo.
            </p>
          </Section>

          <Section title="5. Derechos ARCO">
            <p className="text-gray-600 mb-3">
              Usted tiene derecho a <strong>Acceder, Rectificar, Cancelar u Oponerse</strong> al
              tratamiento de sus datos personales. Para ejercerlos:
            </p>
            <ol className="list-decimal pl-5 space-y-1 text-gray-600">
              <li>
                Envíe un correo a{' '}
                <a href="mailto:luislive100614@gmail.com" className="text-brand underline">
                  luislive100614@gmail.com
                </a>{' '}
                con el asunto <em>"Derechos ARCO"</em>
              </li>
              <li>Incluya su nombre completo, correo registrado y descripción de su solicitud</li>
              <li>Adjunte una copia de su identificación oficial</li>
            </ol>
            <p className="mt-3 text-gray-600">
              Responderemos en un plazo máximo de <strong>20 días hábiles</strong>.
            </p>
          </Section>

          <Section title="6. Revocación del consentimiento">
            <p className="text-gray-600">
              Puede revocar el consentimiento otorgado en cualquier momento enviando
              su solicitud a{' '}
              <a href="mailto:luislive100614@gmail.com" className="text-brand underline">
                luislive100614@gmail.com
              </a>{' '}
              con el asunto <em>"Revocación de consentimiento"</em>. Tenga en cuenta
              que la revocación puede implicar que no podamos seguir prestándole el servicio.
            </p>
          </Section>

          <Section title="7. Cookies y tecnologías de rastreo">
            <p className="text-gray-600">
              Encuentrame <strong>no utiliza cookies de rastreo</strong> ni tecnologías
              de seguimiento de comportamiento. Únicamente se usan cookies técnicas
              estrictamente necesarias para mantener su sesión activa.
            </p>
          </Section>

          <Section title="8. Seguridad de los datos">
            <p className="text-gray-600 mb-2">
              Hemos implementado medidas de seguridad para proteger sus datos, entre ellas:
            </p>
            <ul className="list-disc pl-5 space-y-1 text-gray-600">
              <li>Cifrado de contraseñas</li>
              <li>Comunicaciones bajo protocolo HTTPS</li>
              <li>Control de acceso mediante roles</li>
              <li>Políticas de seguridad a nivel base de datos (Row Level Security)</li>
              <li>Expiración automática de sesiones por inactividad</li>
            </ul>
          </Section>

          <Section title="9. Cambios al aviso de privacidad">
            <p className="text-gray-600">
              Nos reservamos el derecho de modificar este aviso en cualquier momento.
              Los cambios serán publicados en esta página y, en caso de modificaciones
              sustanciales, se lo notificaremos por correo electrónico.
            </p>
          </Section>

          <Section title="10. Fundamento legal">
            <p className="text-gray-600">
              Este aviso se emite en cumplimiento de la{' '}
              <strong>
                Ley Federal de Protección de Datos Personales en Posesión de los
                Particulares (LFPDPPP)
              </strong>{' '}
              y su Reglamento, publicados en el Diario Oficial de la Federación el
              5 de julio de 2010 y el 21 de diciembre de 2011, respectivamente.
            </p>
          </Section>

          <div className="mt-10 pt-6 border-t border-gray-100 text-center">
            <Link href="/" className="text-sm text-brand hover:underline">
              ← Volver al inicio
            </Link>
          </div>

        </div>
      </div>
    </div>
  )
}

function Section({ title, children }: { title: string; children: React.ReactNode }) {
  return (
    <section className="mb-8">
      <h2 className="text-lg font-semibold text-gray-900 mb-3 pb-2 border-b border-gray-100">
        {title}
      </h2>
      {children}
    </section>
  )
}
