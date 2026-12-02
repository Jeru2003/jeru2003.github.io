export interface Project {
  id: string;
  number: string;
  title: string;
  description: string;
  result: string;
  problem: string;
  methodology: string;
  findings: string[];
  tags: string[];
  url: string;
  image?: string;
  imageAlt?: string;
  slug: string;
  images: { src: string; alt: string }[];
  pdf?: string;
  link?: string;
  linkLabel?: string;
  links?: { url: string; label: string }[];
  metrics?: { label: string; value: number | string }[];
  associations?: { label: string; value: number }[];
  visible: boolean;
  featured?: boolean;
}

export interface SkillGroup {
  category: string;
  icon: string;
  items: { label: string; projectId: string }[];
  level: "primary" | "secondary";
}

export const portfolio = {
  name: "Jerusalén Estrada Ruiz",
  firstName: "Jerusalén",
  role: "Junior Data Analyst · Junior Data Scientist",
  location: "Puebla, México",
  headline: "",
  heroDescription: "Combino análisis de datos, estadística y Machine Learning para explorar información, encontrar patrones y construir modelos que permitan estudiar distintos problemas. He aplicado estos conocimientos en proyectos de producción agroindustrial, comportamiento de clientes y operaciones.",
  educationShort: "Ingeniería en Ciencias de la Computación · BUAP · 100% de créditos · titulación en trámite",
  capabilities: [
    "Reviso los datos primero: valores atípicos, ceros raros y duplicados.",
    "Analizo y construyo indicadores o modelos.",
    "Explico qué encontré y qué límites tiene.",
  ],
  shortBio: "Formación en computación con práctica en análisis de datos, estadística, bases de datos y desarrollo de aplicaciones.",
  focusAreas: ["Calidad de datos", "Detección de anomalías", "Machine Learning"],
  about: [
    "Mi interés por los datos comenzó en sexto semestre, cuando descubrí la minería de datos, el Machine Learning y la recuperación de información. Desde entonces he seguido profundizando en esta área a través de proyectos académicos, servicio social y prácticas profesionales.",
    "Es un campo que me mantiene curiosa, porque siempre hay algo nuevo que aprender y distintas formas de abordar un mismo problema.",
  ],
  photo: "",
  social: { cv: "/CV_Jerusalen_Estrada_Ruiz.pdf", cvAvailable: true, linkedin: "", github: "" },
  skills: [
    { category: "Programación", icon: "code", level: "primary" as const, items: [
      { label: "Python, Pandas y NumPy", projectId: "customer-churn" },
      { label: "R y dplyr", projectId: "produccion-azucarera" },
      { label: "Automatización de procesos", projectId: "snmp-printers" },
      { label: "PySpark", projectId: "" },
    ] },
    { category: "Bases de datos e ingeniería de datos", icon: "database", level: "primary" as const, items: [
      { label: "SQL y PostgreSQL", projectId: "snmp-printers" },
      { label: "Integración y consulta de datos", projectId: "customer-churn" },
      { label: "Transformación de datos de distintas fuentes", projectId: "produccion-azucarera" },
      { label: "Procesos ETL", projectId: "" },
      { label: "Procesamiento y preparación de datos", projectId: "produccion-azucarera" },
    ] },
    { category: "Calidad de datos", icon: "database", level: "primary" as const, items: [
      { label: "Perfilado, validación y depuración de registros", projectId: "produccion-azucarera" },
      { label: "Detección de duplicados e inconsistencias", projectId: "healthcare-search" },
      { label: "Tratamiento de valores faltantes y ceros estructurales", projectId: "produccion-azucarera" },
      { label: "Validación de integridad y consistencia", projectId: "produccion-azucarera" },
    ] },
    { category: "Análisis estadístico", icon: "chart", level: "primary" as const, items: [
      { label: "Análisis exploratorio de datos (EDA)", projectId: "customer-churn" },
      { label: "Estadística descriptiva e inferencial", projectId: "healthcare-search" },
      { label: "Asociación con V de Cramér", projectId: "customer-churn" },
      { label: "Correlación y relaciones entre variables", projectId: "customer-churn" },
      { label: "Métodos estadísticos robustos", projectId: "produccion-azucarera" },
      { label: "Análisis de series temporales", projectId: "produccion-azucarera" },
    ] },
    { category: "Machine Learning", icon: "model", level: "primary" as const, items: [
      { label: "Clasificación y comparación de modelos", projectId: "customer-churn" },
      { label: "Segmentación con K-means", projectId: "produccion-azucarera" },
      { label: "Pronóstico y análisis predictivo", projectId: "produccion-azucarera" },
      { label: "Ingeniería y selección de características", projectId: "customer-churn" },
      { label: "Validación cruzada y ajuste de hiperparámetros", projectId: "customer-churn" },
      { label: "Evaluación e interpretación de modelos", projectId: "customer-churn" },
    ] },
    { category: "Riesgos y detección de anomalías", icon: "chart", level: "primary" as const, items: [
      { label: "Análisis de patrones y comportamiento transaccional", projectId: "" },
      { label: "Identificación de operaciones atípicas", projectId: "" },
      { label: "Detección de anomalías con IQR y Z-score robusto", projectId: "" },
      { label: "Desarrollo y evaluación de reglas de negocio", projectId: "" },
      { label: "Evaluación de falsos positivos y falsos negativos", projectId: "" },
      { label: "Análisis de indicadores de riesgo", projectId: "" },
      { label: "Monitoreo y optimización de alertas", projectId: "" },
    ] },
    { category: "Visualización y Business Intelligence", icon: "visual", level: "primary" as const, items: [
      { label: "ggplot2 y visualización estadística", projectId: "produccion-azucarera" },
      { label: "Quarto y generación de reportes", projectId: "produccion-azucarera" },
      { label: "Power BI", projectId: "" },
      { label: "Desarrollo de dashboards interactivos", projectId: "produccion-azucarera" },
      { label: "Aplicaciones analíticas con Shiny", projectId: "produccion-azucarera" },
    ] },
    { category: "Desarrollo de aplicaciones", icon: "app", level: "primary" as const, items: [
      { label: "FastAPI y diseño de API REST", projectId: "snmp-printers" },
      { label: "React", projectId: "snmp-printers" },
      { label: "Integración con dispositivos mediante SNMP", projectId: "snmp-printers" },
    ] },
  ],
  projects: [
    {
      id: "produccion-azucarera", number: "01", featured: true,
      title: "Producción agroindustrial azucarera",
      description: "Análisis de datos públicos de CONADESUCA e INFOCANA sobre 49 ingenios azucareros y cinco zafras (2020-2025). El objetivo fue construir una base confiable para comparar el desempeño de los ingenios e identificar cuáles tienen bajo rendimiento.",
      result: "49 ingenios clasificados y 37 de 48 variables mejoradas.",
      problem: "Los datos semanales públicos combinan variables acumuladas y semanales, ceros por error de captura, nombres inconsistentes y valores atípicos, lo que sesga cualquier comparación entre ingenios.",
      methodology: "Procesé 5,463 registros en R. Desarrollé un detector estadístico que clasifica cada variable como acumulada o semanal, reconstruí las series con interpolación lineal verificando la conservación de totales, y corregí valores atípicos con estadísticos robustos, registrando cada cambio para su auditoría. Con scores de volumen y eficiencia segmenté los ingenios y publiqué los resultados en un dashboard Shiny.",
      findings: ["37 de 48 variables mejoraron en variabilidad o simetría; en tiempo perdido, el coeficiente de variación bajó casi 50 %.", "Los 49 ingenios quedaron en tres niveles de desempeño: 13 alto, 24 medio y 12 en desarrollo (k = 3, validado con Silhouette y NbClust)."],
      tags: ["R", "dplyr", "Shiny", "k-means", "Calidad de datos", "Estadística"], url: "", visible: true,
      slug: "produccion-azucarera", images: [
        { src: "/projects/produccion-azucarera/images/01.png", alt: "Reporte de producción azucarera: Imagen 1" },
        { src: "/projects/produccion-azucarera/images/02.png", alt: "Reporte de producción azucarera: Imagen 2" },
        { src: "/projects/produccion-azucarera/images/03.png", alt: "Reporte de producción azucarera: Imagen 3" },
        { src: "/projects/produccion-azucarera/images/04.png", alt: "Reporte de producción azucarera: Imagen 4" },
        { src: "/projects/produccion-azucarera/images/05.png", alt: "Reporte de producción azucarera: Imagen 5" },
      ], pdf: "/projects/produccion-azucarera/reporte.pdf",
      metrics: [{ label: "Registros", value: 5463 }, { label: "Variables", value: 53 }, { label: "Ingenios", value: 49 }],
    },
    {
      id: "customer-churn", number: "02",
      title: "Abandono de clientes en telecomunicaciones",
      description: "Regresión logística sobre el dataset IBM Telco para decidir a quién contactar primero y cuánto se gana al hacerlo.",
      result: "El modelo detecta 9 de cada 10 clientes que se van.",
      problem: "Retener suele costar menos que conseguir clientes, pero no se puede contactar a toda la base: hay que decidir a quién.",
      methodology: "Limpié y exploré los datos, medí la asociación de las variables categóricas con V de Cramér, entrené una regresión logística y elegí el umbral con criterio de costos. Con costos supuestos, contactar según el modelo deja 53% más de utilidad que contactar a todos.",
      findings: ["Contract mostró la asociación más alta (V de Cramér: 0.410).", "En test: recall 0.90, precisión 0.45 y ROC-AUC 0.846."],
      associations: [{ label: "Contract", value: 0.410 }, { label: "OnlineSecurity", value: 0.347 }, { label: "TechSupport", value: 0.343 }, { label: "InternetService", value: 0.322 }],
      tags: ["Python", "Pandas", "Scikit-learn", "XGBoost", "Matplotlib", "Streamlit"], url: "", visible: true,
      slug: "churn-telecom", images: [
        { src: "/projects/churn-telecom/images/churn_contrato_internet.png", alt: "Abandono de clientes según contrato y servicio de internet" },
        { src: "/projects/churn-telecom/images/churn_antiguedad.png", alt: "Abandono de clientes según antigüedad" },
        { src: "/projects/churn-telecom/images/curva_lift.png", alt: "Curva lift del modelo de abandono" },
        { src: "/projects/churn-telecom/images/matriz_confusion.png", alt: "Matriz de confusión de la regresión logística" },
        { src: "/projects/churn-telecom/images/coeficientes_modelo.png", alt: "Coeficientes del modelo de regresión logística" },
      ], link: "https://jeru2003.github.io/telco-churn-prediction/", linkLabel: "Ver notebooks y reportes",
      metrics: [{ label: "Recall", value: "0.90" }, { label: "Precisión", value: "0.45" }, { label: "ROC-AUC", value: "0.846" }, { label: "Utilidad vs. contactar a todos", value: "+53%" }],
    },
    {
      id: "healthcare-search", number: "03",
      title: "Búsqueda de síntomas y detección de fuga de información",
      description: "Auditoría de un dataset hospitalario de prueba y buscador de síntomas en R. Datos sintéticos, sin valor clínico.",
      result: "Al retirar la fuga de información, la exactitud pasó de 94% a 16.5%.",
      problem: "Evaluar si un dataset hospitalario permite predecir la condición médica y construir un buscador de síntomas sobre textos de salud.",
      methodology: "Audité y limpié los datos, probé la señal de cada variable y detecté que un modelo con 94% de exactitud estaba inflado por fuga de información. Construí un buscador con BM25 y TF-IDF, evaluado contra una línea base aleatoria y publicado como app Shiny.",
      findings: ["55,500 registros; 54,860 tras la limpieza; 0 de 10 variables con señal tras Bonferroni.", "94% → 16.5% de exactitud al quitar la fuga. MRR 0.80 frente a 0.39 del azar."],
      tags: ["R", "XGBoost", "BM25", "TF-IDF", "Shiny"], url: "", visible: true,
      slug: "buscador-clinico-sintomas", images: [
        { src: "/projects/buscador-clinico-sintomas/images/buscador-sintomas-01.png", alt: "Buscador clínico: resultados para síntomas de artritis" },
        { src: "/projects/buscador-clinico-sintomas/images/buscador-sintomas-02.png", alt: "Buscador clínico: resultados para dolor de cabeza" },
        { src: "/projects/buscador-clinico-sintomas/images/buscador-sintomas-03.png", alt: "Buscador clínico: resultados para síntomas de diabetes" },
        { src: "/projects/buscador-clinico-sintomas/images/buscador-sintomas-04.png", alt: "Buscador clínico: resultados para síntomas de asma" },
      ], pdf: "/projects/buscador-clinico-sintomas/reporte.pdf",
      links: [
        { url: "/projects/buscador-clinico-sintomas/reporte.pdf", label: "Ver reporte (PDF)" },
        { url: "https://jerusalenestradaruiz.shinyapps.io/BuscadorSintomas/", label: "Ver app Shiny" },
      ],
      metrics: [{ label: "Exactitud con fuga", value: "94%" }, { label: "Exactitud sin fuga", value: "16.5%" }, { label: "MRR del buscador", value: "0.80" }],
    },
    {
      id: "snmp-printers", number: "04",
      title: "Gestión y monitoreo de impresoras con SNMP",
      description: "Aplicación para consultar impresoras de distintos fabricantes y dar seguimiento a sus estados y consumibles.",
      result: "Eliminó las visitas físicas de revisión.",
      problem: "Consultar dispositivos y detectar consumibles bajos o situaciones que requieren atención desde una misma herramienta.",
      methodology: "Desarrollé una API con FastAPI, persistencia en PostgreSQL y consultas SNMP, junto con una interfaz en React para registrar y consultar la información.",
      findings: ["La aplicación reúne consultas de dispositivos, estado y niveles de consumibles."],
      tags: ["Python", "FastAPI", "PostgreSQL", "React", "SNMP", "SQL"], url: "", visible: true,
      slug: "impresoras-snmp", images: [],
      metrics: [],
    },
  ] satisfies Project[],
  contact: { email: "jeruestradaruiz@gmail.com", linkedin: "https://www.linkedin.com/in/data-estrada/", github: "https://github.com/Jeru2003" },
  site: {
    title: "Jerusalén Estrada Ruiz | Analista de datos",
    description: "Portafolio de proyectos de análisis de datos, estadística, Business Intelligence y desarrollo de aplicaciones.",
    url: "https://jeru2003.github.io/",
  },
};

export type PortfolioConfig = typeof portfolio;

