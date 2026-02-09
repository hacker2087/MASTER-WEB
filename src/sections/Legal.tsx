import { useEffect, useState } from 'react';
import { ShieldCheck, FileText, Lock, BadgeCheck, X } from 'lucide-react';

type LegalSection = 'terminos' | 'privacidad' | 'garantia' | null;

const sectionContent = {
  terminos: {
    title: 'Términos de Servicio',
    icon: FileText,
    body: [
      'Bienvenido/a a MASTER WEB. Estos Términos de Servicio regulan el acceso y uso del sitio web, sus secciones, contenidos informativos, módulos interactivos y servicios digitales ofrecidos. Al acceder o navegar, aceptas estos términos de forma íntegra. Si no estás de acuerdo, por favor no uses el sitio.',
      'MASTER WEB ofrece servicios digitales y contenido informativo. No se procesan pagos dentro del sitio. Cualquier coordinación de pago, descuentos, planes o suscripciones se realiza por canales externos de contacto, conforme a acuerdos particulares. En esta versión pública, el número de contacto está censurado para proteger datos personales.',
      'El sitio se rige por la legislación de la República Dominicana. En particular, se reconoce el derecho del consumidor a recibir información objetiva, veraz y oportuna sobre los servicios ofrecidos, conforme al artículo 53 de la Constitución Dominicana y a la Ley 358-05 de Protección al Consumidor. Las descripciones, precios y alcances se presentan con transparencia y pueden actualizarse cuando sea necesario.',
      'Al contratar un servicio digital, la persona usuaria acepta que el alcance, el tiempo de entrega y los requisitos específicos se definirán en el acuerdo de coordinación. En caso de requerir material adicional (archivos, indicaciones o referencias), se solicitará por los canales oficiales. El incumplimiento de requisitos puede afectar tiempos de entrega.',
      'Garantía: MASTER WEB ofrece una garantía de 24 horas para la revisión de trabajos entregados, contadas desde la confirmación de entrega. Esta garantía cubre ajustes razonables dentro del alcance originalmente acordado. No cubre cambios que alteren la naturaleza del pedido ni solicitudes fuera del alcance inicial.',
      'Limitación de responsabilidad: MASTER WEB no se responsabiliza por daños indirectos, pérdida de oportunidades comerciales, interrupciones externas de servicios de terceros, caídas de plataformas ajenas, ni por el uso que el usuario haga del contenido provisto. El servicio se ofrece “tal cual” y “según disponibilidad”.',
      'Definiciones: “servicios digitales” comprende redacción, diseño, investigación, apoyo académico, material audiovisual, guías, plantillas, presentaciones y otros entregables de naturaleza digital. “Usuario” es toda persona que accede al sitio o solicita un servicio. “Entrega” es el momento en que el material solicitado se envía por los canales acordados.',
      'Alcance del servicio: cada solicitud se define por un alcance específico (tipo de servicio, formato, extensión, idioma, fecha de entrega y revisiones incluidas). Si el usuario solicita cambios fuera del alcance, se podrá cotizar un ajuste adicional o reprogramar la entrega.',
      'No existe obligación de resultados académicos, comerciales o profesionales. Los servicios son de apoyo y asesoría práctica. El uso final de los materiales entregados es responsabilidad exclusiva del usuario.',
      'El usuario declara que cuenta con los derechos necesarios para entregar materiales de terceros (textos, imágenes, logos, marcas o documentos) y que su uso no infringe derechos de autor, marcas registradas u otros derechos de propiedad intelectual.',
      'Conducta del usuario: está prohibido enviar contenido ilegal, difamatorio, discriminatorio, violento, sexualmente explícito o que incite al odio. También se prohíbe solicitar la creación de contenido fraudulento o que promueva actividades ilícitas.',
      'Integridad del sitio: se prohíbe interferir con el funcionamiento del sitio mediante automatizaciones abusivas, extracción masiva de datos, scraping no autorizado o cualquier mecanismo que degrade el rendimiento del servicio.',
      'Revisiones y correcciones: las revisiones incluidas se limitan a ajustes razonables dentro del alcance acordado. La corrección ortográfica o de estilo no implica reescritura total salvo que se haya contratado ese servicio específico.',
      'Confidencialidad: cuando un usuario entrega información sensible para un trabajo, MASTER WEB se compromete a no divulgarla públicamente. Sin embargo, al no existir infraestructura de servidor, el usuario entiende que los canales externos tienen sus propias políticas.',
      'Herramientas externas: algunos entregables pueden requerir herramientas de terceros (por ejemplo, plataformas de diseño o procesadores de texto). El acceso y uso de esas plataformas se rige por sus propios términos.',
      'Derechos del consumidor: el usuario conserva el derecho a recibir información clara, a reclamar por incumplimientos y a recibir una solución justa cuando corresponda, conforme a la Ley 358-05 y las autoridades competentes.',
      'Comunicación y soporte: el soporte se brinda por los canales oficiales publicados en el sitio. En esta versión pública, el número de contacto está censurado por seguridad. La coordinación de pagos siempre es externa.',
      'Política de cancelaciones: si el usuario decide cancelar un trabajo antes de iniciarse, podrá solicitar la cancelación sin penalidad. Si ya se inició el trabajo, se podrá cobrar una parte proporcional al avance acordado.',
      'Entrega y tiempos: los tiempos de entrega son estimados y pueden variar por complejidad, carga de trabajo o disponibilidad. En caso de retraso, se notificará al usuario por los canales oficiales.',
      'Fuerza mayor: MASTER WEB no será responsable por incumplimientos derivados de eventos fuera de su control razonable (fallas de energía, caídas de internet, desastres naturales, interrupciones masivas de plataformas).',
      'Actualizaciones: los términos pueden modificarse cuando sea necesario para reflejar cambios legales, técnicos o operativos. La versión vigente será la publicada en el sitio.',
      'Separabilidad: si alguna cláusula se considera inválida por autoridad competente, las demás cláusulas continuarán vigentes en la medida permitida por la ley.',
      'Uso permitido: está prohibido utilizar el sitio para actividades ilícitas, invasión de sistemas, extracción masiva de datos, ingeniería inversa indebida, distribución de malware o cualquier conducta que viole la Ley 53-07 sobre Crímenes y Delitos de Alta Tecnología. El acceso no autorizado a sistemas o el uso de mecanismos para evadir controles constituye infracción legal.',
      'Propiedad intelectual: el diseño, la marca MASTER WEB, la identidad visual, textos originales y contenido propio están protegidos por la normativa de propiedad intelectual. Se autoriza el uso personal y no comercial del contenido, siempre que no se eliminen créditos, marcas o avisos.',
      'Contenidos de terceros: el sitio puede incluir enlaces a plataformas externas (por ejemplo, YouTube, sitios educativos o recursos públicos). Estos enlaces pertenecen a sus respectivos propietarios y pueden cambiar sin previo aviso. MASTER WEB no controla dichos sitios ni sus políticas.',
      'Transparencia informativa: las descripciones de servicios, precios y características buscan ser claras y completas. En caso de error material en un precio o descripción, se notificará al usuario antes de iniciar cualquier trabajo, y se podrá corregir o cancelar la solicitud sin obligación de ejecución.',
      'Política de datos y privacidad: el sitio no solicita datos personales sensibles ni recopila información en servidores propios para el uso básico. Cualquier dato entregado voluntariamente por canales externos se tratará según la Ley 172-13 de Protección de Datos Personales, que reconoce el derecho a la intimidad y a la protección de la información personal.',
      'Al usar formularios locales o secciones de acceso interno, la información puede almacenarse en el navegador del usuario (por ejemplo, almacenamiento local). Esta información permanece en el dispositivo y puede eliminarse al limpiar datos del navegador o usar otro dispositivo.',
      'Prohibición de suplantación: está prohibido suplantar la identidad de otra persona, hacer pasar información falsa como legítima, o utilizar datos de terceros sin autorización. Estas conductas pueden estar sancionadas por la normativa de delitos tecnológicos.',
      'Disponibilidad y cambios: MASTER WEB puede modificar, actualizar o retirar secciones del sitio cuando sea necesario para mejorar la experiencia, corregir errores o actualizar la información. Los cambios entran en vigor desde su publicación en el sitio.',
      'Suspensión o restricción: se podrá restringir el acceso a secciones específicas cuando se detecte uso abusivo, intentos de acceso indebido o comportamientos que afecten la seguridad y estabilidad del sitio.',
      'Resolución de disputas: cualquier reclamación se atenderá a través de los canales oficiales de contacto indicados en el sitio. Cuando corresponda, se promoverá una solución amistosa. El usuario conserva sus derechos como consumidor conforme a la Ley 358-05 y las instituciones competentes (Pro Consumidor).',
      'Idioma y claridad: estos términos se ofrecen en español con lenguaje claro, conforme a las buenas prácticas de información al consumidor. Si se ofrece una traducción, la versión en español prevalecerá en caso de conflicto.',
      'Si tienes dudas sobre estos términos, consulta por el canal oficial indicado en el sitio (contacto censurado en esta versión pública). Al continuar navegando, confirmas que has leído y aceptado lo aquí dispuesto.'
    ],
  },
  privacidad: {
    title: 'Politica de Privacidad',
    icon: Lock,
    body: [
      'SECCION 1 � ALCANCE Y OBJETIVO',
      'Este documento organiza la privacidad por temas, con subtitulos claros y parrafos independientes para facilitar la lectura.',
      'SECCION 2 � MARCO LEGAL (REPUBLICA DOMINICANA)',
      'SECCION 3 � DATOS TRATADOS Y FINALIDAD',
      'SECCION 4 � ALMACENAMIENTO LOCAL Y COOKIES',
      'SECCION 5 � CANALES EXTERNOS Y COMPARTICION',
      'SECCION 6 � CONSERVACION Y SEGURIDAD',
      'SECCION 7 � DERECHOS DEL TITULAR',
      'SECCION 8 � MENORES Y TRANSFERENCIAS',
      'SECCION 9 � INCIDENTES Y ACTUALIZACIONES',
      'SECCION 10 � ENLACES OFICIALES Y CONTACTO',
      'Enlaces oficiales: la informacion legal puede consultarse en las instituciones competentes de Republica Dominicana, como Pro Consumidor y las entidades responsables de proteccion de datos. En esta version no se muestran URLs por seguridad.',
      'Esta Politica explica de forma extensa como MASTER WEB trata datos personales en el sitio y en la coordinacion de servicios digitales. Su objetivo es ofrecer informacion clara, veraz y completa para que el usuario entienda que datos se usan, con que fines, bajo que condiciones y que controles puede ejercer en cualquier momento. Al usar el sitio aceptas esta Politica, la cual puede actualizarse segun cambios operativos o legales.',
      'Base legal en Republica Dominicana: el tratamiento de datos personales se rige por la Ley 172-13 sobre Proteccion de Datos de Caracter Personal y por el derecho constitucional a la intimidad y al honor. Estas normas reconocen la proteccion integral de los datos personales y establecen principios de finalidad, proporcionalidad, calidad, seguridad y consentimiento. Esta Politica adopta esos principios como estandar minimo de cumplimiento.',
      'Adicionalmente, se reconoce el derecho del consumidor a recibir informacion objetiva, veraz y oportuna sobre los servicios que contrata, conforme a la Ley 358-05 de Proteccion al Consumidor y al articulo 53 de la Constitucion Dominicana. Esto implica que cualquier dato solicitado debe ser razonable, pertinente y necesario para la coordinacion del servicio.',
      'Ambito de aplicacion: esta Politica se aplica al sitio web, sus secciones informativas, los modulos interactivos, los formularios locales y cualquier canal oficial de comunicacion utilizado para coordinar servicios digitales. No se procesan pagos dentro del sitio. La coordinacion de pagos se realiza por canales externos y se rige por lo acordado con el usuario.',
      'Datos que pueden tratarse si el usuario los proporciona voluntariamente: nombre, correo, telefono, descripcion del servicio solicitado, archivos adjuntos, instrucciones de entrega, preferencias de estilo y mensajes relacionados con la solicitud. Estos datos se usan unicamente para coordinar el servicio y responder consultas. No se solicitan numeros de tarjeta ni datos financieros en el sitio.',
      'Datos sensibles: MASTER WEB no solicita datos sensibles como salud, ideologia, religion, orientacion sexual, biometria o datos de menores. Si el usuario decide compartir informacion sensible por su cuenta, se recomienda evitarlo, ya que no es necesaria para prestar los servicios digitales ofrecidos.',
      'Origen de los datos: los datos se obtienen directamente del usuario cuando escribe por un canal de contacto, o cuando usa funciones locales del sitio. No se compra ni se obtiene informacion de bases de datos externas para fines comerciales. No se hace perfilado comercial ni publicidad masiva basada en datos personales.',
      'Finalidad del tratamiento: (1) coordinar servicios digitales, (2) responder preguntas y solicitudes, (3) mantener un historial minimo de comunicaciones cuando sea necesario para dar seguimiento, y (4) mejorar la claridad del servicio. No se usan los datos para enviar spam, ni para publicidad invasiva, ni para venderlos a terceros.',
      'Almacenamiento local: algunos modulos del sitio pueden guardar datos en el navegador del usuario mediante localStorage u otros mecanismos tecnicos locales. Esto sirve para recordar una sesion o preferencias. Estos datos permanecen en el dispositivo del usuario y pueden borrarse limpiando el cache del navegador o usando otro dispositivo.',
      'Cookies y tecnologias similares: el sitio puede utilizar solo cookies tecnicas necesarias para el funcionamiento basico. No se instalan cookies de rastreo de terceros ni publicidad conductual. Si en el futuro se activan herramientas de analitica, se informara de forma clara y se ofreceran opciones de control.',
      'Comunicaciones externas: cuando el usuario contacta por WhatsApp u otro medio externo, el tratamiento de datos se rige por las politicas y terminos de esa plataforma. MASTER WEB no controla la infraestructura de esos servicios y recomienda revisar sus terminos y politicas. En esta version publica el numero de contacto aparece censurado para proteger datos personales.',
      'Comparticion de datos: no se venden ni se alquilan datos personales. Solo se compartiran si el usuario lo autoriza expresamente o si una autoridad competente lo requiere conforme a la ley. En tal caso, se procurara limitar la entrega al minimo necesario.',
      'Conservacion: los datos se conservan solo el tiempo necesario para coordinar el servicio, responder solicitudes o resolver dudas. Cuando la comunicacion ya no es necesaria, se eliminan segun las posibilidades del canal utilizado. En el navegador del usuario, la conservacion depende de su configuracion local.',
      'Seguridad: se aplican medidas razonables para proteger la informacion, como limitar el acceso a los canales de contacto, evitar almacenar datos sensibles y reducir la exposicion publica. No obstante, ninguna transmision por internet es completamente infalible, por lo que se recomienda no compartir datos altamente sensibles.',
      'Derechos del titular: el usuario puede solicitar acceso, rectificacion, actualizacion o eliminacion de sus datos personales a traves de los canales oficiales. Estas solicitudes se atenderan dentro de un plazo razonable, conforme a la Ley 172-13. Si el usuario desea revocar su consentimiento, puede hacerlo y se limitara el uso de los datos a lo estrictamente necesario.',
      'Verificacion de identidad: para proteger la informacion, se puede solicitar verificacion basica de identidad antes de atender solicitudes relacionadas con datos personales. Esto evita accesos indebidos y protege la confidencialidad del usuario.',
      'Menores de edad: el sitio no esta dirigido especificamente a menores. Si un menor utiliza el sitio, se recomienda hacerlo con supervisores responsables y evitar compartir datos personales. En caso de dudas, se recomienda no enviar informacion sensible.',
      'Transferencias internacionales: si el usuario se comunica mediante plataformas externas ubicadas fuera de Republica Dominicana, pueden existir transferencias internacionales de datos bajo las condiciones de esas plataformas. MASTER WEB no controla esas transferencias y recomienda revisar sus politicas.',
      'Incidentes de seguridad: si se detecta un incidente que pueda afectar datos personales, se tomaran medidas razonables para mitigar el riesgo y se informara por los canales disponibles cuando corresponda. La prioridad sera proteger a los usuarios y limitar impactos.',
      'Cambios en la politica: MASTER WEB puede actualizar esta Politica cuando cambien las leyes, el funcionamiento del sitio o los servicios. La version vigente sera la publicada en el sitio. El uso continuado implica aceptacion de los cambios publicados.',
      'Contacto: para consultas sobre privacidad o para ejercer derechos, se debe usar el canal oficial indicado en el sitio. En esta version publica el contacto aparece censurado por seguridad, pero el canal real se mantiene disponible en el entorno operativo.',
      'Principio de proporcionalidad: solo se solicita la informacion estrictamente necesaria para cumplir con el servicio digital. Si un dato no es necesario para el alcance, no se requiere su entrega.',
      'Principio de calidad: los datos deben ser veraces, pertinentes y actualizados. El usuario puede corregir datos inexactos para evitar errores en la coordinacion del servicio.',
      'Principio de seguridad: se aplican medidas razonables para impedir accesos no autorizados, alteraciones o divulgacion indebida de datos personales, incluyendo control de acceso a canales y reduccion de exposicion publica.',
      'Principio de finalidad: los datos solo se usan para coordinar servicios y responder solicitudes. No se usan para fines incompatibles con esa finalidad.',
      'Principio de confidencialidad: la informacion compartida por el usuario se trata con discrecion. No se publica ni se comparte con terceros sin causa legal o consentimiento.',
      'Minimizacion de datos: se recomienda al usuario enviar solo la informacion necesaria, evitando datos sensibles. Esto reduce riesgos y protege la privacidad.',
      'Exactitud y correccion: si el usuario detecta errores en su informacion, puede solicitar correcciones por los canales oficiales.',
      'Responsabilidad del usuario: el usuario es responsable de proteger la informacion de su propio dispositivo, contrasenas y accesos locales. Se recomienda el uso de practicas basicas de seguridad.',
      'No uso para decisiones automatizadas: los datos no se usan para decisiones automatizadas con efectos legales o significativos sobre el usuario.',
      'Registro local: cuando se usa almacenamiento local, el usuario conserva el control y puede borrar su informacion en cualquier momento. No existe copia en servidores del sitio.',
      'Transparencia en comunicaciones: cualquier comunicacion externa sobre servicios digitales debe ser clara y sin promesas falsas. En caso de dudas, se recomienda pedir aclaraciones antes de iniciar un servicio.',
      'Contenido de terceros: si el usuario envia documentos de terceros, garantiza que tiene derecho a compartirlos y que no infringe derechos de autor o privacidad.',
      'Respaldo de archivos: se recomienda al usuario conservar copia de sus archivos originales. El sitio no garantiza almacenamiento permanente.',
      'Auditoria y mejora: la politica se revisa periodicamente para mejorar claridad y cumplimiento legal, sin afectar derechos del usuario.',
      'Notificaciones: si se producen cambios sustanciales, se podran comunicar por los canales disponibles o por avisos en el sitio.',
      'Canales de contacto: el usuario debe evitar compartir informacion innecesaria en canales publicos y usar solo los canales oficiales listados en el sitio.',
      'Limitacion de uso: no se realiza recoleccion oculta de datos ni se ejecutan tecnicas de rastreo invasivo.',
      'Compatibilidad con derechos de consumidor: la proteccion de datos se coordina con el derecho a informacion veraz y a la proteccion de intereses economicos.',
      'Buenas practicas de privacidad: se recomienda al usuario revisar los permisos del navegador, evitar redes publicas inseguras y mantener su dispositivo actualizado para reducir riesgos en la comunicacion digital.',
      'Limitacion de responsabilidad en privacidad: MASTER WEB aplica medidas razonables, pero no puede garantizar la seguridad absoluta en internet. El usuario reconoce que siempre existe un riesgo residual al compartir datos por medios digitales.',
      'Lenguaje claro: esta Politica se redacta en terminos sencillos para facilitar la comprension. Si alguna parte requiere aclaracion, el usuario puede solicitar explicaciones por el canal oficial.',
      'Interpretacion: en caso de conflicto entre traducciones, prevalece la version en espanol publicada en el sitio.',
      'Principio de licitud y transparencia: el usuario debe recibir informacion clara sobre que datos se tratan y con que finalidad. Por ello, cualquier formulario o canal de contacto debe explicar el objetivo de la solicitud y evitar pedir informacion innecesaria.',
      'Principio de proporcionalidad: solo se solicita la informacion estrictamente necesaria para cumplir con el servicio digital. Si un dato no es necesario para el alcance, no se requiere su entrega.',
      'Principio de calidad: los datos deben ser veraces, pertinentes y actualizados. El usuario puede corregir datos inexactos para evitar errores en la coordinacion del servicio.',
      'Principio de seguridad: se aplican medidas razonables para impedir accesos no autorizados, alteraciones o divulgacion indebida de datos personales, incluyendo control de acceso a canales y reduccion de exposicion publica.',
      'Principio de finalidad: los datos solo se usan para coordinar servicios y responder solicitudes. No se usan para fines incompatibles con esa finalidad.',
      'Principio de confidencialidad: la informacion compartida por el usuario se trata con discrecion. No se publica ni se comparte con terceros sin causa legal o consentimiento.',
      'Minimizacion de datos: se recomienda al usuario enviar solo la informacion necesaria, evitando datos sensibles. Esto reduce riesgos y protege la privacidad.',
      'Exactitud y correccion: si el usuario detecta errores en su informacion, puede solicitar correcciones por los canales oficiales.',
      'Responsabilidad del usuario: el usuario es responsable de proteger la informacion de su propio dispositivo, contrasenas y accesos locales. Se recomienda el uso de practicas basicas de seguridad.',
      'No uso para decisiones automatizadas: los datos no se usan para decisiones automatizadas con efectos legales o significativos sobre el usuario.',
      'Registro local: cuando se usa almacenamiento local, el usuario conserva el control y puede borrar su informacion en cualquier momento. No existe copia en servidores del sitio.',
      'Transparencia en comunicaciones: cualquier comunicacion externa sobre servicios digitales debe ser clara y sin promesas falsas. En caso de dudas, se recomienda pedir aclaraciones antes de iniciar un servicio.',
      'Contenido de terceros: si el usuario envia documentos de terceros, garantiza que tiene derecho a compartirlos y que no infringe derechos de autor o privacidad.',
      'Respaldo de archivos: se recomienda al usuario conservar copia de sus archivos originales. El sitio no garantiza almacenamiento permanente.',
      'Auditoria y mejora: la politica se revisa periodicamente para mejorar claridad y cumplimiento legal, sin afectar derechos del usuario.',
      'Notificaciones: si se producen cambios sustanciales, se podran comunicar por los canales disponibles o por avisos en el sitio.',
      'Canales de contacto: el usuario debe evitar compartir informacion innecesaria en canales publicos y usar solo los canales oficiales listados en el sitio.',
      'Limitacion de uso: no se realiza recoleccion oculta de datos ni se ejecutan tecnicas de rastreo invasivo.',
      'Compatibilidad con derechos de consumidor: la proteccion de datos se coordina con el derecho a informacion veraz y a la proteccion de intereses economicos.',
      'Interpretacion: en caso de conflicto entre traducciones, prevalece la version en espanol publicada en el sitio.',
      'Principio de licitud y transparencia: el usuario debe recibir informacion clara sobre que datos se tratan y con que finalidad. Por ello, cualquier formulario o canal de contacto debe explicar el objetivo de la solicitud y evitar pedir informacion innecesaria.',
      'Principio de proporcionalidad: solo se solicita la informacion estrictamente necesaria para cumplir con el servicio digital. Si un dato no es necesario para el alcance, no se requiere su entrega.',
      'Principio de calidad: los datos deben ser veraces, pertinentes y actualizados. El usuario puede corregir datos inexactos para evitar errores en la coordinacion del servicio.',
      'Principio de seguridad: se aplican medidas razonables para impedir accesos no autorizados, alteraciones o divulgacion indebida de datos personales, incluyendo control de acceso a canales y reduccion de exposicion publica.',
      'Principio de finalidad: los datos solo se usan para coordinar servicios y responder solicitudes. No se usan para fines incompatibles con esa finalidad.',
      'Principio de confidencialidad: la informacion compartida por el usuario se trata con discrecion. No se publica ni se comparte con terceros sin causa legal o consentimiento.',
      'Minimizacion de datos: se recomienda al usuario enviar solo la informacion necesaria, evitando datos sensibles. Esto reduce riesgos y protege la privacidad.',
      'Exactitud y correccion: si el usuario detecta errores en su informacion, puede solicitar correcciones por los canales oficiales.',
      'Responsabilidad del usuario: el usuario es responsable de proteger la informacion de su propio dispositivo, contrasenas y accesos locales. Se recomienda el uso de practicas basicas de seguridad.',
      'No uso para decisiones automatizadas: los datos no se usan para decisiones automatizadas con efectos legales o significativos sobre el usuario.',
      'Registro local: cuando se usa almacenamiento local, el usuario conserva el control y puede borrar su informacion en cualquier momento. No existe copia en servidores del sitio.',
      'Transparencia en comunicaciones: cualquier comunicacion externa sobre servicios digitales debe ser clara y sin promesas falsas. En caso de dudas, se recomienda pedir aclaraciones antes de iniciar un servicio.',
      'Contenido de terceros: si el usuario envia documentos de terceros, garantiza que tiene derecho a compartirlos y que no infringe derechos de autor o privacidad.',
      'Respaldo de archivos: se recomienda al usuario conservar copia de sus archivos originales. El sitio no garantiza almacenamiento permanente.',
      'Auditoria y mejora: la politica se revisa periodicamente para mejorar claridad y cumplimiento legal, sin afectar derechos del usuario.',
      'Notificaciones: si se producen cambios sustanciales, se podran comunicar por los canales disponibles o por avisos en el sitio.',
      'Canales de contacto: el usuario debe evitar compartir informacion innecesaria en canales publicos y usar solo los canales oficiales listados en el sitio.',
      'Limitacion de uso: no se realiza recoleccion oculta de datos ni se ejecutan tecnicas de rastreo invasivo.',
      'Compatibilidad con derechos de consumidor: la proteccion de datos se coordina con el derecho a informacion veraz y a la proteccion de intereses economicos.',
      'Interpretacion: en caso de conflicto entre traducciones, prevalece la version en espanol publicada en el sitio.',
      'Principio de licitud y transparencia: el usuario debe recibir informacion clara sobre que datos se tratan y con que finalidad. Por ello, cualquier formulario o canal de contacto debe explicar el objetivo de la solicitud y evitar pedir informacion innecesaria.',
      'Principio de proporcionalidad: solo se solicita la informacion estrictamente necesaria para cumplir con el servicio digital. Si un dato no es necesario para el alcance, no se requiere su entrega.',
      'Principio de calidad: los datos deben ser veraces, pertinentes y actualizados. El usuario puede corregir datos inexactos para evitar errores en la coordinacion del servicio.',
      'Principio de seguridad: se aplican medidas razonables para impedir accesos no autorizados, alteraciones o divulgacion indebida de datos personales, incluyendo control de acceso a canales y reduccion de exposicion publica.',
      'Principio de finalidad: los datos solo se usan para coordinar servicios y responder solicitudes. No se usan para fines incompatibles con esa finalidad.',
      'Principio de confidencialidad: la informacion compartida por el usuario se trata con discrecion. No se publica ni se comparte con terceros sin causa legal o consentimiento.',
      'Minimizacion de datos: se recomienda al usuario enviar solo la informacion necesaria, evitando datos sensibles. Esto reduce riesgos y protege la privacidad.',
      'Exactitud y correccion: si el usuario detecta errores en su informacion, puede solicitar correcciones por los canales oficiales.',
      'Responsabilidad del usuario: el usuario es responsable de proteger la informacion de su propio dispositivo, contrasenas y accesos locales. Se recomienda el uso de practicas basicas de seguridad.',
      'No uso para decisiones automatizadas: los datos no se usan para decisiones automatizadas con efectos legales o significativos sobre el usuario.',
      'Registro local: cuando se usa almacenamiento local, el usuario conserva el control y puede borrar su informacion en cualquier momento. No existe copia en servidores del sitio.',
      'Transparencia en comunicaciones: cualquier comunicacion externa sobre servicios digitales debe ser clara y sin promesas falsas. En caso de dudas, se recomienda pedir aclaraciones antes de iniciar un servicio.',
      'Contenido de terceros: si el usuario envia documentos de terceros, garantiza que tiene derecho a compartirlos y que no infringe derechos de autor o privacidad.',
      'Respaldo de archivos: se recomienda al usuario conservar copia de sus archivos originales. El sitio no garantiza almacenamiento permanente.',
      'Auditoria y mejora: la politica se revisa periodicamente para mejorar claridad y cumplimiento legal, sin afectar derechos del usuario.',
      'Notificaciones: si se producen cambios sustanciales, se podran comunicar por los canales disponibles o por avisos en el sitio.',
      'Canales de contacto: el usuario debe evitar compartir informacion innecesaria en canales publicos y usar solo los canales oficiales listados en el sitio.',
      'Limitacion de uso: no se realiza recoleccion oculta de datos ni se ejecutan tecnicas de rastreo invasivo.',
      'Compatibilidad con derechos de consumidor: la proteccion de datos se coordina con el derecho a informacion veraz y a la proteccion de intereses economicos.',
      'Interpretacion: en caso de conflicto entre traducciones, prevalece la version en espanol publicada en el sitio.',
      'Principio de licitud y transparencia: el usuario debe recibir informacion clara sobre que datos se tratan y con que finalidad. Por ello, cualquier formulario o canal de contacto debe explicar el objetivo de la solicitud y evitar pedir informacion innecesaria.',
    ],
  },
  garantia: {
    title: 'Garantia de Calidad',
    icon: BadgeCheck,
    body: [
      'SECCION 1 � OBJETIVO DE LA GARANTIA',
      'SECCION 2 � BASE LEGAL Y DERECHOS DEL CONSUMIDOR',
      'SECCION 3 � ALCANCE, PLAZO Y REVISIONES',
      'SECCION 4 � LIMITACIONES Y EXCLUSIONES',
      'SECCION 5 � PROCEDIMIENTO DE RECLAMACION',
      'SECCION 6 � CAMBIOS Y ACTUALIZACIONES','MASTER WEB ofrece servicios digitales con un estandar de calidad enfocado en claridad, precision, presentacion profesional y cumplimiento del alcance acordado. La garantia busca proteger al usuario cuando el resultado no coincida con lo pactado, y se inspira en el derecho del consumidor a recibir servicios de calidad e informacion veraz.',
      'Base legal en Republica Dominicana: se reconoce el derecho del consumidor a informacion objetiva, veraz y oportuna, asi como a bienes y servicios de calidad, conforme al articulo 53 de la Constitucion Dominicana y la Ley 358-05 de Proteccion al Consumidor. Estos principios guian la transparencia en precios, alcance y condiciones.',
      'Alcance del servicio: cada solicitud se define por un acuerdo especifico de alcance (tipo de servicio, formato, extension, idioma, fecha de entrega y revisiones incluidas). La garantia aplica solo a ese alcance pactado. Si el usuario solicita cambios fuera de alcance, se considerara un nuevo servicio o un ajuste adicional.',
      'Plazo de garantia: la garantia de revision se aplica por 24 horas despues de la entrega, salvo que se acuerde un plazo distinto por escrito. Durante ese periodo el usuario puede solicitar correcciones razonables relacionadas con el alcance original.',
      'Criterio de cumplimiento: se considera cumplido el servicio cuando el entregable coincide con el alcance acordado en formato, contenido y objetivos. Si falta una parte incluida en el alcance, el usuario puede solicitar ajuste dentro del plazo de garantia.',
      'Correcciones incluidas: la garantia cubre ajustes razonables de formato, ortografia, estilo, orden, consistencia y detalles previamente acordados. No cubre reescrituras completas ni cambios de objetivo que impliquen una nueva solicitud.',
      'Exclusiones: la garantia no cubre resultados academicos, comerciales o profesionales posteriores. MASTER WEB no puede garantizar calificaciones, ingresos o resultados derivados del uso del material, ya que esos resultados dependen de multiples factores externos.',
      'Materiales del usuario: el usuario es responsable de la calidad y veracidad de los insumos que aporta. Si los archivos o datos proporcionados tienen errores, la calidad del resultado puede verse afectada. En esos casos, la garantia cubre correcciones razonables, pero no reemplaza la falta de insumos adecuados.',
      'Transparencia de precios: los precios y condiciones se comunican de manera clara antes de iniciar el trabajo. Si existe un error material en el precio o la descripcion, se informara al usuario y se podra ajustar o cancelar la solicitud sin obligacion de ejecucion.',
      'Proceso de reclamacion: para solicitar revision, el usuario debe indicar el pedido, el aspecto a corregir y la relacion con el alcance original. La solicitud debe hacerse por el canal oficial. Las revisiones se atienden en orden y dentro de un plazo razonable.',
      'Tiempos de respuesta: el tiempo de respuesta a una reclamacion depende de la complejidad del ajuste. En general se procura responder en el menor tiempo posible y mantener comunicacion clara sobre el progreso.',
      'Cancelaciones: si el usuario decide cancelar antes de iniciar el trabajo, se puede cancelar sin penalidad. Si el trabajo ya inicio, se evaluara el avance para determinar un ajuste razonable. Como no se procesan pagos en el sitio, toda coordinacion se realiza por canales externos.',
      'Fuerza mayor: MASTER WEB no sera responsable por retrasos causados por eventos fuera de control razonable, como fallas de energia, caidas de internet, problemas generalizados en plataformas de terceros o desastres naturales. En esos casos se buscara una solucion proporcional.',
      'Limitacion de responsabilidad: la responsabilidad de MASTER WEB se limita al servicio digital contratado. No se asume responsabilidad por danos indirectos, perdidas de negocio, uso indebido del material o consecuencias derivadas del uso por terceros.',
      'Propiedad intelectual: el usuario recibe el derecho de uso del entregable para los fines acordados. El contenido base, plantillas o recursos propios pueden conservarse para uso interno. Si se requiere transferencia total de derechos, debe acordarse expresamente.',
      'Confidencialidad: cuando el usuario entrega informacion sensible para un trabajo, se busca manejarla con discrecion y no divulgarla. Se recomienda no enviar informacion sensible innecesaria. Los canales externos tienen sus propias politicas.',
      'Calidad y coherencia: el estandar de calidad incluye coherencia interna, claridad, buena presentacion y cumplimiento del objetivo. Se evita contenido enganoso, incorrecto o de baja calidad en la medida de lo posible, dentro del alcance solicitado.',
      'Limitaciones tecnicas: si un servicio requiere herramientas de terceros, su disponibilidad o limitaciones pueden afectar el resultado. En esos casos se informara al usuario y se buscaran alternativas razonables.',
      'Buena fe y colaboracion: la garantia se basa en colaboracion. El usuario debe comunicar de forma clara y respetuosa sus solicitudes. MASTER WEB se compromete a responder con buena fe y a ofrecer soluciones proporcionales.',
      'Actualizaciones de la garantia: las condiciones de garantia pueden ajustarse cuando cambien los servicios o la normativa aplicable. La version vigente sera la publicada en el sitio y aplicara a solicitudes futuras.',
      'Reclamaciones formales: el usuario conserva sus derechos como consumidor ante las autoridades competentes. Se promueve resolver diferencias por canales de contacto, con transparencia y buena fe, antes de escalar cualquier disputa.',
      'Evidencia de alcance: para evitar confusiones, se recomienda mantener constancia del alcance acordado, ya sea por mensaje o por el resumen del pedido enviado por el usuario.',
      'Ajustes menores: cambios menores como correcciones de estilo, ajustes de formato o reorganizacion ligera se atienden dentro del plazo de garantia.',
      'Ajustes mayores: cambios de objetivo, nuevo contenido, investigacion adicional o ampliaciones significativas no forman parte de la garantia y pueden requerir un nuevo acuerdo.',
      'Compatibilidad con derechos de consumidor: la garantia se interpreta de forma compatible con el derecho del consumidor a una reparacion oportuna y a una informacion veraz sobre las condiciones del servicio.',
      'Comunicacion clara: cualquier cambio de plazo o condicion se informa al usuario de forma previa, con explicacion simple y respetuosa.',
      'Servicio conforme a lo ofertado: el servicio entregado debe corresponder con lo descrito y acordado. En caso de diferencia material, se prioriza la correccion dentro del plazo.',
      'Uso responsable: el usuario debe usar el material de forma responsable y legal. El contenido no debe utilizarse para actividades prohibidas o que vulneren derechos de terceros.',
      'Tolerancia razonable: se reconocen margenes razonables en trabajos creativos. Las preferencias esteticas se atienden en la medida del alcance.',
      'Reprogramaciones: si el usuario no responde a tiempo, el cronograma puede ajustarse sin penalidad para MASTER WEB.',
      'Cargas de trabajo: en periodos de alta demanda, los tiempos pueden variar. Se informara antes de confirmar el servicio.',
      'No pagos en el sitio: cualquier tema de pago se coordina por canales externos. La garantia se aplica al servicio pactado, independientemente del canal de pago.',
      'Soporte y seguimiento: el usuario puede solicitar aclaraciones sobre el entregable. Estas aclaraciones no implican modificaciones, salvo que se detecte un error dentro del alcance.',
      'Equidad en soluciones: en caso de disputa se busca una solucion proporcional y justa, priorizando la satisfaccion razonable del usuario.',
      'Registro de cambios: cuando se realizan ajustes, se procura documentar los cambios para evitar ambiguedades.',
      'Proteccion de datos: la informacion del usuario usada para el servicio se maneja de forma discreta y con medidas razonables de proteccion.',
      'Compatibilidad tecnica: si el usuario solicita un formato especifico, debe indicarlo. La compatibilidad con herramientas externas depende de sus especificaciones.',
      'Entrega digital: las entregas se realizan en formato digital por canales acordados. El usuario debe confirmar recepcion para activar la garantia.',
      'Solicitudes urgentes: si se solicitan entregas urgentes, pueden aplicarse condiciones especiales previamente acordadas.',
      'Transparencia en revisiones: cada ajuste solicitado dentro del plazo de garantia se documenta de forma simple para que ambas partes entiendan lo que se corrige y lo que queda fuera de alcance.',
      'Calidad visual y formato: si el servicio incluye diseño, se garantiza consistencia visual con el estilo acordado y compatibilidad basica con los formatos solicitados.',
      'Sustitucion de entregable: si un entregable presenta un error material que no puede corregirse, se podra sustituir por una version corregida sin costo adicional.',
      'Servicio bajo acuerdo: toda garantia depende de la confirmacion previa del alcance. Si no existe confirmacion clara, se prioriza la aclaracion antes de ejecutar cambios.',
      'Interpretacion: si existe conflicto entre versiones, prevalece la version en espanol publicada en el sitio.',
      'Criterios de calidad: se consideran criterios basicos la claridad del texto, coherencia de ideas, ortografia correcta, formato profesional, cumplimiento de instrucciones y entrega en el tiempo acordado.',
      'Evidencia de alcance: para evitar confusiones, se recomienda mantener constancia del alcance acordado, ya sea por mensaje o por el resumen del pedido enviado por el usuario.',
      'Ajustes menores: cambios menores como correcciones de estilo, ajustes de formato o reorganizacion ligera se atienden dentro del plazo de garantia.',
      'Ajustes mayores: cambios de objetivo, nuevo contenido, investigacion adicional o ampliaciones significativas no forman parte de la garantia y pueden requerir un nuevo acuerdo.',
      'Compatibilidad con derechos de consumidor: la garantia se interpreta de forma compatible con el derecho del consumidor a una reparacion oportuna y a una informacion veraz sobre las condiciones del servicio.',
      'Comunicacion clara: cualquier cambio de plazo o condicion se informa al usuario de forma previa, con explicacion simple y respetuosa.',
      'Servicio conforme a lo ofertado: el servicio entregado debe corresponder con lo descrito y acordado. En caso de diferencia material, se prioriza la correccion dentro del plazo.',
      'Uso responsable: el usuario debe usar el material de forma responsable y legal. El contenido no debe utilizarse para actividades prohibidas o que vulneren derechos de terceros.',
      'Tolerancia razonable: se reconocen margenes razonables en trabajos creativos. Las preferencias esteticas se atienden en la medida del alcance.',
      'Reprogramaciones: si el usuario no responde a tiempo, el cronograma puede ajustarse sin penalidad para MASTER WEB.',
      'Cargas de trabajo: en periodos de alta demanda, los tiempos pueden variar. Se informara antes de confirmar el servicio.',
      'No pagos en el sitio: cualquier tema de pago se coordina por canales externos. La garantia se aplica al servicio pactado, independientemente del canal de pago.',
      'Soporte y seguimiento: el usuario puede solicitar aclaraciones sobre el entregable. Estas aclaraciones no implican modificaciones, salvo que se detecte un error dentro del alcance.',
      'Equidad en soluciones: en caso de disputa se busca una solucion proporcional y justa, priorizando la satisfaccion razonable del usuario.',
      'Registro de cambios: cuando se realizan ajustes, se procura documentar los cambios para evitar ambiguedades.',
      'Proteccion de datos: la informacion del usuario usada para el servicio se maneja de forma discreta y con medidas razonables de proteccion.',
      'Compatibilidad tecnica: si el usuario solicita un formato especifico, debe indicarlo. La compatibilidad con herramientas externas depende de sus especificaciones.',
      'Entrega digital: las entregas se realizan en formato digital por canales acordados. El usuario debe confirmar recepcion para activar la garantia.',
      'Solicitudes urgentes: si se solicitan entregas urgentes, pueden aplicarse condiciones especiales previamente acordadas.',
      'Interpretacion: si existe conflicto entre versiones, prevalece la version en espanol publicada en el sitio.',
      'Criterios de calidad: se consideran criterios basicos la claridad del texto, coherencia de ideas, ortografia correcta, formato profesional, cumplimiento de instrucciones y entrega en el tiempo acordado.',
      'Evidencia de alcance: para evitar confusiones, se recomienda mantener constancia del alcance acordado, ya sea por mensaje o por el resumen del pedido enviado por el usuario.',
      'Ajustes menores: cambios menores como correcciones de estilo, ajustes de formato o reorganizacion ligera se atienden dentro del plazo de garantia.',
      'Ajustes mayores: cambios de objetivo, nuevo contenido, investigacion adicional o ampliaciones significativas no forman parte de la garantia y pueden requerir un nuevo acuerdo.',
      'Compatibilidad con derechos de consumidor: la garantia se interpreta de forma compatible con el derecho del consumidor a una reparacion oportuna y a una informacion veraz sobre las condiciones del servicio.',
      'Comunicacion clara: cualquier cambio de plazo o condicion se informa al usuario de forma previa, con explicacion simple y respetuosa.',
      'Servicio conforme a lo ofertado: el servicio entregado debe corresponder con lo descrito y acordado. En caso de diferencia material, se prioriza la correccion dentro del plazo.',
      'Uso responsable: el usuario debe usar el material de forma responsable y legal. El contenido no debe utilizarse para actividades prohibidas o que vulneren derechos de terceros.',
      'Tolerancia razonable: se reconocen margenes razonables en trabajos creativos. Las preferencias esteticas se atienden en la medida del alcance.',
      'Reprogramaciones: si el usuario no responde a tiempo, el cronograma puede ajustarse sin penalidad para MASTER WEB.',
      'Cargas de trabajo: en periodos de alta demanda, los tiempos pueden variar. Se informara antes de confirmar el servicio.',
      'No pagos en el sitio: cualquier tema de pago se coordina por canales externos. La garantia se aplica al servicio pactado, independientemente del canal de pago.',
      'Soporte y seguimiento: el usuario puede solicitar aclaraciones sobre el entregable. Estas aclaraciones no implican modificaciones, salvo que se detecte un error dentro del alcance.',
      'Equidad en soluciones: en caso de disputa se busca una solucion proporcional y justa, priorizando la satisfaccion razonable del usuario.',
      'Registro de cambios: cuando se realizan ajustes, se procura documentar los cambios para evitar ambiguedades.',
      'Proteccion de datos: la informacion del usuario usada para el servicio se maneja de forma discreta y con medidas razonables de proteccion.',
      'Compatibilidad tecnica: si el usuario solicita un formato especifico, debe indicarlo. La compatibilidad con herramientas externas depende de sus especificaciones.',
      'Entrega digital: las entregas se realizan en formato digital por canales acordados. El usuario debe confirmar recepcion para activar la garantia.',
      'Solicitudes urgentes: si se solicitan entregas urgentes, pueden aplicarse condiciones especiales previamente acordadas.',
      'Interpretacion: si existe conflicto entre versiones, prevalece la version en espanol publicada en el sitio.',
      'Criterios de calidad: se consideran criterios basicos la claridad del texto, coherencia de ideas, ortografia correcta, formato profesional, cumplimiento de instrucciones y entrega en el tiempo acordado.',
      'Evidencia de alcance: para evitar confusiones, se recomienda mantener constancia del alcance acordado, ya sea por mensaje o por el resumen del pedido enviado por el usuario.',
      'Ajustes menores: cambios menores como correcciones de estilo, ajustes de formato o reorganizacion ligera se atienden dentro del plazo de garantia.',
      'Ajustes mayores: cambios de objetivo, nuevo contenido, investigacion adicional o ampliaciones significativas no forman parte de la garantia y pueden requerir un nuevo acuerdo.',
      'Compatibilidad con derechos de consumidor: la garantia se interpreta de forma compatible con el derecho del consumidor a una reparacion oportuna y a una informacion veraz sobre las condiciones del servicio.',
      'Comunicacion clara: cualquier cambio de plazo o condicion se informa al usuario de forma previa, con explicacion simple y respetuosa.',
      'Servicio conforme a lo ofertado: el servicio entregado debe corresponder con lo descrito y acordado. En caso de diferencia material, se prioriza la correccion dentro del plazo.',
      'Uso responsable: el usuario debe usar el material de forma responsable y legal. El contenido no debe utilizarse para actividades prohibidas o que vulneren derechos de terceros.',
      'Tolerancia razonable: se reconocen margenes razonables en trabajos creativos. Las preferencias esteticas se atienden en la medida del alcance.',
      'Reprogramaciones: si el usuario no responde a tiempo, el cronograma puede ajustarse sin penalidad para MASTER WEB.',
      'Cargas de trabajo: en periodos de alta demanda, los tiempos pueden variar. Se informara antes de confirmar el servicio.',
      'No pagos en el sitio: cualquier tema de pago se coordina por canales externos. La garantia se aplica al servicio pactado, independientemente del canal de pago.',
      'Soporte y seguimiento: el usuario puede solicitar aclaraciones sobre el entregable. Estas aclaraciones no implican modificaciones, salvo que se detecte un error dentro del alcance.',
      'Equidad en soluciones: en caso de disputa se busca una solucion proporcional y justa, priorizando la satisfaccion razonable del usuario.',
      'Registro de cambios: cuando se realizan ajustes, se procura documentar los cambios para evitar ambiguedades.',
      'Proteccion de datos: la informacion del usuario usada para el servicio se maneja de forma discreta y con medidas razonables de proteccion.',
      'Compatibilidad tecnica: si el usuario solicita un formato especifico, debe indicarlo. La compatibilidad con herramientas externas depende de sus especificaciones.',
      'Entrega digital: las entregas se realizan en formato digital por canales acordados. El usuario debe confirmar recepcion para activar la garantia.',
      'Solicitudes urgentes: si se solicitan entregas urgentes, pueden aplicarse condiciones especiales previamente acordadas.',
      'Interpretacion: si existe conflicto entre versiones, prevalece la version en espanol publicada en el sitio.',
      'Criterios de calidad: se consideran criterios basicos la claridad del texto, coherencia de ideas, ortografia correcta, formato profesional, cumplimiento de instrucciones y entrega en el tiempo acordado.',
      'Evidencia de alcance: para evitar confusiones, se recomienda mantener constancia del alcance acordado, ya sea por mensaje o por el resumen del pedido enviado por el usuario.',
      'Ajustes menores: cambios menores como correcciones de estilo, ajustes de formato o reorganizacion ligera se atienden dentro del plazo de garantia.',
      'Ajustes mayores: cambios de objetivo, nuevo contenido, investigacion adicional o ampliaciones significativas no forman parte de la garantia y pueden requerir un nuevo acuerdo.',
      'Compatibilidad con derechos de consumidor: la garantia se interpreta de forma compatible con el derecho del consumidor a una reparacion oportuna y a una informacion veraz sobre las condiciones del servicio.',
      'Comunicacion clara: cualquier cambio de plazo o condicion se informa al usuario de forma previa, con explicacion simple y respetuosa.',
      'Servicio conforme a lo ofertado: el servicio entregado debe corresponder con lo descrito y acordado. En caso de diferencia material, se prioriza la correccion dentro del plazo.',
      'Uso responsable: el usuario debe usar el material de forma responsable y legal. El contenido no debe utilizarse para actividades prohibidas o que vulneren derechos de terceros.',
      'Tolerancia razonable: se reconocen margenes razonables en trabajos creativos. Las preferencias esteticas se atienden en la medida del alcance.',
      'Reprogramaciones: si el usuario no responde a tiempo, el cronograma puede ajustarse sin penalidad para MASTER WEB.',
      'Cargas de trabajo: en periodos de alta demanda, los tiempos pueden variar. Se informara antes de confirmar el servicio.',
      'No pagos en el sitio: cualquier tema de pago se coordina por canales externos. La garantia se aplica al servicio pactado, independientemente del canal de pago.',
      'Soporte y seguimiento: el usuario puede solicitar aclaraciones sobre el entregable. Estas aclaraciones no implican modificaciones, salvo que se detecte un error dentro del alcance.',
      'Equidad en soluciones: en caso de disputa se busca una solucion proporcional y justa, priorizando la satisfaccion razonable del usuario.',
    ],
  },
};

