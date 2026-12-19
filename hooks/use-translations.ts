"use client"

import { useLanguage } from "./use-language"

const translations = {
  es: {
    nav: {
      home: "Inicio",
      services: "Servicios",
      about: "Nosotros",
      blog: "Blog",
      contact: "Contacto",
    },
    hero: {
      slogan: "Data-driven precision",
      description:
        "Soluciones profesionales con drones para agricultura, inspecciones, topografía y más. Tecnología de vanguardia al servicio de tu empresa.",
      cta: {
        primary: "Solicitar Cotización",
        secondary: "Ver Servicios",
      },
      model3D: {
        enable: "habilitar modelo 3D",
        close: "cerrar modelo 3D"
      }
    },
    services: {
      title: "Nuestros Servicios",
      description: "Ofrecemos soluciones especializadas con drones para diferentes sectores industriales",
      imageAlt: "Vista aérea con drone de un pueblo rodeado de campos",
      imageCaption: "Imagen aérea capturada por Sky Solutions",
      agriculture: {
        title: "Agricultura",
        description: "Monitoreo de cultivos, análisis de suelos y optimización de recursos agrícolas",
      },
      livestock: {
        title: "Ganadería",
        description: "Supervisión de ganado, control de pasturas y gestión de campos ganaderos",
      },
      wind: {
        title: "Inspecciones de Eólicos",
        description: "Inspección y mantenimiento de aerogeneradores con tecnología avanzada",
      },
      science: {
        title: "Aplicaciones en Ciencia",
        description: "Investigación científica y recolección de datos para proyectos académicos",
      },
      topography: {
        title: "Relevamientos Topográficos",
        description: "Mapeo preciso y modelado 3D para proyectos de construcción e ingeniería",
      },
      security: {
        title: "Seguridad y Monitoreo",
        description: "Vigilancia perimetral y monitoreo de instalaciones críticas",
      },
      custom: {
        badge: "Proyectos especiales · Empresas e instituciones",
        title: "Soluciones aéreas a medida",
        description: "¿Tenés un desafío donde un drone puede marcar la diferencia? Diseñamos e implementamos soluciones de infraestructura aérea adaptadas a tu organización: logística, operación y puesta en marcha, con nuestra flota o con tus propios equipos.",
      },
      compliance: {
        badge: "Servicios B2B · Para operadores RPA",
        title: "Consultoría de compliance aeronáutico",
        description: "¿Operás drones pero no tenés el circuito regulatorio completo? MOE, CERPA/RPAS, registros provinciales y piloto certificado disponible. Tu operación, con respaldo normativo real.",
      },
    },
    stats: {
      certificacion: "Certificados por ANAC",
      datos: "Almcenamiento en la nube",
      procesamiento: "Procesamiento de datos para tu rendimiento",
      conexion: "Conexión rural con Starlink",
    },
    about: {
      title: "Por qué elegir Sky Solutions",
      description:
        "Somos líderes en servicios profesionales con drones en Argentina. Nuestro equipo combina experiencia técnica con tecnología de vanguardia para entregar resultados precisos y confiables.",
      ai: "Procesamiento con IA",
      certification: "Certificación ANAC",
      support: "Soporte Técnico",
      imageAlt: "Drone de Sky Solutions volando sobre un campo en el sur de Córdoba",
      features: {
        equipment: {
          title: "Equipos de Última Generación",
          description: "Drones profesionales con sensores avanzados",
        },
        ai: {
          title: "Análisis con IA",
          description: "Procesamiento inteligente de datos",
        },
        certified: {
          title: "Pilotos Certificados",
          description: "Personal certificado por ANAC",
        },
        reports: {
          title: "Informes Detallados",
          description: "Reportes técnicos completos",
        },
      },
    },
    cta: {
      title: "¿Listo para llevar tu proyecto al siguiente nivel?",
      description: "Contactanos hoy y descubre cómo nuestras soluciones con drones pueden optimizar tus operaciones.",
      contact: "Contactar Ahora",
      quote: "Solicitar Cotización",
    },
    newsletter: {
      title: "Suscribite al newsletter",
      description: "Recibí las novedades del blog: normativa ANAC, casos de uso y tecnología de drones. Sin spam, una vez por semana como máximo.",
      placeholder: "Tu email",
      button: "Suscribirme",
      consent: "Acepto recibir emails de Sky Solutions y el tratamiento de mis datos según la Ley 25.326. Puedo darme de baja en cualquier momento desde el enlace de cada email. Este formulario está protegido por reCAPTCHA de Google.",
      success: {
        title: "¡Casi listo!",
        description: "Te enviamos un email para confirmar la suscripción. Revisá también la carpeta de spam.",
      },
      errors: {
        email: "Ingresá un email válido.",
        consent: "Para suscribirte tenés que aceptar recibir emails.",
        generic: "No pudimos registrar tu suscripción. Probá de nuevo en unos minutos.",
      },
    },
    footer: {
      description: "Soluciones profesionales con drones para empresas e instituciones en Argentina.",
      company: "Empresa",
      contact: "Contacto",
      privacy: "Política de Privacidad",
      rights: "Todos los derechos reservados.",
    },
    whatsapp: {
      label: "Enviar mensaje",
      ariaLabel: "Escribinos por WhatsApp a atención al cliente",
    },
    common: {
      learnMore: "Conocer Más",
    },
    scroll: {
      here: "scroll aquí",
      navigate: "para navegar",
    },
    interaction: {
      dragToRotate: "arrastra para rotar",
    },
    drone: {
      title: "Tecnología que trasciende límites",
      description: "Combinamos innovación, precisión y experiencia para llevar tus proyectos al siguiente nivel",
      features: {
        speed: {
          title: "Velocidad",
          description: "Respuesta rápida para proyectos urgentes"
        },
        precision: {
          title: "Precisión", 
          description: "Cada detalle cuenta en nuestro trabajo"
        },
        innovation: {
          title: "Innovación",
          description: "Soluciones creativas para desafíos únicos"
        }
      },
      cta: "Descubrir más"
    },
    blog: {
      title: "Blog Sky Solutions",
      description: "Insights, tendencias y casos de éxito en el mundo de los drones profesionales. Mantente actualizado con las últimas innovaciones del sector.",
      search: {
        placeholder: "Buscar artículos...",
        result: "Búsqueda"
      },
      categories: {
        all: "Todos",
        label: "Categoría"
      },
      featured: {
        title: "Artículo Destacado",
        filtered: "Resultado Destacado"
      },
      latest: {
        title: "Últimos Artículos"
      },
      highlights: {
        eyebrow: "Desde el blog",
        title: "Lo último en drones profesionales",
        subtitle: "Novedades regulatorias, casos y tendencias del sector. Desplazá para explorar.",
        viewAll: "Ver todas las notas",
        read: "Leer nota",
        scrollHint: "Desplazá"
      },
      results: {
        title: "Resultados",
        showing: "Mostrando",
        of: "de",
        articles: "artículos",
        total: "total",
        available: "disponibles",
        remaining: "restantes"
      },
      actions: {
        read: "Leer Artículo",
        readMore: "Leer más",
        loadMore: "Cargar más artículos"
      },
      empty: {
        title: "No hay artículos disponibles en este momento",
        description: "Pronto publicaremos contenido sobre drones y tecnología."
      },
      noResults: {
        title: "No se encontraron artículos para tu búsqueda",
        clear: "Limpiar filtros"
      },
      newsletter: {
        title: "Mantente Actualizado",
        description: "Suscríbete a nuestro newsletter y recibe los últimos artículos, casos de estudio y tendencias del sector directamente en tu email.",
        placeholder: "Tu email",
        subscribe: "Suscribirse"
      },
      post: {
        backToBlog: "Volver al Blog",
        readTime: "de lectura",
        share: "Compartir",
        tags: "Tags:",
        tableOfContents: "Contenido",
        aiDisclaimerTitle: "Sobre este artículo",
        aiDisclaimer:
          "Para escribir los artículos del blog usamos herramientas de inteligencia artificial que nos ayudan con la redacción y con la búsqueda de fuentes confiables. Contrastamos el contenido con las fuentes citadas en cada nota y priorizamos la normativa oficial. Es información general: no reemplaza nuestro asesoramiento profesional contratado y dedicado a cada caso, ni la consulta con la ANAC u otros organismos.",
        interested: "¿Interesado en",
        consultDescription: "Contáctanos para una consulta gratuita sobre cómo implementar estas tecnologías.",
        freeConsult: "Consulta Gratuita",
        relatedPosts: "Artículos Relacionados",
        readArticle: "Leer artículo"
      }
    },
    contact: {
      title: "Contacto",
      headerDescription: "Estamos aquí para ayudarte. Contáctanos para una consulta gratuita sobre nuestros servicios con drones.",
      info: {
        title: "Información de Contacto",
        email: {
          label: "Email",
          value: "info@skysolutions.com.ar"
        },
        phone: {
          label: "Teléfono",
          value: "+54 9 351 766-0102"
        },
        location: {
          label: "Ubicación", 
          value: "Sur de Córdoba, Argentina"
        }
      },
      form: {
        title: "Envíanos un Mensaje",
        description: "Completa el formulario y nos pondremos en contacto contigo pronto.",
        fields: {
          name: "Nombre completo",
          email: "Email",
          phone: "Teléfono",
          company: "Empresa",
          service: "Servicio de interés",
          message: "Mensaje",
          privacy: "Acepto la política de privacidad y autorizo el tratamiento de mis datos personales para responder a mi consulta."
        },
        placeholders: {
          name: "Tu nombre completo",
          email: "tu@email.com",
          phone: "+54 9 11 1234-5678",
          company: "Nombre de tu empresa",
          service: "Selecciona un servicio",
          message: "Cuéntanos sobre tu proyecto o consulta..."
        },
        validation: {
          required: "Por favor completa todos los campos obligatorios",
          email: "Por favor ingresa un email válido",
          privacy: "Debes aceptar la política de privacidad para continuar"
        },
        services: {
          agriculture: "Agricultura de Precisión",
          wind: "Inspecciones Eólicas",
          topography: "Relevamientos Topográficos",
          security: "Seguridad y Monitoreo",
          science: "Aplicaciones Científicas",
          custom: "Soluciones aéreas a medida",
          other: "Otro / Consulta General"
        },
        submit: {
          idle: "Enviar Mensaje",
          sending: "Enviando mensaje...",
          success: "¡Mensaje Enviado Exitosamente!",
          error: "Error al enviar el mensaje"
        },
        success: {
          title: "¡Mensaje Enviado Exitosamente!",
          description: "Gracias por contactarnos. Hemos recibido tu consulta y nos pondremos en contacto contigo pronto.",
          responseTime: "Tiempo de respuesta",
          responsePromise: "Nos pondremos en contacto contigo a la brevedad en días hábiles.",
          autoResponse: "También recibirás una confirmación automática en tu email.",
          actions: {
            sendAnother: "Enviar Otro Mensaje",
            viewBlog: "Ver Nuestro Blog"
          }
        },
        cta: {
          title: "¿Necesitas una respuesta inmediata?",
          description: "Para consultas urgentes o proyectos que requieren atención inmediata, no dudes en llamarnos directamente.",
          callNow: "Llamar Ahora",
          whatsapp: "WhatsApp"
        },
        security: {
          title: "Formulario Seguro",
          description: "Protección anti-spam avanzada y encriptación de datos. Tus consultas llegan directamente a nuestro equipo."
        },
        guarantee: {
          title: "Respuesta Garantizada",
          description: "Respondemos todos los mensajes en días hábiles. Para urgencias, llámanos directamente."
        },
        footer: "* Campos obligatorios. Te responderemos a la brevedad."
      }
    },
    notFound: {
      title: "Página no encontrada",
      description: "Lo sentimos, la página que buscas no existe o ha sido movida. Puede que el enlace esté roto o que hayas escrito mal la URL.",
      actions: {
        home: "Ir al Inicio",
        blog: "Ver Blog",
        back: "Volver atrás"
      },
      help: {
        title: "¿Qué puedes hacer?",
        description: "Aquí tienes algunas opciones para continuar navegando"
      },
      links: {
        services: {
          title: "Servicios",
          agriculture: "Agricultura de Precisión",
          wind: "Inspecciones Eólicas", 
          topography: "Relevamientos Topográficos",
          security: "Seguridad y Monitoreo"
        },
        info: {
          title: "Información",
          about: "Nosotros",
          blog: "Blog",
          contact: "Contacto",
          home: "Página Principal"
        }
      },
      contact: {
        help: "¿Necesitas ayuda? Contáctanos directamente:"
      }
    },
    aboutPage: {
      header: {
        title: "Sobre Nosotros",
        subtitle: "Innovación y precisión al servicio de tus proyectos"
      },
      image: {
        alt: "Piloto de Sky Solutions operando un drone junto a la camioneta en el campo"
      },
      whoWeAre: {
        title: "Quiénes Somos",
        content: "Somos una empresa joven radicada en el sur de Córdoba, Argentina, con el objetivo de ofrecer servicios profesionales y de calidad en el sector de tecnología de drones. Nos certificamos ante ANAC y cumplimos con todas las normativas necesarias para operar con drones en República Argentina y Latinoamérica, siguiendo las regulaciones vigentes."
      },
      leadership: {
        title: "Quién lidera el equipo",
        role: "Fundador · Piloto RPA certificado ANAC · Responsable operacional",
        content: "Sky Solutions es un equipo liderado por Patricio Pantaleo, piloto de RPA certificado por ANAC y responsable operacional de la empresa. Cada proyecto cuenta con su supervisión directa, desde la planificación hasta la entrega de los datos.",
        bio: "Patricio se formó en Humanidades en Río Cuarto (Córdoba) y completó posgrados en España en gestión de archivos, metadatos e inteligencia artificial. Esa combinación de mirada humanística y dominio técnico de la información marcó su recorrido: impulsó proyectos de distinta índole orientados al desarrollo regional y se especializó en datos y comunicación científica, trabajando junto a universidades, repositorios y editoriales de Latinoamérica y España.\n\nComo director de Paideia Publishing Services, LLC, sponsor de Crossref para Latinoamérica y España, acompañó la gestión de metadatos científicos en más de 100 proyectos, ayudando a que la producción académica de la región sea más visible, citable e interoperable. También coordinó la creación de LatArXiv, repositorio de preprints para la difusión temprana de investigaciones latinoamericanas.\n\nHoy dirige Sky Solutions, donde aplica esa experiencia al trabajo aéreo: cada vuelo se planifica en función de la información que el cliente necesita, con el objetivo de entregar datos confiables, bien documentados y útiles para tomar decisiones.",
        cta: "Ver habilitación y servicios de compliance"
      },
      specialization: {
        title: "Nuestra Especialización",
        imageAlt: "Piloto operando el radiocontrol de un drone durante un relevamiento a campo",
        paragraph1: "Nos especializamos en el manejo de datos relevados por drones, ofreciendo business intelligence e interpretación de datos para optimizar recursos y ampliar márgenes de utilidad. Transformamos información aérea en decisiones estratégicas para tu proyecto.",
        paragraph2: "Nuestra especialización radica en relevamiento y manejo de datos científicos, arqueológicos, geológicos y geográficos. Sin embargo, también en nuestro abanico de servicios ponemos toda nuestra experiencia a disposición del relevamiento e interpretación de datos en sectores como industria, eólico, agropecuario, entre otros."
      },
      certifications: {
        title: "Certificaciones y Cumplimiento",
        anac: {
          title: "Certificación ANAC",
          description: "Operadores certificados por la Administración Nacional de Aviación Civil de Argentina."
        },
        regulations: {
          title: "Normativas Vigentes",
          description: "Cumplimiento total de regulaciones argentinas y latinoamericanas para operaciones con drones."
        }
      }
    },
    custom: {
      hero: {
        badge: "Proyectos especiales · Empresas e instituciones",
        title: "Soluciones aéreas a medida para tu organización",
        description:
          "Partimos de tu necesidad, no del drone. Analizamos el problema, diseñamos la solución y nos encargamos de la logística y la implementación, ya sea con nuestra flota o con los equipos de tu empresa o institución.",
        cta: {
          primary: "Contanos tu proyecto",
          secondary: "Ver qué incluye",
        },
        imageAlt: "Drone operando en un proyecto de infraestructura aérea a medida",
      },
      positioning: {
        headline: "Cada organización tiene un problema distinto. La solución también debería serlo.",
        subheadline:
          "Hay necesidades que no encajan en un servicio estándar. Ahí es donde diseñamos una operación aérea a la medida: qué volar, cómo, cuándo, con qué equipos y quién lo opera.",
      },
      services: {
        title: "¿Qué incluye?",
        description:
          "Acompañamos el proyecto de punta a punta, o solo en las etapas que necesites.",
        items: {
          assessment: {
            title: "Análisis de necesidades y factibilidad",
            description:
              "Relevamos el problema, el entorno operativo y las restricciones (técnicas, regulatorias y de espacio aéreo) para determinar si un drone es la herramienta adecuada y cómo aprovecharlo.",
          },
          design: {
            title: "Diseño de la solución",
            description:
              "Definimos el tipo de aeronave, sensores, frecuencia de vuelo, perfiles de misión y entregables. Una arquitectura operativa pensada para tus objetivos reales.",
          },
          logistics: {
            title: "Logística operativa",
            description:
              "Planificamos traslados, bases de operación, energía, ventanas meteorológicas, permisos y coordinación en sitio, para que la operación funcione sin fricciones.",
          },
          implementation: {
            title: "Implementación y puesta en marcha",
            description:
              "Ejecutamos las primeras misiones, ajustamos procedimientos y dejamos la operación funcionando, con documentación y protocolos claros.",
          },
          training: {
            title: "Capacitación de equipos",
            description:
              "Si la solución se opera con personal propio, entrenamos a tu equipo en procedimientos, seguridad operacional y uso de los datos obtenidos.",
          },
          data: {
            title: "Integración de datos",
            description:
              "Procesamos la información capturada y la integramos a tus sistemas y flujos de trabajo, para que los datos se conviertan en decisiones.",
          },
        },
      },
      models: {
        title: "Dos formas de trabajar",
        description: "Nos adaptamos a los recursos que ya tenés.",
        own: {
          title: "Con nuestra flota",
          description:
            "Aportamos aeronaves, sensores, pilotos certificados y la estructura operativa. Vos te enfocás en el resultado.",
          points: [
            "Equipos y sensores según el proyecto",
            "Pilotos certificados ANAC",
            "Operación encuadrada en la normativa vigente",
            "Sin inversión inicial en equipamiento",
          ],
        },
        client: {
          title: "Con tus drones",
          description:
            "Tu empresa o institución ya cuenta con equipos. Diseñamos e implementamos la operación sobre tu infraestructura existente.",
          points: [
            "Evaluación de tus equipos y su aptitud para la misión",
            "Procedimientos y protocolos a medida",
            "Capacitación de tu personal",
            "Acompañamiento hasta que la operación sea autónoma",
          ],
        },
      },
      useCases: {
        title: "¿Dónde puede aplicarse?",
        description:
          "Algunos ejemplos de necesidades en las que un drone puede formar parte de la solución.",
        items: [
          "Monitoreo periódico de obras, predios o infraestructura dispersa",
          "Programas de inspección para organismos públicos y municipios",
          "Apoyo aéreo a proyectos de investigación y extensión",
          "Relevamiento y control en emergencias o eventos climáticos",
          "Transporte o asistencia en zonas de difícil acceso",
          "Pruebas piloto antes de incorporar drones a tu organización",
        ],
      },
      process: {
        title: "Cómo trabajamos",
        description: "Un proceso iterativo, con foco en que la solución funcione en el terreno.",
        steps: {
          discovery: {
            title: "Entendemos la necesidad",
            description: "Conversamos con tu equipo para entender el problema, el contexto y qué resultado esperás.",
          },
          design: {
            title: "Diseñamos la propuesta",
            description: "Definimos la solución técnica, la logística, los recursos necesarios y los tiempos.",
          },
          pilot: {
            title: "Implementamos",
            description: "Ponemos en marcha la operación, ya sea con nuestra flota o con tus equipos, y ajustamos sobre la marcha.",
          },
          scale: {
            title: "Acompañamos y escalamos",
            description: "Evaluamos resultados, optimizamos y te acompañamos a sostener o ampliar la operación.",
          },
        },
      },
      cta: {
        title: "¿Tenés un desafío en mente?",
        description:
          "Contanos qué necesitás resolver y evaluamos juntos cómo un drone puede ser parte de la solución.",
        primary: "Contanos tu proyecto",
      },
    },
    compliance: {
      hero: {
        badge: "Servicios B2B · Para operadores RPA",
        title: "Profesionalización operacional para tu empresa de drones",
        description:
          "Acompañamos a operadores y empresas que ya trabajan con drones en el camino hacia la certificación completa: MOE, CERPA/RPAS, registros provinciales y piloto certificado disponible. Tu negocio, con respaldo normativo real.",
        cta: {
          primary: "Consulta sin cargo",
          secondary: "Ver servicios",
        },
        imageAlt: "Operador profesional de drones revisando documentación de compliance aeronáutico",
      },
      positioning: {
        headline:
          "Aliados a tu crecimiento. Somos el respaldo que potencia tu operación.",
        subheadline:
          "Muchos operadores tienen el equipo, el cliente y la experiencia de vuelo. Lo que falta es el marco regulatorio que los habilita a escalar con seguridad jurídica. Ahí es donde entramos nosotros.",
      },
      services: {
        title: "¿Qué podemos hacer por tu empresa?",
        description:
          "Servicios modulares que se adaptan a lo que necesitás: podés contratar uno solo o el paquete completo según el estado actual de tu operación.",
        items: {
          audit: {
            title: "Diagnóstico de compliance",
            description:
              "Analizamos el estado regulatorio actual de tu operación: habilitaciones ANAC vigentes, registros faltantes, brechas respecto a las RAAC 100, 101 y 102 (Resoluciones 550/2025 y 904/2026) y normativas provinciales. Resultado: un informe claro con el camino a seguir.",
          },
          moe: {
            title: "Redacción de MOE y SGR",
            description:
              "Elaboramos el Manual de Operaciones del Explotador (MOE) y el Sistema de Gestión de Riesgo (SGR) requeridos por ANAC para la categoría específica y el CERPA/RPAS. Documentación técnica completa, adaptada a tus operaciones reales.",
          },
          ceta: {
            title: "Gestión del CERPA/RPAS",
            description:
              "Gestionamos el Certificado de Explotador de RPA/RPAS (CERPA/RPAS, tramitado como CE-RPA) ante ANAC bajo el marco vigente de la Resolución 904/2026. Nos encargamos de la tramitación completa: documentación, presentación y seguimiento hasta la aprobación.",
          },
          pilot: {
            title: "Piloto certificado disponible",
            description:
              "¿Tenés el equipo y el cliente pero no el piloto habilitado por ANAC? Ponemos a disposición un piloto certificado por misión o contrato. Ideal para empresas que necesitan acreditar piloto certificado ante sus clientes corporativos.",
          },
          registry: {
            title: "Inscripciones en registros provinciales",
            description:
              "Gestionamos la inscripción en registros provinciales específicos, como la subcategoría RPA del Registro de Aplicadores Aéreos de Córdoba (Ministerio de Bioagroindustria), requerida para operaciones de aplicación fitosanitaria.",
          },
          renewals: {
            title: "Renovaciones y actualizaciones normativas",
            description:
              "Seguimiento de vencimientos de habilitaciones, CMA, registros y documentación. Te avisamos antes de que expire algo y gestionamos la renovación para que tu operación nunca quede fuera de compliance.",
          },
        },
      },
      clients: {
        title: "¿Tu empresa se identifica?",
        description:
          "Trabajamos con distintos perfiles de operadores. Si alguno de estos escenarios te resulta familiar, podemos ayudarte.",
        profiles: {
          agro: {
            title: "Empresas agropecuarias con drones",
            description:
              "Contratistas o productores que incorporaron drones a su operación pero no completaron el circuito regulatorio.",
            needs: [
              "Operan sin CERPA/RPAS vigente",
              "Necesitan inscripción provincial para aplicaciones",
              "Quieren facturar servicios a terceros legalmente",
              "Requieren Operario de Fitosanitarios acreditado",
            ],
          },
          inspection: {
            title: "Prestadores de inspecciones o relevamientos",
            description:
              "Empresas de topografía, inspección industrial o energías renovables que sumaron drones a su portfolio.",
            needs: [
              "Clientes corporativos exigen piloto certificado ANAC",
              "Necesitan MOE para operar en categoría específica",
              "Quieren respaldo documental ante licitaciones",
              "Requieren figura de explotador habilitado",
            ],
          },
          media: {
            title: "Productoras y operadores audiovisuales",
            description:
              "Productoras o freelancers que usan drones para audiovisual comercial y necesitan regularizar para trabajar con marcas o en eventos.",
            needs: [
              "Contratos con marcas exigen habilitación formal",
              "Operaciones en zonas urbanas o restringidas",
              "Necesitan seguro aeronáutico coherente con el marco",
              "Quieren operar con tranquilidad legal",
            ],
          },
        },
      },
      process: {
        title: "Cómo trabajamos",
        description:
          "Un proceso claro, sin vueltas, con foco en que tu operación quede habilitada en el menor tiempo posible.",
        steps: {
          diagnosis: {
            title: "Diagnóstico inicial",
            description:
              "Relevamos el estado actual de tu empresa: equipos, habilitaciones, tipo de operaciones y clientes objetivo.",
          },
          planning: {
            title: "Plan de regularización",
            description:
              "Definimos qué trámites necesitás, en qué orden y con qué tiempos, según tus prioridades de negocio.",
          },
          execution: {
            title: "Ejecución",
            description:
              "Redactamos la documentación, gestionamos los trámites y coordinamos cada paso ante ANAC y las autoridades provinciales.",
          },
          followup: {
            title: "Acompañamiento continuo",
            description:
              "Una vez habilitado, seguimos disponibles para actualizaciones normativas, renovaciones y consultas operacionales.",
          },
        },
      },
      pilot: {
        title: "Piloto responsable verificable",
        role: "Piloto RPA certificado ANAC · Responsable operacional de Sky Solutions",
        badge: {
          anac: "Certificado ANAC",
          cma: "CMA vigente",
          license: "Licencia de piloto",
        },
        verify: {
          label: "Verificá la habilitación en tiempo real en el portal oficial de ANAC",
          cta: "Verificar en ANAC",
        },
        disclaimer:
          "La verificación abre el portal público de consultas de ANAC. La información mostrada es la habilitación oficial vigente al momento de la consulta.",
      },
      cta: {
        title: "¿Empezamos?",
        description:
          "Una consulta inicial sin cargo para entender tu situación y decirte exactamente qué necesitás. Sin compromisos.",
        primary: "Consulta sin cargo",
        secondary: "Escribinos por WhatsApp",
      },
    },
  },
  en: {
    nav: {
      home: "Home",
      services: "Services",
      about: "About",
      blog: "Blog",
      contact: "Contact",
    },
    hero: {
      slogan: "Data-driven precision",
      description:
        "Professional drone solutions for agriculture, inspections, surveying and more. Cutting-edge technology at your company's service.",
      cta: {
        primary: "Request Quote",
        secondary: "View Services",
      },
      model3D: {
        enable: "enable 3D model",
        close: "close 3D model"
      }
    },
    services: {
      title: "Our Services",
      description: "We offer specialized drone solutions for different industrial sectors",
      imageAlt: "Drone aerial view of a town surrounded by farmland",
      imageCaption: "Aerial image captured by Sky Solutions",
      agriculture: {
        title: "Agriculture",
        description: "Crop monitoring, soil analysis and agricultural resource optimization",
      },
      livestock: {
        title: "Livestock",
        description: "Livestock supervision, pasture control and livestock farm management",
      },
      wind: {
        title: "Wind Turbine Inspections",
        description: "Wind turbine inspection and maintenance with advanced technology",
      },
      science: {
        title: "Scientific Applications",
        description: "Scientific research and data collection for academic projects",
      },
      topography: {
        title: "Topographic Surveys",
        description: "Precise mapping and 3D modeling for construction and engineering projects",
      },
      security: {
        title: "Security & Monitoring",
        description: "Perimeter surveillance and critical facility monitoring",
      },
      custom: {
        badge: "Special projects · Companies & institutions",
        title: "Custom Aerial Solutions",
        description: "Facing a challenge where a drone could make the difference? We design and implement aerial infrastructure solutions tailored to your organization: logistics, operations and deployment, with our fleet or with your own equipment.",
      },
      compliance: {
        badge: "B2B Services · For RPA Operators",
        title: "UAS Compliance Services",
        description: "Do you operate drones but lack full regulatory compliance? MOE, CERPA/RPAS, provincial registries and a certified pilot available. Your operation, with real regulatory backing.",
      },
    },
    stats: {
      certificacion: "Certified by ANAC",
      datos: "Cloud storage",
      procesamiento: "Data processing for your performance",
      conexion: "Rural connection with Starlink",
    },
    about: {
      title: "Why choose Sky Solutions",
      description:
        "We are leaders in professional drone services in Argentina. Our team combines technical expertise with cutting-edge technology to deliver precise and reliable results.",
      ai: "AI-Powered Processing",
      certification: "ANAC Certification",
      support: "Technical Support",
      imageAlt: "Sky Solutions drone flying over a field in southern Córdoba",
      features: {
        equipment: {
          title: "Latest Generation Equipment",
          description: "Professional drones with advanced sensors",
        },
        ai: {
          title: "AI Analysis",
          description: "Intelligent data processing",
        },
        certified: {
          title: "Certified Pilots",
          description: "ANAC certified personnel",
        },
        reports: {
          title: "Detailed Reports",
          description: "Complete technical reports",
        },
      },
    },
    cta: {
      title: "Ready to take your project to the next level?",
      description: "Contact us today and discover how our drone solutions can optimize your operations.",
      contact: "Contact Now",
      quote: "Request Quote",
    },
    newsletter: {
      title: "Subscribe to our newsletter",
      description: "Get the latest from our blog: ANAC regulations, use cases and drone technology. No spam, at most once a week.",
      placeholder: "Your email",
      button: "Subscribe",
      consent: "I agree to receive emails from Sky Solutions and to the processing of my data under Argentine Law 25,326. I can unsubscribe at any time using the link in each email. This form is protected by Google reCAPTCHA.",
      success: {
        title: "Almost done!",
        description: "We sent you an email to confirm your subscription. Please check your spam folder too.",
      },
      errors: {
        email: "Please enter a valid email.",
        consent: "You need to agree to receive emails to subscribe.",
        generic: "We couldn't register your subscription. Please try again in a few minutes.",
      },
    },
    footer: {
      description: "Professional drone solutions for companies and institutions in Argentina.",
      company: "Company",
      contact: "Contact",
      privacy: "Privacy Policy",
      rights: "All rights reserved.",
    },
    whatsapp: {
      label: "Send a message",
      ariaLabel: "Message our customer service on WhatsApp",
    },
    common: {
      learnMore: "Learn More",
    },
    scroll: {
      here: "scroll here",
      navigate: "to navigate",
    },
    interaction: {
      dragToRotate: "drag to rotate",
    },
    drone: {
      title: "Technology that transcends limits",
      description: "We combine innovation, precision and experience to take your projects to the next level",
      features: {
        speed: {
          title: "Speed",
          description: "Fast response for urgent projects"
        },
        precision: {
          title: "Precision",
          description: "Every detail matters in our work"
        },
        innovation: {
          title: "Innovation", 
          description: "Creative solutions for unique challenges"
        }
      },
      cta: "Discover more"
    },
    blog: {
      title: "Sky Solutions Blog",
      description: "Insights, trends and success stories in the world of professional drones. Stay updated with the latest innovations in the sector.",
      search: {
        placeholder: "Search articles...",
        result: "Search"
      },
      categories: {
        all: "All",
        label: "Category"
      },
      featured: {
        title: "Featured Article",
        filtered: "Featured Result"
      },
      latest: {
        title: "Latest Articles"
      },
      highlights: {
        eyebrow: "From the blog",
        title: "The latest in professional drones",
        subtitle: "Regulatory updates, case studies and industry trends. Scroll to explore.",
        viewAll: "View all posts",
        read: "Read post",
        scrollHint: "Scroll"
      },
      results: {
        title: "Results",
        showing: "Showing",
        of: "of",
        articles: "articles",
        total: "total",
        available: "available",
        remaining: "remaining"
      },
      actions: {
        read: "Read Article",
        readMore: "Read more",
        loadMore: "Load more articles"
      },
      empty: {
        title: "No articles available at the moment",
        description: "We will soon publish content about drones and technology."
      },
      noResults: {
        title: "No articles found for your search",
        clear: "Clear filters"
      },
      newsletter: {
        title: "Stay Updated",
        description: "Subscribe to our newsletter and receive the latest articles, case studies and industry trends directly in your email.",
        placeholder: "Your email",
        subscribe: "Subscribe"
      },
      post: {
        backToBlog: "Back to Blog",
        readTime: "read",
        share: "Share",
        tags: "Tags:",
        tableOfContents: "Contents",
        aiDisclaimerTitle: "About this article",
        aiDisclaimer:
          "We use artificial intelligence tools to help us write blog articles and find reliable sources. We check the content against the sources cited in each article and prioritize official regulations. This is general information and does not replace our dedicated, contracted professional advice for each case, or consultation with ANAC or other authorities.",
        interested: "Interested in",
        consultDescription: "Contact us for a free consultation on how to implement these technologies.",
        freeConsult: "Free Consultation",
        relatedPosts: "Related Articles",
        readArticle: "Read article"
      }
    },
    contact: {
      title: "Contact",
      headerDescription: "We're here to help you. Contact us for a free consultation about our drone services.",
      info: {
        title: "Contact Information",
        email: {
          label: "Email",
          value: "info@skysolutions.com.ar"
        },
        phone: {
          label: "Phone",
          value: "+54 9 351 766-0102"
        },
        location: {
          label: "Location",
          value: "South of Córdoba, Argentina"
        }
      },
      form: {
        title: "Send us a Message",
        description: "Complete the form and we will get in touch with you soon.",
        fields: {
          name: "Full name",
          email: "Email",
          phone: "Phone",
          company: "Company",
          service: "Service of interest",
          message: "Message",
          privacy: "I accept the privacy policy and authorize the processing of my personal data to respond to my inquiry."
        },
        placeholders: {
          name: "Your full name",
          email: "your@email.com",
          phone: "+54 9 11 1234-5678",
          company: "Your company name",
          service: "Select a service",
          message: "Tell us about your project or inquiry..."
        },
        validation: {
          required: "Please complete all required fields",
          email: "Please enter a valid email",
          privacy: "You must accept the privacy policy to continue"
        },
        services: {
          agriculture: "Precision Agriculture",
          wind: "Wind Turbine Inspections",
          topography: "Topographic Surveys",
          security: "Security & Monitoring",
          science: "Scientific Applications",
          custom: "Custom Aerial Solutions",
          other: "Other / General Inquiry"
        },
        submit: {
          idle: "Send Message",
          sending: "Sending message...",
          success: "Message Sent Successfully!",
          error: "Error sending message"
        },
        success: {
          title: "Message Sent Successfully!",
          description: "Thank you for contacting us. We have received your inquiry and will get in touch with you soon.",
          responseTime: "Response time",
          responsePromise: "We will get in touch with you shortly on business days.",
          autoResponse: "You will also receive an automatic confirmation in your email.",
          actions: {
            sendAnother: "Send Another Message",
            viewBlog: "View Our Blog"
          }
        },
        cta: {
          title: "Need an immediate response?",
          description: "For urgent inquiries or projects that require immediate attention, don't hesitate to call us directly.",
          callNow: "Call Now",
          whatsapp: "WhatsApp"
        },
        security: {
          title: "Secure Form",
          description: "Advanced anti-spam protection and data encryption. Your inquiries reach our team directly."
        },
        guarantee: {
          title: "Response Guaranteed",
          description: "We respond to all messages on business days. For emergencies, call us directly."
        },
        footer: "* Required fields. We will respond shortly."
      }
    },
    notFound: {
      title: "Page not found",
      description: "Sorry, the page you are looking for doesn't exist or has been moved. The link might be broken or you may have typed the URL incorrectly.",
      actions: {
        home: "Go Home",
        blog: "View Blog",
        back: "Go Back"
      },
      help: {
        title: "What can you do?",
        description: "Here are some options to continue browsing"
      },
      links: {
        services: {
          title: "Services",
          agriculture: "Precision Agriculture",
          wind: "Wind Turbine Inspections",
          topography: "Topographic Surveys", 
          security: "Security & Monitoring"
        },
        info: {
          title: "Information",
          about: "About",
          blog: "Blog",
          contact: "Contact",
          home: "Home Page"
        }
      },
      contact: {
        help: "Need help? Contact us directly:"
      }
    },
    aboutPage: {
      header: {
        title: "About Us",
        subtitle: "Innovation and precision at the service of your projects"
      },
      image: {
        alt: "Sky Solutions pilot operating a drone next to the pickup truck in the field"
      },
      whoWeAre: {
        title: "Who We Are",
        content: "We are a young company based in southern Córdoba, Argentina, with the goal of offering professional and quality services in the drone technology sector. We are certified by ANAC and comply with all necessary regulations to operate drones in the Argentine Republic and Latin America, following current regulations."
      },
      leadership: {
        title: "Who leads the team",
        role: "Founder · ANAC-certified RPA pilot · Head of operations",
        content: "Sky Solutions is a team led by Patricio Pantaleo, an ANAC-certified RPA pilot and the company's head of operations. Patricio directly supervises every project, from planning to data delivery.",
        bio: "Patricio trained in the Humanities in Río Cuarto (Córdoba, Argentina) and completed postgraduate studies in Spain in archive management, metadata and artificial intelligence. That blend of a humanistic perspective and technical command of information has shaped his path: he has driven a range of projects aimed at regional development and specialized in data and science communication, working with universities, repositories and publishers across Latin America and Spain.\n\nAs director of Paideia Publishing Services, LLC, a Crossref sponsor for Latin America and Spain, he has supported scholarly metadata management in more than 100 projects, helping make the region's research more visible, citable and interoperable. He also coordinated the creation of LatArXiv, a preprint repository for the early dissemination of Latin American research.\n\nToday he heads Sky Solutions, where he brings that experience to aerial work: every flight is planned around the information the client needs, with the goal of delivering reliable, well-documented data that supports decision-making.",
        cta: "See certification and compliance services"
      },
      specialization: {
        title: "Our Specialization",
        imageAlt: "Pilot operating a drone remote controller during a field survey",
        paragraph1: "We specialize in managing data collected by drones, offering business intelligence and data interpretation to optimize resources and expand profit margins. We transform aerial information into strategic decisions for your project.",
        paragraph2: "Our specialization lies in surveying and managing scientific, archaeological, geological and geographic data. However, in our range of services we put all our experience at the disposal of data collection and interpretation in sectors such as industry, wind energy, agriculture, among others."
      },
      certifications: {
        title: "Certifications and Compliance",
        anac: {
          title: "ANAC Certification",
          description: "Operators certified by the National Civil Aviation Administration of Argentina."
        },
        regulations: {
          title: "Current Regulations",
          description: "Full compliance with Argentine and Latin American regulations for drone operations."
        }
      }
    },
    custom: {
      hero: {
        badge: "Special projects · Companies & institutions",
        title: "Custom aerial solutions for your organization",
        description:
          "We start from your need, not the drone. We analyze the problem, design the solution and handle logistics and implementation, whether with our fleet or with your company's or institution's own equipment.",
        cta: {
          primary: "Tell us about your project",
          secondary: "See what's included",
        },
        imageAlt: "Drone operating in a custom aerial infrastructure project",
      },
      positioning: {
        headline: "Every organization has a different problem. The solution should be different too.",
        subheadline:
          "Some needs don't fit a standard service. That's where we design a tailored aerial operation: what to fly, how, when, with which equipment and who operates it.",
      },
      services: {
        title: "What's included?",
        description: "We support the project end to end, or only in the stages you need.",
        items: {
          assessment: {
            title: "Needs and feasibility analysis",
            description:
              "We assess the problem, the operating environment and the constraints (technical, regulatory and airspace) to determine whether a drone is the right tool and how to make the most of it.",
          },
          design: {
            title: "Solution design",
            description:
              "We define the aircraft type, sensors, flight frequency, mission profiles and deliverables. An operational architecture built around your real goals.",
          },
          logistics: {
            title: "Operational logistics",
            description:
              "We plan transport, operating bases, power, weather windows, permits and on-site coordination so the operation runs smoothly.",
          },
          implementation: {
            title: "Implementation and deployment",
            description:
              "We run the first missions, fine-tune procedures and leave the operation up and running, with clear documentation and protocols.",
          },
          training: {
            title: "Team training",
            description:
              "If the solution is run by your own staff, we train your team in procedures, operational safety and use of the collected data.",
          },
          data: {
            title: "Data integration",
            description:
              "We process the captured information and integrate it into your systems and workflows, turning data into decisions.",
          },
        },
      },
      models: {
        title: "Two ways to work together",
        description: "We adapt to the resources you already have.",
        own: {
          title: "With our fleet",
          description:
            "We provide aircraft, sensors, certified pilots and the operational structure. You focus on the outcome.",
          points: [
            "Equipment and sensors suited to the project",
            "ANAC-certified pilots",
            "Operations within current regulations",
            "No upfront equipment investment",
          ],
        },
        client: {
          title: "With your drones",
          description:
            "Your company or institution already has equipment. We design and implement the operation on top of your existing infrastructure.",
          points: [
            "Assessment of your equipment and its fitness for the mission",
            "Tailored procedures and protocols",
            "Training for your staff",
            "Support until the operation runs on its own",
          ],
        },
      },
      useCases: {
        title: "Where can it be applied?",
        description: "Some examples of needs where a drone can be part of the solution.",
        items: [
          "Periodic monitoring of construction sites, properties or dispersed infrastructure",
          "Inspection programs for public agencies and municipalities",
          "Aerial support for research and outreach projects",
          "Surveying and control during emergencies or weather events",
          "Transport or assistance in hard-to-reach areas",
          "Pilot tests before bringing drones into your organization",
        ],
      },
      process: {
        title: "How we work",
        description: "An iterative process focused on making the solution work in the field.",
        steps: {
          discovery: {
            title: "We understand the need",
            description: "We talk with your team to understand the problem, the context and the expected outcome.",
          },
          design: {
            title: "We design the proposal",
            description: "We define the technical solution, logistics, required resources and timelines.",
          },
          pilot: {
            title: "We implement",
            description: "We launch the operation, with our fleet or your equipment, and adjust along the way.",
          },
          scale: {
            title: "We support and scale",
            description: "We evaluate results, optimize and help you sustain or expand the operation.",
          },
        },
      },
      cta: {
        title: "Have a challenge in mind?",
        description:
          "Tell us what you need to solve and we'll assess together how a drone can be part of the solution.",
        primary: "Tell us about your project",
      },
    },
    compliance: {
      hero: {
        badge: "B2B Services · For RPA Operators",
        title: "Operational professionalization for your drone company",
        description:
          "We support operators and companies that already work with drones on the path to full certification: MOE, CERPA/RPAS, provincial registries and a certified pilot available. Your business, with real regulatory backing.",
        cta: {
          primary: "Free consultation",
          secondary: "View services",
        },
        imageAlt: "Professional drone operator reviewing aeronautical compliance documentation",
      },
      positioning: {
        headline: "Partners in your growth. We are the backbone that powers your operation.",
        subheadline:
          "Many operators have the equipment, the client and the flight experience. What's missing is the regulatory framework that allows them to scale with legal certainty. That's where we come in.",
      },
      services: {
        title: "What can we do for your company?",
        description:
          "Modular services that adapt to your needs: you can hire just one or the full package depending on the current state of your operation.",
        items: {
          audit: {
            title: "Compliance diagnosis",
            description:
              "We analyze the current regulatory status of your operation: active ANAC authorizations, missing registrations, gaps with RAAC Parts 100, 101 and 102 (Resolutions 550/2025 and 904/2026) and provincial regulations. Result: a clear report with the path forward.",
          },
          moe: {
            title: "MOE and SGR drafting",
            description:
              "We prepare the Operator's Operations Manual (MOE) and the Risk Management System (SGR) required by ANAC for the specific category and the CERPA/RPAS. Complete technical documentation, tailored to your actual operations.",
          },
          ceta: {
            title: "CERPA/RPAS management",
            description:
              "We manage the RPA/RPAS Operator Certificate (CERPA/RPAS, filed as CE-RPA) with ANAC under the current framework of Resolution 904/2026. We handle the full process: documentation, submission and follow-up through to approval.",
          },
          pilot: {
            title: "Certified pilot available",
            description:
              "Do you have the equipment and the client but not an ANAC-licensed pilot? We provide a certified pilot per mission or contract. Ideal for companies that need to certify a licensed pilot to their corporate clients.",
          },
          registry: {
            title: "Provincial registry enrollments",
            description:
              "We manage enrollment in specific provincial registries, such as the RPA subcategory of Córdoba's Aerial Applicators Registry (Ministry of Bioindustry), required for phytosanitary application operations.",
          },
          renewals: {
            title: "Renewals and regulatory updates",
            description:
              "We track expiration dates for authorizations, CMA, registrations and documentation. We alert you before anything lapses and manage the renewal so your operation stays fully compliant.",
          },
        },
      },
      clients: {
        title: "Does your company fit?",
        description:
          "We work with different operator profiles. If any of these scenarios sound familiar, we can help.",
        profiles: {
          agro: {
            title: "Agricultural companies with drones",
            description:
              "Contractors or producers who incorporated drones into their operation but have not completed the regulatory process.",
            needs: [
              "Operating without a valid CERPA/RPAS",
              "Need provincial registration for applications",
              "Want to legally invoice services to third parties",
              "Require an accredited Phytosanitary Operator",
            ],
          },
          inspection: {
            title: "Inspection or survey providers",
            description:
              "Topography, industrial inspection or renewable energy companies that added drones to their portfolio.",
            needs: [
              "Corporate clients require ANAC-certified pilot",
              "Need MOE to operate in specific category",
              "Want documentary backing for tenders",
              "Require a licensed operator figure",
            ],
          },
          media: {
            title: "Production companies and audiovisual operators",
            description:
              "Production companies or freelancers who use drones for commercial audiovisual work and need to regularize to work with brands or at events.",
            needs: [
              "Brand contracts require formal authorization",
              "Operations in urban or restricted areas",
              "Need aeronautical insurance consistent with the framework",
              "Want to operate with legal peace of mind",
            ],
          },
        },
      },
      process: {
        title: "How we work",
        description:
          "A clear, straightforward process focused on getting your operation authorized in the shortest possible time.",
        steps: {
          diagnosis: {
            title: "Initial diagnosis",
            description:
              "We assess the current state of your company: equipment, authorizations, type of operations and target clients.",
          },
          planning: {
            title: "Regularization plan",
            description:
              "We define which procedures you need, in what order and with what timelines, according to your business priorities.",
          },
          execution: {
            title: "Execution",
            description:
              "We draft the documentation, manage the procedures and coordinate each step with ANAC and provincial authorities.",
          },
          followup: {
            title: "Ongoing support",
            description:
              "Once authorized, we remain available for regulatory updates, renewals and operational queries.",
          },
        },
      },
      pilot: {
        title: "Verifiable responsible pilot",
        role: "ANAC certified RPA pilot · Sky Solutions operational officer",
        badge: {
          anac: "ANAC Certified",
          cma: "Valid CMA",
          license: "Pilot license",
        },
        verify: {
          label: "Verify the authorization in real time on the official ANAC portal",
          cta: "Verify at ANAC",
        },
        disclaimer:
          "Verification opens the ANAC public inquiry portal. The information shown is the official authorization valid at the time of consultation.",
      },
      cta: {
        title: "Shall we get started?",
        description:
          "A free initial consultation to understand your situation and tell you exactly what you need. No strings attached.",
        primary: "Free consultation",
        secondary: "Message us on WhatsApp",
      },
    },
  },
}

export function useTranslations() {
  const { language } = useLanguage()

  const t = (key: string) => {
    const keys = key.split(".")
    let value: any = translations[language]

    for (const k of keys) {
      value = value?.[k]
    }

    return value || key
  }

  return { t, language }
}