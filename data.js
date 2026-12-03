/* ==========================================================================
   LUMENA — Datos del Prototipo y Contenidos en Lenguaje Cercano
   ========================================================================== */

window.LumenaData = {
  screens: [
    { id: "inicio", number: 1, title: "Inicio", short: "Inicio" },
    { id: "registro", number: 2, title: "Registro e inicio de sesión", short: "Cuenta" },
    { id: "evaluacion", number: 3, title: "Evaluación inicial", short: "Evaluación" },
    { id: "servicios", number: 4, title: "Servicios y profesionales", short: "Servicios" },
    { id: "reserva", number: 5, title: "Reserva de cita", short: "Reserva" },
    { id: "plan", number: 6, title: "Mi plan de bienestar", short: "Mi plan" },
    { id: "seguimiento", number: 7, title: "Seguimiento", short: "Seguimiento" },
    { id: "talleres", number: 8, title: "Talleres y comunidad", short: "Talleres" },
    { id: "membresias", number: 9, title: "Membresías", short: "Membresías" },
    { id: "ayuda", number: 10, title: "Ayuda y contacto", short: "Ayuda" }
  ],

  consultationReasons: [
    {
      id: "estres",
      emoji: "🌿",
      title: "Estrés o sobrecarga diaria",
      desc: "Cansancio mental, exigencia laboral o académica."
    },
    {
      id: "ansiedad",
      emoji: "🌊",
      title: "Preocupación o inquietud constante",
      desc: "Dificultad para desconectar o descansar con calma."
    },
    {
      id: "animo",
      emoji: "🌤️",
      title: "Desánimo o falta de motivación",
      desc: "Días en los que cuesta sostener la energía habitual."
    },
    {
      id: "vinculos",
      emoji: "🤝",
      title: "Vínculos, pareja o familia",
      desc: "Comunicación, límites y acuerdos en tus relaciones."
    },
    {
      id: "cambios",
      emoji: "🧭",
      title: "Cambios importantes o duelo",
      desc: "Etapas nuevas, pérdidas o decisiones difíciles."
    },
    {
      id: "autoconocimiento",
      emoji: "✨",
      title: "Autoconocimiento y cuidado personal",
      desc: "Fortalecer autoestima, hábitos y equilibrio emocional."
    }
  ],

  modalities: [
    {
      id: "individual",
      name: "Psicoterapia Individual",
      duration: "50 minutos",
      format: "Virtual o Presencial",
      price: "S/ 110",
      badge: "Más solicitada",
      desc: "Un espacio confidencial uno a uno para conversar a tu ritmo, comprender lo que atraviesas y construir herramientas prácticas junto a tu profesional."
    },
    {
      id: "orientacion",
      name: "Orientación Psicológica Breve",
      duration: "40 minutos",
      format: "Virtual",
      price: "S/ 85",
      badge: "Inicio amigable",
      desc: "Ideal si buscas aclarar una situación puntual, tomar una decisión importante o saber qué tipo de acompañamiento se adapta mejor a ti."
    },
    {
      id: "pareja",
      name: "Terapia de Pareja y Vínculos",
      duration: "60 minutos",
      format: "Virtual o Presencial",
      price: "S/ 145",
      badge: "Espacio compartido",
      desc: "Acompañamiento imparcial y respetuoso para mejorar la escucha, revisar acuerdos y cuidar la relación desde el diálogo."
    },
    {
      id: "familiar",
      name: "Acompañamiento Familiar y Juvenil",
      duration: "50 minutos",
      format: "Virtual o Presencial",
      price: "S/ 120",
      badge: "Crianza y hogar",
      desc: "Orientado a madres, padres, cuidadores y adolescentes que buscan fortalecer la convivencia y el bienestar en casa."
    }
  ],

  professionals: [
    {
      id: "garcia",
      name: "Dra. Sofía García",
      role: "Psicóloga Clínica",
      license: "C.Ps.P. 28412",
      avatarKey: "garcia",
      approach: "Cognitivo-Conductual y Mindfulness",
      modalities: ["Virtual", "Presencial"],
      areas: ["ansiedad", "estres", "autoconocimiento"],
      nextSlot: "Hoy · 4:00 p. m.",
      weeklySlots: ["Lun 9:00 a. m. - 1:00 p. m.", "Mar 10:00 a. m. - 5:00 p. m.", "Jue 3:00 p. m. - 7:00 p. m."],
      languages: "Español",
      bio: "Acompaño procesos de manejo de estrés, ansiedad y creación de rutinas sostenibles sin culpa. Creo en construir herramientas simples que encajen en tu vida real.",
      education: "Maestría en Psicología Clínica y de la Salud. Especialista en regulación emocional y atención plena.",
      occupiedTimes: ["9:00 a. m.", "3:00 p. m."]
    },
    {
      id: "lopez",
      name: "Dra. Camila López",
      role: "Psicóloga Psicoterapeuta",
      license: "C.Ps.P. 31905",
      avatarKey: "lopez",
      approach: "Humanista y Sistémica",
      modalities: ["Virtual", "Presencial"],
      areas: ["vinculos", "cambios", "animo", "autoconocimiento"],
      nextSlot: "Mañana · 10:00 a. m.",
      weeklySlots: ["Mar 9:00 a. m. - 2:00 p. m.", "Mié 11:00 a. m. - 6:00 p. m.", "Vie 10:00 a. m. - 4:00 p. m."],
      languages: "Español · Inglés",
      bio: "Te ofrezco un espacio cálido y libre de juicios para transitar cambios vitales, fortalecer tu autoestima y cuidar cómo te vinculas contigo y con los demás.",
      education: "Especialización en Psicoterapia Humanista y acompañamiento en duelos y transiciones.",
      occupiedTimes: ["11:00 a. m.", "5:00 p. m."]
    },
    {
      id: "torres",
      name: "Dra. Valentina Torres",
      role: "Psicóloga de Salud y Bienestar",
      license: "C.Ps.P. 34188",
      avatarKey: "torres",
      approach: "Integrativa y Basada en Compasión",
      modalities: ["Virtual"],
      areas: ["estres", "ansiedad", "animo"],
      nextSlot: "Jueves · 11:00 a. m.",
      weeklySlots: ["Lun 3:00 p. m. - 7:00 p. m.", "Mié 9:00 a. m. - 1:00 p. m.", "Jue 10:00 a. m. - 6:00 p. m."],
      languages: "Español",
      bio: "Trabajo especialmente con personas que sienten agotamiento laboral o dificultad para descansar. Avanzamos paso a paso, respetando tu energía y tiempos.",
      education: "Posgrado en Terapia Centrada en la Compasión y bienestar laboral.",
      occupiedTimes: ["4:00 p. m."]
    },
    {
      id: "paredes",
      name: "Dr. Mateo Paredes",
      role: "Psicólogo Familiar y de Pareja",
      license: "C.Ps.P. 26540",
      avatarKey: "paredes",
      approach: "Sistémico Relacional",
      modalities: ["Virtual", "Presencial"],
      areas: ["vinculos", "cambios", "estres"],
      nextSlot: "Viernes · 5:00 p. m.",
      weeklySlots: ["Mar 4:00 p. m. - 8:00 p. m.", "Jue 9:00 a. m. - 1:00 p. m.", "Vie 3:00 p. m. - 7:00 p. m."],
      languages: "Español",
      bio: "Acompaño a parejas, familias e individuos a transformar conversaciones difíciles en acuerdos claros, respetuosos y afectivos.",
      education: "Magíster en Terapia Familiar Sistémica y mediación comunicacional.",
      occupiedTimes: ["10:00 a. m.", "6:00 p. m."]
    }
  ],

  bookingDates: [
    { id: "2026-12-03", day: "Jue", num: "3", label: "Jueves 3 dic" },
    { id: "2026-12-04", day: "Vie", num: "4", label: "Viernes 4 dic" },
    { id: "2026-12-07", day: "Lun", num: "7", label: "Lunes 7 dic" },
    { id: "2026-12-08", day: "Mar", num: "8", label: "Martes 8 dic" },
    { id: "2026-12-09", day: "Mié", num: "9", label: "Miércoles 9 dic" }
  ],

  timeSlots: [
    "9:00 a. m.",
    "10:00 a. m.",
    "11:00 a. m.",
    "3:00 p. m.",
    "4:00 p. m.",
    "5:00 p. m."
  ],

  moodOptions: [
    { id: "calma", emoji: "😌", label: "En calma", score: 5 },
    { id: "energia", emoji: "😊", label: "Con energía", score: 4 },
    { id: "estable", emoji: "😐", label: "Estable", score: 3 },
    { id: "cansancio", emoji: "😔", label: "Con cansancio", score: 2 },
    { id: "abrumada", emoji: "🫂", label: "Abrumada/o", score: 1 }
  ],

  quickTags: [
    "Dormí mejor",
    "Hice una pausa",
    "Caminé al aire libre",
    "Conversé con alguien cercano",
    "Día con mucha carga",
    "Practiqué respiración"
  ],

  workshops: [
    {
      id: "taller-estres",
      category: "Talleres prácticos",
      title: "Pausas reales para bajar la sobrecarga diaria",
      date: "Jueves 3 de diciembre",
      time: "7:00 p. m. - 8:15 p. m.",
      modality: "Virtual (Sala grupal LUMENA)",
      moderator: "Dra. Valentina Torres",
      spotsLeft: 6,
      badge: "Cupos limitados",
      desc: "Aprenderás micro-pausas corporales y organización compasiva del tiempo. Micrófono y cámara opcionales."
    },
    {
      id: "circulo-cambios",
      category: "Grupos de escucha",
      title: "Círculo moderado: Transiciones y nuevos comienzos",
      date: "Sábado 5 de diciembre",
      time: "10:30 a. m. - 12:00 p. m.",
      modality: "Virtual (Grupo máx. 10 personas)",
      moderator: "Dra. Camila López",
      spotsLeft: 4,
      badge: "Espacio moderado",
      desc: "Un encuentro cuidado para compartir experiencias sobre cambios laborales, mudanzas o etapas nuevas, bajo acuerdos de confidencialidad."
    },
    {
      id: "taller-sueno",
      category: "Bienestar corporal",
      title: "Higiene del sueño y rituales suaves de descanso",
      date: "Martes 8 de diciembre",
      time: "7:30 p. m. - 8:30 p. m.",
      modality: "Virtual",
      moderator: "Dra. Sofía García",
      spotsLeft: 8,
      badge: "Abierto a membresías",
      desc: "Estrategias prácticas para preparar la mente antes de dormir sin exigencia ni pantallas de última hora."
    },
    {
      id: "cafe-presencial",
      category: "Grupos de escucha",
      title: "Encuentro presencial: Comunicación asertiva sin culpas",
      date: "Sábado 12 de diciembre",
      time: "11:00 a. m. - 12:30 p. m.",
      modality: "Presencial · Sede LUMENA Miraflores",
      moderator: "Dr. Mateo Paredes",
      spotsLeft: 5,
      badge: "Presencial",
      desc: "Conversatorio práctico con ejercicios breves para expresar límites con respeto y calidez."
    }
  ],

  resources: [
    {
      id: "res-estres",
      tag: "Autocuidado",
      title: "Tips sencillos para soltar la tensión al final del día",
      readTime: "4 min de lectura",
      summary: "Tres pasos breves para cerrar la jornada laboral o de estudio y diferenciar el descanso real de la distracción agotadora.",
      content: "1. Elige un gesto de cierre (lavarte las manos con agua tibia, cerrar tu cuaderno o cambiar de ambiente). 2. Anota en una hoja lo que queda para mañana para no cargarlo en la memoria. 3. Regálate 5 minutos sin notificaciones antes de cenar o descansar."
    },
    {
      id: "res-respiracion",
      tag: "Práctica guiada",
      title: "Respiración consciente 4-4-6 para momentos de inquietud",
      readTime: "5 min guiados",
      summary: "Exhalar ligeramente más lento de lo que inhalas envía una señal física de seguridad y calma a tu sistema nervioso.",
      interactiveBreathing: true
    }
  ],

  memberships: [
    {
      id: "esencia",
      name: "Plan Esencia",
      tagline: "Para comenzar a tu ritmo, sin cuota fija",
      monthlyPrice: 0,
      quarterlyPrice: 0,
      sessionNote: "Sesiones individuales desde S/ 110",
      featured: false,
      benefits: [
        "Cuenta confidencial y evaluación inicial sin costo",
        "Pago individual por cada sesión reservada",
        "Acceso al registro personal de bienestar",
        "1 taller comunitario abierto al mes",
        "Sin permanencia ni cobros automáticos"
      ],
      conditions: "Pagas únicamente cuando reservas una cita. Puedes cancelar o reprogramar hasta 24 h antes sin costo."
    },
    {
      id: "acompana",
      name: "Plan Acompaña",
      tagline: "Continuidad equilibrada con talleres incluidos",
      monthlyPrice: 199,
      quarterlyPrice: 169,
      sessionNote: "Incluye 2 sesiones individuales al mes",
      featured: true,
      benefits: [
        "2 sesiones individuales al mes (Virtual o Presencial)",
        "Plan de bienestar compartido con tu profesional",
        "Acceso ilimitado a talleres y grupos moderados",
        "Recordatorios personalizados de seguimiento",
        "Reprogramación flexible hasta 12 h antes"
      ],
      conditions: "Renovación voluntaria mensual o trimestral. Puedes pausar o cambiar de plan en cualquier momento antes del siguiente ciclo."
    },
    {
      id: "integral",
      name: "Plan Integral",
      tagline: "Acompañamiento semanal y prioridad de horarios",
      monthlyPrice: 349,
      quarterlyPrice: 299,
      sessionNote: "Incluye 4 sesiones individuales al mes",
      featured: false,
      benefits: [
        "4 sesiones individuales al mes (frecuencia semanal)",
        "Acceso ilimitado a talleres y espacios grupales",
        "1 sesión mensual de orientación familiar o pareja",
        "Mensajería segura de coordinación entre sesiones",
        "Prioridad de agenda en horarios de tarde"
      ],
      conditions: "Incluye sesiones programadas. No cubre atención médica psiquiátrica ni emergencias 24/7."
    }
  ],

  faqs: [
    {
      q: "¿LUMENA realiza diagnósticos psicológicos automáticos?",
      a: "No. Ni la evaluación inicial ni el registro de seguimiento emiten diagnósticos automáticos ni reemplazan la evaluación humana de un profesional titulado. Solo sirven para conocer tus preferencias y organizar tu acompañamiento."
    },
    {
      q: "¿Qué tan confidenciales son mis datos y conversaciones?",
      a: "Toda tu información está resguardada bajo principios de privacidad y secreto profesional. Tus registros de bienestar son privados y solo se comparten con tu profesional si tú decides hacerlo. Nunca vendemos ni compartimos datos con terceros."
    },
    {
      q: "¿Puedo cambiar entre modalidad virtual y presencial?",
      a: "Sí. Al momento de reservar cada cita puedes elegir si prefieres conectarte por videollamada segura o asistir a consulta presencial según la disponibilidad del profesional."
    },
    {
      q: "¿Qué ocurre si necesito reprogramar o cancelar una cita?",
      a: "Puedes hacerlo directamente desde la pantalla 'Reserva de cita' o 'Mi plan de bienestar'. En el Plan Esencia e Integral puedes reprogramar hasta 24 h antes (y 12 h antes en el Plan Acompaña) sin costo adicional."
    },
    {
      q: "¿Qué hago si atravieso una crisis o emergencia emocional ahora?",
      a: "LUMENA brinda atención programada y no opera como servicio de emergencias 24/7. Si estás en riesgo inmediato, por favor comunícate con la Línea 113 (Opción 5), SAMU 106 o acude al centro de emergencias más cercano."
    }
  ],

  supportReplies: {
    profesional: "Para elegir profesional, te sugerimos completar primero la Evaluación inicial (Pantalla 3). Con eso filtramos especialistas afines a tu motivo y modalidad preferida, y puedes revisar sus perfiles completos antes de reservar.",
    modalidad: "Ofrecemos atención Virtual (videollamada privada desde cualquier lugar) y Presencial en nuestra sede de Miraflores. Puedes alternar entre ambas cuando quieras al reservar.",
    privacidad: "Tu cuenta está protegida y tus respuestas del formulario inicial solo las revisa el equipo profesional asignado. Además, nunca generamos diagnósticos automáticos.",
    urgencia: "Si necesitas apoyo inmediato por una crisis emocional, recuerda que LUMENA no es un servicio de emergencias 24/7. Comunícate de inmediato con la Línea 113 Opción 5 (Salud Mental), SAMU 106 o acude a urgencias."
  }
};