const parseHash = () => {
  const hash = window.location.hash.replace('#', '').trim();
  if (hash === 'terminos' || hash === 'privacidad' || hash === 'garantia') return hash;
  return null;
};

export function Legal() {
  const [active, setActive] = useState<LegalSection>(null);

  useEffect(() => {
    const syncFromHash = () => {
      setActive(parseHash());
    };
    syncFromHash();
    window.addEventListener('hashchange', syncFromHash);
    return () => window.removeEventListener('hashchange', syncFromHash);
  }, []);

  useEffect(() => {
    document.body.style.overflow = active ? 'hidden' : '';
    return () => {
      document.body.style.overflow = '';
    };
  }, [active]);

  const close = () => {
    setActive(null);
    if (window.location.hash) {
      history.replaceState(null, '', window.location.pathname + window.location.search);
    }
  };

  const current = active ? sectionContent[active] : null;

  return (
    <section id="legal" className="section relative bg-black overflow-hidden py-32">
      <div className="absolute inset-0">
        <div className="absolute top-10 left-1/2 -translate-x-1/2 w-[900px] h-[900px] bg-blue-600/10 blur-[160px]" />
      </div>

      <div className="container relative z-10 px-6">
        <div className="text-center mb-12">
          <div className="inline-flex items-center gap-3 px-6 py-2 cinematic-glass rounded-full mb-6">
            <ShieldCheck className="w-4 h-4 text-white/70" />
            <span className="text-xs font-black uppercase tracking-[0.4em] text-white/50">
              Legal
            </span>
          </div>
          <h2 className="text-4xl md:text-6xl font-black text-white tracking-tighter">
            Información Legal
          </h2>
          <p className="text-white/50 max-w-2xl mx-auto mt-4">
            Los documentos están ocultos y se abren como una página dentro del sitio.
          </p>
        </div>

        <div className="max-w-3xl mx-auto grid grid-cols-1 md:grid-cols-3 gap-4">
          <a
            href="#terminos"
            className="px-6 py-4 rounded-2xl cinematic-glass text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-[0.3em]"
          >
            Términos
          </a>
          <a
            href="#privacidad"
            className="px-6 py-4 rounded-2xl cinematic-glass text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-[0.3em]"
          >
            Privacidad
          </a>
          <a
            href="#garantia"
            className="px-6 py-4 rounded-2xl cinematic-glass text-white/70 hover:text-white transition-colors text-xs font-black uppercase tracking-[0.3em]"
          >
            Garantía
          </a>
        </div>
      </div>

      {active && current && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/80 backdrop-blur-sm">
          <div className="relative max-w-3xl w-[90vw] max-h-[85vh] overflow-y-auto rounded-[2rem] bg-[#0b0b0f] border border-white/10 shadow-[0_40px_120px_rgba(0,0,0,0.65)] p-10">
            <button
              onClick={close}
              className="absolute top-6 right-6 w-10 h-10 rounded-full bg-white/10 hover:bg-white/20 text-white flex items-center justify-center"
              aria-label="Cerrar"
            >
              <X className="w-5 h-5" />
            </button>

            <div className="flex items-center gap-3 mb-8">
              <current.icon className="w-6 h-6 text-sky-400" />
              <h3 className="text-2xl md:text-3xl font-black text-white">{current.title}</h3>
            </div>

            <div className="space-y-4 text-white/70 text-sm leading-relaxed">
              {current.body.map((text, idx) => (
                <p key={idx}>{text}</p>
              ))}
            </div>
          </div>
        </div>
      )}
    </section>
  );
}





