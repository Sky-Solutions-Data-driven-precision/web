"use client"

import { useTranslations } from "@/hooks/use-translations"

type Block = string | string[]

interface Section {
  title: string
  blocks: Block[]
}

interface PrivacyContent {
  title: string
  updated: string
  intro: string
  sections: Section[]
}

const EMAIL = "info@skysolutions.com.ar"
const AAIP_URL = "https://www.argentina.gob.ar/aaip/datospersonales"
const LAW_URL = "https://servicios.infoleg.gob.ar/infolegInternet/anexos/60000-64999/64790/texact.htm"

const content: Record<"es" | "en", PrivacyContent> = {
  es: {
    title: "Política de Privacidad",
    updated: "Última actualización: 29 de noviembre de 2026",
    intro:
      "En Sky Solutions respetamos tu privacidad. Esta política explica qué datos personales recopilamos a través de skysolutions.com.ar, para qué los usamos y cómo podés ejercer tus derechos, en el marco de la Ley N.º 25.326 de Protección de los Datos Personales y su Decreto Reglamentario N.º 1558/2001.",
    sections: [
      {
        title: "1. Responsable de los datos",
        blocks: [
          `El responsable del tratamiento de los datos es Sky Solutions, con domicilio en el sur de la provincia de Córdoba, Argentina. Para cualquier consulta sobre privacidad podés escribirnos a ${EMAIL}.`,
        ],
      },
      {
        title: "2. Qué datos recopilamos",
        blocks: [
          "Solo recopilamos los datos que nos das voluntariamente y la información técnica básica de navegación:",
          [
            "Formulario de contacto: nombre, email, teléfono, empresa, servicio de interés y el mensaje que nos envíes.",
            "Newsletter: tu dirección de email.",
            "Navegación: datos técnicos como dirección IP, tipo de navegador, dispositivo y páginas visitadas, obtenidos mediante cookies y herramientas de medición.",
          ],
          "No solicitamos datos sensibles en los términos del artículo 2 de la Ley 25.326.",
        ],
      },
      {
        title: "3. Para qué usamos tus datos",
        blocks: [
          [
            "Responder tus consultas y enviarte propuestas o presupuestos que nos pidas.",
            "Enviarte el newsletter, solo si te suscribiste y confirmaste la suscripción.",
            "Entender cómo se usa el sitio para mejorarlo.",
            "Proteger los formularios contra el spam y el uso abusivo.",
          ],
          "No vendemos, alquilamos ni cedemos tus datos a terceros para fines publicitarios.",
        ],
      },
      {
        title: "4. Consentimiento",
        blocks: [
          "Al completar un formulario y marcar la casilla correspondiente, prestás tu consentimiento libre, expreso e informado para el tratamiento de tus datos con las finalidades indicadas, conforme al artículo 5 de la Ley 25.326. Podés revocarlo en cualquier momento.",
        ],
      },
      {
        title: "5. Servicios de terceros",
        blocks: [
          "Para operar el sitio usamos proveedores externos que pueden tratar datos en nuestro nombre, incluso en servidores ubicados fuera de la Argentina:",
          [
            "GitHub Pages (alojamiento del sitio).",
            "Web3Forms (envío de los mensajes del formulario de contacto a nuestro email).",
            "Brevo (gestión de la lista y envío del newsletter).",
            "Google: Tag Manager y herramientas de medición como Google Analytics, y reCAPTCHA para proteger los formularios. El uso de reCAPTCHA está sujeto a la Política de Privacidad y a las Condiciones del Servicio de Google.",
          ],
          "Cada proveedor cuenta con sus propias políticas de privacidad y medidas de seguridad. Al usar los formularios, aceptás que tus datos sean tratados por estos proveedores con las finalidades descriptas.",
        ],
      },
      {
        title: "6. Cookies",
        blocks: [
          "El sitio usa cookies propias y de terceros para recordar preferencias (como el idioma o el tema) y para obtener estadísticas de uso. Podés bloquearlas o eliminarlas desde la configuración de tu navegador; algunas funciones del sitio podrían verse afectadas.",
        ],
      },
      {
        title: "7. Conservación",
        blocks: [
          "Conservamos los datos de contacto durante el tiempo necesario para responder tu consulta y, en su caso, mantener la relación comercial. Los datos del newsletter se conservan hasta que te des de baja.",
        ],
      },
      {
        title: "8. Seguridad",
        blocks: [
          "Adoptamos medidas técnicas y organizativas razonables para proteger tus datos contra pérdida, acceso no autorizado o alteración, conforme al artículo 9 de la Ley 25.326. El sitio funciona con conexión cifrada (HTTPS).",
        ],
      },
      {
        title: "9. Tus derechos",
        blocks: [
          "Como titular de los datos, tenés derecho a acceder a ellos, y a solicitar su rectificación, actualización o supresión (artículos 14 y 16 de la Ley 25.326). Para ejercerlos, escribinos a " +
            EMAIL +
            " indicando tu nombre, tu pedido y acreditando tu identidad. Responderemos dentro de los plazos legales: 10 días corridos para el acceso y 5 días hábiles para la rectificación, actualización o supresión.",
          "Para darte de baja del newsletter, usá el enlace incluido en cada email o escribinos.",
          "El titular de los datos personales tiene la facultad de ejercer el derecho de acceso a los mismos en forma gratuita a intervalos no inferiores a seis meses, salvo que se acredite un interés legítimo al efecto conforme lo establecido en el artículo 14, inciso 3 de la Ley N.º 25.326.",
          "La AGENCIA DE ACCESO A LA INFORMACIÓN PÚBLICA, en su carácter de Órgano de Control de la Ley N.º 25.326, tiene la atribución de atender las denuncias y reclamos que interpongan quienes resulten afectados en sus derechos por incumplimiento de las normas vigentes en materia de protección de datos personales.",
        ],
      },
      {
        title: "10. Menores de edad",
        blocks: [
          "El sitio está dirigido a empresas, instituciones y profesionales. No recopilamos intencionalmente datos de menores de 18 años.",
        ],
      },
      {
        title: "11. Cambios en esta política",
        blocks: [
          "Podemos actualizar esta política para reflejar cambios en el sitio o en la normativa. La versión vigente es siempre la publicada en esta página, con su fecha de actualización.",
        ],
      },
    ],
  },
  en: {
    title: "Privacy Policy",
    updated: "Last updated: November 29, 2026",
    intro:
      "At Sky Solutions we respect your privacy. This policy explains what personal data we collect through skysolutions.com.ar, what we use it for and how you can exercise your rights, under Argentine Personal Data Protection Law No. 25,326 and its Regulatory Decree No. 1558/2001.",
    sections: [
      {
        title: "1. Data controller",
        blocks: [
          `The data controller is Sky Solutions, based in southern Córdoba province, Argentina. For any privacy question, write to us at ${EMAIL}.`,
        ],
      },
      {
        title: "2. Data we collect",
        blocks: [
          "We only collect the data you voluntarily provide and basic technical browsing information:",
          [
            "Contact form: name, email, phone, company, service of interest and your message.",
            "Newsletter: your email address.",
            "Browsing: technical data such as IP address, browser type, device and pages visited, obtained through cookies and analytics tools.",
          ],
          "We do not request sensitive data as defined in section 2 of Law 25,326.",
        ],
      },
      {
        title: "3. How we use your data",
        blocks: [
          [
            "To answer your inquiries and send you the proposals or quotes you request.",
            "To send you the newsletter, only if you subscribed and confirmed your subscription.",
            "To understand how the site is used in order to improve it.",
            "To protect forms against spam and abuse.",
          ],
          "We do not sell, rent or transfer your data to third parties for advertising purposes.",
        ],
      },
      {
        title: "4. Consent",
        blocks: [
          "By completing a form and ticking the corresponding box, you give your free, express and informed consent to the processing of your data for the stated purposes, under section 5 of Law 25,326. You may withdraw it at any time.",
        ],
      },
      {
        title: "5. Third-party services",
        blocks: [
          "To run the site we use external providers that may process data on our behalf, including on servers located outside Argentina:",
          [
            "GitHub Pages (site hosting).",
            "Web3Forms (delivery of contact form messages to our email).",
            "Brevo (newsletter list management and delivery).",
            "Google: Tag Manager and analytics tools such as Google Analytics, and reCAPTCHA to protect forms. reCAPTCHA is subject to Google's Privacy Policy and Terms of Service.",
          ],
          "Each provider has its own privacy policy and security measures. By using the forms, you agree that your data may be processed by these providers for the purposes described.",
        ],
      },
      {
        title: "6. Cookies",
        blocks: [
          "The site uses first- and third-party cookies to remember preferences (such as language or theme) and to obtain usage statistics. You can block or delete them in your browser settings; some site features may be affected.",
        ],
      },
      {
        title: "7. Retention",
        blocks: [
          "We keep contact data for as long as needed to answer your inquiry and, where applicable, maintain our business relationship. Newsletter data is kept until you unsubscribe.",
        ],
      },
      {
        title: "8. Security",
        blocks: [
          "We apply reasonable technical and organizational measures to protect your data against loss, unauthorized access or alteration, under section 9 of Law 25,326. The site uses an encrypted connection (HTTPS).",
        ],
      },
      {
        title: "9. Your rights",
        blocks: [
          "As the data subject, you have the right to access your data and to request its correction, update or deletion (sections 14 and 16 of Law 25,326). To exercise these rights, write to " +
            EMAIL +
            " stating your name and request, and proving your identity. We will reply within the legal deadlines: 10 calendar days for access and 5 business days for correction, update or deletion.",
          "To unsubscribe from the newsletter, use the link included in every email or write to us.",
          "The data subject has the right to access their personal data free of charge at intervals of no less than six months, unless a legitimate interest is shown, as set forth in section 14(3) of Law 25,326.",
          "The AGENCY FOR ACCESS TO PUBLIC INFORMATION (AAIP), as the Control Authority of Law 25,326, is empowered to handle complaints and claims filed by those whose rights are affected by non-compliance with personal data protection rules.",
        ],
      },
      {
        title: "10. Minors",
        blocks: [
          "The site is aimed at companies, institutions and professionals. We do not knowingly collect data from people under 18.",
        ],
      },
      {
        title: "11. Changes to this policy",
        blocks: [
          "We may update this policy to reflect changes to the site or to the law. The current version is always the one published on this page, with its update date.",
        ],
      },
    ],
  },
}

export default function PrivacidadPage() {
  const { language } = useTranslations()
  const c = content[language === "en" ? "en" : "es"]

  return (
    <div className="min-h-screen py-20">
      <div className="container mx-auto px-4 max-w-3xl">
        <h1 className="text-4xl md:text-5xl font-bold mb-3">{c.title}</h1>
        <p className="text-sm text-muted-foreground mb-8">{c.updated}</p>
        <p className="text-lg text-muted-foreground mb-10 leading-relaxed">{c.intro}</p>

        <div className="space-y-10">
          {c.sections.map((section) => (
            <section key={section.title}>
              <h2 className="text-2xl font-semibold mb-4">{section.title}</h2>
              <div className="space-y-4 text-muted-foreground leading-relaxed">
                {section.blocks.map((block, i) =>
                  Array.isArray(block) ? (
                    <ul key={i} className="list-disc pl-6 space-y-2">
                      {block.map((item) => (
                        <li key={item}>{item}</li>
                      ))}
                    </ul>
                  ) : (
                    <p key={i}>{block}</p>
                  )
                )}
              </div>
            </section>
          ))}
        </div>

        <div className="mt-12 pt-8 border-t border-border text-sm text-muted-foreground space-y-2">
          <p>
            <a href={LAW_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {language === "en" ? "Law 25,326 (InfoLEG)" : "Ley 25.326 (InfoLEG)"}
            </a>
            {" · "}
            <a href={AAIP_URL} target="_blank" rel="noopener noreferrer" className="text-primary hover:underline">
              {language === "en" ? "AAIP – Personal data" : "AAIP – Datos personales"}
            </a>
            {" · "}
            <a href={`mailto:${EMAIL}`} className="text-primary hover:underline">
              {EMAIL}
            </a>
          </p>
        </div>
      </div>
    </div>
  )
}
