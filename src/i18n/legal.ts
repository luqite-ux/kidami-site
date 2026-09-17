export type LegalSection = {
  title: string;
  body: string;
  items?: string[];
};

export type LegalPage = {
  eyebrow: string;
  title: string;
  seoTitle: string;
  seoDesc: string;
  sections: LegalSection[];
};

export type LegalDict = {
  updated: string;
  privacy: LegalPage;
  terms: LegalPage;
};

const privacyEn: LegalPage = {
  eyebrow: "Legal",
  title: "Privacy Policy",
  seoTitle: "Privacy Policy",
  seoDesc: "KIDAMI privacy policy — how we collect, use and protect your personal information when you visit our website.",
  sections: [
    {
      title: "1. Information We Collect",
      body: "We collect minimal information to provide you with the best experience on our website. This includes:",
      items: [
        "Contact information — when you submit feedback through our contact form (name, email, topic, message).",
        "Usage data — anonymous analytics about how visitors use our site (pages visited, time spent, device type).",
        "Email subscriptions — email addresses voluntarily provided for our newsletter.",
      ],
    },
    {
      title: "2. How We Use Your Information",
      body: "We use your information solely to:",
      items: [
        "Respond to your questions and feedback.",
        "Send newsletters and product updates (only if you opt in).",
        "Improve our website and product offerings.",
        "Ensure website security and prevent fraud.",
      ],
    },
    {
      title: "3. Information Sharing",
      body: "KIDAMI does not sell, trade, or rent your personal information to third parties. We only share data with trusted service providers who help us operate our website (e.g., hosting, analytics, email delivery), and only under strict confidentiality agreements.",
    },
    {
      title: "4. Cookies & Tracking",
      body: "We use cookies and similar technologies to understand how visitors interact with our site. You can disable cookies in your browser settings, though this may affect some site functionality. We do not use cookies to track you across other websites.",
    },
    {
      title: "5. Data Security",
      body: "We implement industry-standard security measures to protect your personal information. However, no method of transmission over the Internet is 100% secure. We strive to use commercially acceptable means to protect your data but cannot guarantee absolute security.",
    },
    {
      title: "6. Children's Privacy",
      body: "Our products are designed for children, but our website is intended for parents and guardians. We do not knowingly collect personal information from children under 13. If you believe we have inadvertently collected such information, please contact us immediately and we will delete it.",
    },
    {
      title: "7. Your Rights",
      body: "Depending on your location, you may have the right to access, correct, or delete your personal information. To exercise these rights, email us at support@kidami-ent.com.",
    },
    {
      title: "8. Changes to This Policy",
      body: "We may update this privacy policy from time to time. Any changes will be posted on this page with an updated revision date. We encourage you to review this policy periodically.",
    },
    {
      title: "9. Contact Us",
      body: "If you have any questions about this privacy policy, please contact us at support@kidami-ent.com.",
    },
  ],
};

const termsEn: LegalPage = {
  eyebrow: "Legal",
  title: "Terms of Service",
  seoTitle: "Terms of Service",
  seoDesc: "KIDAMI terms of service — rules and guidelines for using our website, purchasing products, and interacting with our brand.",
  sections: [
    {
      title: "1. Acceptance of Terms",
      body: "By accessing and using the KIDAMI website (kidami-ent.com), you agree to be bound by these Terms of Service. If you do not agree with any part of these terms, please discontinue use of the website immediately.",
    },
    {
      title: "2. About KIDAMI",
      body: "KIDAMI is a toy brand specializing in die cast metal toy cars and magnetic educational board games. Our products are sold through authorized third-party marketplaces including Amazon and Walmart. This website serves as our official brand portal, providing product information, educational content, and customer support.",
    },
    {
      title: "3. Product Purchases",
      body: 'All product purchases are processed through our authorized retail partners (Amazon and Walmart). KIDAMI does not directly process payments or fulfill orders through this website. When you click "Buy on Amazon" or similar links, you are redirected to the respective marketplace where their terms of service and privacy policies apply.',
    },
    {
      title: "4. Intellectual Property",
      body: "All content on this website — including text, images, logos, product descriptions, and design — is the property of KIDAMI or its licensors and is protected by copyright, trademark, and other intellectual property laws. You may not reproduce, distribute, or create derivative works without express written permission.",
    },
    {
      title: "5. User Content",
      body: "By submitting feedback, reviews, or other content through our website, you grant KIDAMI a non-exclusive, royalty-free, perpetual license to use, modify, and display that content for marketing, product improvement, and customer support purposes. You represent that you have the right to submit such content and that it does not violate any third-party rights.",
    },
    {
      title: "6. Product Safety & Age Recommendations",
      body: "All KIDAMI products undergo rigorous safety testing and meet or exceed ASTM F963 and CPC (Children's Product Certificate) standards. Age recommendations are clearly stated on each product page. Parents and guardians are responsible for selecting age-appropriate products and supervising children during play.",
    },
    {
      title: "7. Disclaimer of Warranties",
      body: 'This website and its content are provided "as is" without warranties of any kind, either express or implied. While we strive for accuracy, we do not guarantee that product descriptions, pricing, or availability information is always complete or current. Please verify details on the retail marketplace before purchasing.',
    },
    {
      title: "8. Limitation of Liability",
      body: "To the fullest extent permitted by law, KIDAMI shall not be liable for any indirect, incidental, special, or consequential damages arising from your use of this website or our products. Our total liability shall not exceed the purchase price of the specific product giving rise to the claim.",
    },
    {
      title: "9. Governing Law",
      body: "These terms shall be governed by and construed in accordance with the laws of the United States. Any disputes arising from these terms shall be resolved through good-faith negotiation, and if necessary, binding arbitration.",
    },
    {
      title: "10. Changes to These Terms",
      body: "We reserve the right to modify these terms at any time. Changes will be posted on this page with an updated revision date. Continued use of the website after changes constitutes acceptance of the revised terms.",
    },
    {
      title: "11. Contact Us",
      body: "For questions about these Terms of Service, please contact us at support@kidami-ent.com.",
    },
  ],
};

export const legalByLang: Record<string, LegalDict> = {
  en: { updated: "Last updated: September 2026", privacy: privacyEn, terms: termsEn },
  es: {
    updated: "Última actualización: septiembre de 2026",
    privacy: {
      eyebrow: "Legal",
      title: "Política de privacidad",
      seoTitle: "Política de privacidad",
      seoDesc: "Política de privacidad de KIDAMI: cómo recopilamos, usamos y protegemos tu información personal.",
      sections: [
        { title: "1. Información que recopilamos", body: "Recopilamos la mínima información necesaria para ofrecerte la mejor experiencia. Incluye:", items: ["Datos de contacto — cuando envías el formulario (nombre, correo, tema, mensaje).", "Datos de uso — analítica anónima (páginas, tiempo, dispositivo).", "Suscripciones — correos facilitados voluntariamente para el boletín."] },
        { title: "2. Cómo usamos tu información", body: "Usamos tu información únicamente para:", items: ["Responder a preguntas y comentarios.", "Enviar novedades si te suscribes.", "Mejorar el sitio y los productos.", "Proteger la web y prevenir fraudes."] },
        { title: "3. Compartir información", body: "KIDAMI no vende ni alquila tus datos. Solo los compartimos con proveedores de confianza (alojamiento, analítica, correo) bajo acuerdos de confidencialidad." },
        { title: "4. Cookies y seguimiento", body: "Usamos cookies para entender cómo se usa el sitio. Puedes desactivarlas en el navegador. No te rastreamos en otros sitios." },
        { title: "5. Seguridad de los datos", body: "Aplicamos medidas de seguridad habituales en el sector. Ninguna transmisión por Internet es 100% segura." },
        { title: "6. Privacidad de los niños", body: "Los productos son para niños, pero el sitio está pensado para padres y tutores. No recopilamos a sabiendas datos de menores de 13 años." },
        { title: "7. Tus derechos", body: "Según tu ubicación, puedes acceder, corregir o eliminar tus datos. Escríbenos a support@kidami-ent.com." },
        { title: "8. Cambios en esta política", body: "Podemos actualizar esta política. Los cambios se publicarán en esta página con una nueva fecha." },
        { title: "9. Contacto", body: "Si tienes preguntas sobre esta política, escríbenos a support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Legal",
      title: "Términos del servicio",
      seoTitle: "Términos del servicio",
      seoDesc: "Términos del servicio de KIDAMI para el uso del sitio y la compra de productos.",
      sections: [
        { title: "1. Aceptación", body: "Al usar kidami-ent.com aceptas estos términos. Si no estás de acuerdo, deja de usar el sitio." },
        { title: "2. Sobre KIDAMI", body: "KIDAMI es una marca de juguetes de coches de metal fundido y juegos de mesa magnéticos. Vendemos en Amazon y Walmart. Este sitio es el portal oficial de la marca." },
        { title: "3. Compras", body: "Las compras se procesan en Amazon y Walmart. Este sitio no cobra ni envía pedidos. Al pulsar comprar, aplican las políticas del marketplace." },
        { title: "4. Propiedad intelectual", body: "Textos, imágenes, logos y diseño son de KIDAMI o sus licenciantes. No se pueden reproducir sin permiso escrito." },
        { title: "5. Contenido del usuario", body: "Al enviar opiniones o comentarios, concedes a KIDAMI una licencia no exclusiva para usar ese contenido en marketing y soporte." },
        { title: "6. Seguridad y edad", body: "Los productos cumplen ASTM F963 y CPC. Las edades recomendadas aparecen en cada ficha. Los tutores deben supervisar el juego." },
        { title: "7. Exención de garantías", body: 'El sitio se ofrece "tal cual". Verifica precios y disponibilidad en el marketplace antes de comprar.' },
        { title: "8. Limitación de responsabilidad", body: "En la medida permitida por la ley, KIDAMI no responde de daños indirectos. La responsabilidad no superará el precio del producto." },
        { title: "9. Ley aplicable", body: "Estos términos se rigen por las leyes de Estados Unidos. Los conflictos se resolverán de buena fe y, si hace falta, por arbitraje." },
        { title: "10. Cambios", body: "Podemos modificar estos términos. Seguir usando el sitio implica aceptarlos." },
        { title: "11. Contacto", body: "Para dudas sobre estos términos: support@kidami-ent.com." },
      ],
    },
  },
  pt: {
    updated: "Última atualização: setembro de 2026",
    privacy: {
      eyebrow: "Legal",
      title: "Política de Privacidade",
      seoTitle: "Política de Privacidade",
      seoDesc: "Política de privacidade da KIDAMI — como recolhemos, usamos e protegemos os seus dados.",
      sections: [
        { title: "1. Informações que recolhemos", body: "Recolhemos o mínimo necessário para uma boa experiência, incluindo:", items: ["Contacto — quando envia o formulário (nome, e-mail, tema, mensagem).", "Dados de utilização — análises anónimas.", "Newsletters — e-mails fornecidos voluntariamente."] },
        { title: "2. Como usamos as informações", body: "Usamos os dados apenas para:", items: ["Responder a perguntas.", "Enviar novidades se subscrever.", "Melhorar o site e os produtos.", "Garantir segurança e prevenir fraude."] },
        { title: "3. Partilha de dados", body: "A KIDAMI não vende os seus dados. Só os partilhamos com prestadores de confiança sob confidencialidade." },
        { title: "4. Cookies", body: "Usamos cookies para perceber o uso do site. Pode desativá-los no browser. Não o seguimos noutros sites." },
        { title: "5. Segurança", body: "Aplicamos medidas padrão do setor. Nenhuma transmissão na Internet é 100% segura." },
        { title: "6. Privacidade das crianças", body: "Os produtos são para crianças, mas o site destina-se a pais e tutores. Não recolhemos de propósito dados de menores de 13 anos." },
        { title: "7. Os seus direitos", body: "Pode pedir acesso, correção ou apagamento dos dados em support@kidami-ent.com." },
        { title: "8. Alterações", body: "Podemos atualizar esta política. As mudanças serão publicadas nesta página." },
        { title: "9. Contacto", body: "Dúvidas: support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Legal",
      title: "Termos de Serviço",
      seoTitle: "Termos de Serviço",
      seoDesc: "Termos de serviço da KIDAMI para uso do site e compra de produtos.",
      sections: [
        { title: "1. Aceitação", body: "Ao usar kidami-ent.com, aceita estes termos. Se discordar, deixe de usar o site." },
        { title: "2. Sobre a KIDAMI", body: "A KIDAMI faz carrinhos de metal fundido e jogos de tabuleiro magnéticos, vendidos na Amazon e Walmart. Este é o portal oficial da marca." },
        { title: "3. Compras", body: "As compras são processadas na Amazon e Walmart. Este site não cobra nem envia encomendas." },
        { title: "4. Propriedade intelectual", body: "Conteúdos do site pertencem à KIDAMI. Não reproduza sem autorização escrita." },
        { title: "5. Conteúdo do utilizador", body: "Ao enviar opiniões, concede à KIDAMI licença para usar esse conteúdo em marketing e apoio." },
        { title: "6. Segurança e idade", body: "Os produtos cumprem ASTM F963 e CPC. Os tutores devem escolher a idade certa e supervisionar." },
        { title: "7. Exclusão de garantias", body: "O site é fornecido «como está». Confirme detalhes no marketplace antes de comprar." },
        { title: "8. Limitação de responsabilidade", body: "Na medida da lei, a KIDAMI não responde por danos indiretos. A responsabilidade não excede o preço do produto." },
        { title: "9. Lei aplicável", body: "Estes termos regem-se pelas leis dos Estados Unidos." },
        { title: "10. Alterações", body: "Podemos alterar os termos. Continuar a usar o site implica aceitação." },
        { title: "11. Contacto", body: "Dúvidas: support@kidami-ent.com." },
      ],
    },
  },
  fr: {
    updated: "Dernière mise à jour : septembre 2026",
    privacy: {
      eyebrow: "Mentions légales",
      title: "Politique de confidentialité",
      seoTitle: "Politique de confidentialité",
      seoDesc: "Politique de confidentialité KIDAMI — collecte, usage et protection de vos données.",
      sections: [
        { title: "1. Données collectées", body: "Nous collectons le minimum nécessaire, notamment :", items: ["Coordonnées — via le formulaire (nom, e-mail, sujet, message).", "Données d’usage — statistiques anonymes.", "Newsletters — e-mails fournis volontairement."] },
        { title: "2. Utilisation", body: "Nous utilisons vos données uniquement pour :", items: ["Répondre à vos questions.", "Envoyer des actualités si vous êtes inscrit.", "Améliorer le site et les produits.", "Assurer la sécurité du site."] },
        { title: "3. Partage", body: "KIDAMI ne vend pas vos données. Nous les partageons seulement avec des prestataires de confiance sous confidentialité." },
        { title: "4. Cookies", body: "Des cookies aident à comprendre l’usage du site. Vous pouvez les désactiver. Nous ne vous suivons pas sur d’autres sites." },
        { title: "5. Sécurité", body: "Nous appliquons des mesures standard. Aucune transmission Internet n’est totalement sûre." },
        { title: "6. Enfants", body: "Les jouets sont pour les enfants, le site s’adresse aux parents. Nous ne collectons pas sciemment de données d’enfants de moins de 13 ans." },
        { title: "7. Vos droits", body: "Vous pouvez demander l’accès, la correction ou la suppression à support@kidami-ent.com." },
        { title: "8. Modifications", body: "Cette politique peut être mise à jour. Les changements seront publiés ici." },
        { title: "9. Contact", body: "Questions : support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Mentions légales",
      title: "Conditions d’utilisation",
      seoTitle: "Conditions d’utilisation",
      seoDesc: "Conditions d’utilisation du site KIDAMI.",
      sections: [
        { title: "1. Acceptation", body: "En utilisant kidami-ent.com, vous acceptez ces conditions. Sinon, quittez le site." },
        { title: "2. À propos de KIDAMI", body: "KIDAMI conçoit des voitures en métal moulé et des jeux de société magnétiques, vendus sur Amazon et Walmart. Ce site est le portail officiel de la marque." },
        { title: "3. Achats", body: "Les achats passent par Amazon et Walmart. Ce site n’encaisse pas les paiements et n’expédie pas les commandes." },
        { title: "4. Propriété intellectuelle", body: "Les contenus du site appartiennent à KIDAMI. Toute reproduction sans accord écrit est interdite." },
        { title: "5. Contenus utilisateurs", body: "En envoyant un avis, vous accordez à KIDAMI une licence pour l’utiliser à des fins marketing et support." },
        { title: "6. Sécurité et âge", body: "Les produits respectent ASTM F963 et CPC. Les adultes choisissent l’âge adapté et supervisent le jeu." },
        { title: "7. Absence de garantie", body: "Le site est fourni « en l’état ». Vérifiez les détails sur le marketplace avant d’acheter." },
        { title: "8. Responsabilité", body: "Dans les limites de la loi, KIDAMI n’est pas responsable des dommages indirects. La responsabilité ne dépasse pas le prix du produit." },
        { title: "9. Droit applicable", body: "Ces conditions sont régies par le droit des États-Unis." },
        { title: "10. Modifications", body: "Nous pouvons modifier ces conditions. Continuer à utiliser le site vaut acceptation." },
        { title: "11. Contact", body: "Questions : support@kidami-ent.com." },
      ],
    },
  },
  ar: {
    updated: "آخر تحديث: سبتمبر 2026",
    privacy: {
      eyebrow: "قانوني",
      title: "سياسة الخصوصية",
      seoTitle: "سياسة الخصوصية",
      seoDesc: "سياسة خصوصية KIDAMI — كيف نجمع معلوماتك الشخصية ونستخدمها ونحميها.",
      sections: [
        { title: "1. المعلومات التي نجمعها", body: "نجمع الحد الأدنى من المعلومات لتقديم أفضل تجربة، ويشمل ذلك:", items: ["بيانات التواصل — عند إرسال نموذج التواصل (الاسم والبريد والموضوع والرسالة).", "بيانات الاستخدام — تحليلات مجهولة عن زيارة الموقع.", "النشرة — عناوين البريد المقدمة طوعًا."] },
        { title: "2. كيف نستخدم معلوماتك", body: "نستخدم معلوماتك فقط من أجل:", items: ["الرد على أسئلتك وملاحظاتك.", "إرسال التحديثات إذا اشتركت.", "تحسين الموقع والمنتجات.", "حماية الموقع ومنع الاحتيال."] },
        { title: "3. مشاركة المعلومات", body: "لا تبيع KIDAMI بياناتك الشخصية. نشاركها فقط مع مزودي خدمة موثوقين بموجب اتفاقيات سرية." },
        { title: "4. ملفات تعريف الارتباط", body: "نستخدم ملفات تعريف الارتباط لفهم استخدام الموقع. يمكنك تعطيلها من المتصفح. لا نتتبّعك عبر مواقع أخرى." },
        { title: "5. أمن البيانات", body: "نطبّق إجراءات أمنية معتادة في المجال. لا توجد وسيلة نقل عبر الإنترنت آمنة بنسبة 100٪." },
        { title: "6. خصوصية الأطفال", body: "المنتجات مصممة للأطفال، لكن الموقع موجّه للآباء والأوصياء. لا نجمع عن علم بيانات لمن هم دون 13 عامًا." },
        { title: "7. حقوقك", body: "قد يحق لك الوصول إلى بياناتك أو تصحيحها أو حذفها. راسلنا على support@kidami-ent.com." },
        { title: "8. تغييرات السياسة", body: "قد نحدّث هذه السياسة. ستُنشر التغييرات في هذه الصفحة مع تاريخ محدّث." },
        { title: "9. تواصل معنا", body: "لأي سؤال حول سياسة الخصوصية: support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "قانوني",
      title: "شروط الخدمة",
      seoTitle: "شروط الخدمة",
      seoDesc: "شروط خدمة KIDAMI لاستخدام الموقع وشراء المنتجات.",
      sections: [
        { title: "1. قبول الشروط", body: "باستخدامك لموقع kidami-ent.com فإنك توافق على هذه الشروط. إن لم توافق فتوقف عن استخدام الموقع." },
        { title: "2. عن KIDAMI", body: "KIDAMI علامة لألعاب السيارات المعدنية المصبوبة وألعاب الطاولة المغناطيسية، وتُباع عبر Amazon وWalmart. هذا الموقع هو البوابة الرسمية للعلامة." },
        { title: "3. عمليات الشراء", body: "تتم عمليات الشراء عبر Amazon وWalmart. لا نعالج المدفوعات ولا نشحن الطلبات مباشرة من هذا الموقع." },
        { title: "4. الملكية الفكرية", body: "محتوى الموقع ملك لـ KIDAMI. لا يجوز نسخه دون إذن كتابي." },
        { title: "5. محتوى المستخدم", body: "بإرسال ملاحظات أو تقييمات تمنح KIDAMI ترخيصًا غير حصري لاستخدام ذلك المحتوى في التسويق والدعم." },
        { title: "6. السلامة والعمر", body: "تستوفي المنتجات معياري ASTM F963 وCPC. يتحمل الأوصياء اختيار المنتج المناسب للعمر والإشراف أثناء اللعب." },
        { title: "7. إخلاء الضمانات", body: "يُقدَّم الموقع «كما هو». يُرجى التحقق من التفاصيل في المتجر قبل الشراء." },
        { title: "8. تحديد المسؤولية", body: "في الحدود التي يسمح بها القانون، لا تتحمل KIDAMI الأضرار غير المباشرة. ولا تتجاوز المسؤولية سعر المنتج." },
        { title: "9. القانون الحاكم", body: "تخضع هذه الشروط لقوانين الولايات المتحدة." },
        { title: "10. تغيير الشروط", body: "يجوز تعديل هذه الشروط. استمرار استخدام الموقع يعني قبول النسخة المحدّثة." },
        { title: "11. تواصل معنا", body: "لأسئلة شروط الخدمة: support@kidami-ent.com." },
      ],
    },
  },
  de: {
    updated: "Zuletzt aktualisiert: September 2026",
    privacy: {
      eyebrow: "Rechtliches",
      title: "Datenschutzerklärung",
      seoTitle: "Datenschutzerklärung",
      seoDesc: "Datenschutzerklärung von KIDAMI — Erhebung, Nutzung und Schutz Ihrer Daten.",
      sections: [
        { title: "1. Welche Daten wir erheben", body: "Wir erheben nur das Nötigste, darunter:", items: ["Kontaktdaten — über das Formular (Name, E-Mail, Thema, Nachricht).", "Nutzungsdaten — anonyme Analysen.", "Newsletter — freiwillig angegebene E-Mail-Adressen."] },
        { title: "2. Verwendung", body: "Wir nutzen Ihre Daten ausschließlich, um:", items: ["Fragen zu beantworten.", "Updates zu senden, wenn Sie zustimmen.", "Website und Produkte zu verbessern.", "Sicherheit zu gewährleisten."] },
        { title: "3. Weitergabe", body: "KIDAMI verkauft Ihre Daten nicht. Weitergabe nur an vertrauenswürdige Dienstleister unter Vertraulichkeit." },
        { title: "4. Cookies", body: "Cookies helfen uns, die Nutzung zu verstehen. Sie können sie im Browser deaktivieren." },
        { title: "5. Datensicherheit", body: "Wir setzen branchenübliche Schutzmaßnahmen ein. Keine Internetübertragung ist zu 100 % sicher." },
        { title: "6. Datenschutz von Kindern", body: "Die Produkte sind für Kinder, die Website richtet sich an Eltern. Wir erheben wissentlich keine Daten von Kindern unter 13 Jahren." },
        { title: "7. Ihre Rechte", body: "Sie können Auskunft, Berichtigung oder Löschung verlangen: support@kidami-ent.com." },
        { title: "8. Änderungen", body: "Diese Erklärung kann aktualisiert werden. Änderungen erscheinen auf dieser Seite." },
        { title: "9. Kontakt", body: "Fragen: support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Rechtliches",
      title: "Nutzungsbedingungen",
      seoTitle: "Nutzungsbedingungen",
      seoDesc: "Nutzungsbedingungen der KIDAMI-Website.",
      sections: [
        { title: "1. Annahme", body: "Mit der Nutzung von kidami-ent.com akzeptieren Sie diese Bedingungen." },
        { title: "2. Über KIDAMI", body: "KIDAMI fertigt Die-Cast-Metallautos und magnetische Brettspiele und verkauft über Amazon und Walmart. Diese Website ist das offizielle Markenportal." },
        { title: "3. Käufe", body: "Käufe laufen über Amazon und Walmart. Diese Website nimmt keine Zahlungen entgegen und versendet keine Bestellungen." },
        { title: "4. Geistiges Eigentum", body: "Inhalte der Website gehören KIDAMI. Vervielfältigung nur mit schriftlicher Erlaubnis." },
        { title: "5. Nutzerinhalte", body: "Mit dem Absenden von Feedback räumen Sie KIDAMI eine nicht-exklusive Lizenz zur Nutzung ein." },
        { title: "6. Sicherheit und Alter", body: "Produkte erfüllen ASTM F963 und CPC. Erziehungsberechtigte wählen altersgerechte Produkte und beaufsichtigen das Spiel." },
        { title: "7. Gewährleistungsausschluss", body: "Die Website wird „wie besehen“ bereitgestellt. Prüfen Sie Details im Marktplatz vor dem Kauf." },
        { title: "8. Haftung", body: "Soweit gesetzlich zulässig haftet KIDAMI nicht für indirekte Schäden. Die Haftung übersteigt nicht den Produktpreis." },
        { title: "9. Anwendbares Recht", body: "Es gilt das Recht der Vereinigten Staaten." },
        { title: "10. Änderungen", body: "Wir können diese Bedingungen ändern. Die weitere Nutzung gilt als Zustimmung." },
        { title: "11. Kontakt", body: "Fragen: support@kidami-ent.com." },
      ],
    },
  },
  ja: {
    updated: "最終更新：2026年9月",
    privacy: {
      eyebrow: "法務",
      title: "プライバシーポリシー",
      seoTitle: "プライバシーポリシー",
      seoDesc: "KIDAMIのプライバシーポリシー。個人情報の収集・利用・保護について。",
      sections: [
        { title: "1. 収集する情報", body: "より良い体験のために必要最小限の情報を収集します。", items: ["お問い合わせ（氏名、メール、件名、本文）。", "利用データ（閲覧ページ、滞在時間、端末など匿名分析）。", "ニュースレター用に任意でいただいたメールアドレス。"] },
        { title: "2. 利用目的", body: "情報は次の目的にのみ使用します。", items: ["お問い合わせへの回答。", "同意いただいた場合の最新情報の送信。", "サイトと製品の改善。", "セキュリティと不正防止。"] },
        { title: "3. 第三者提供", body: "KIDAMIは個人情報を販売しません。運営に必要な信頼できる委託先に限り、秘密保持契約のもとで共有します。" },
        { title: "4. Cookie", body: "サイト利用の把握にCookieを使います。ブラウザで無効にできます。他サイトを横断して追跡しません。" },
        { title: "5. 安全管理", body: "業界標準の対策を講じますが、インターネット上の送信を100%保証することはできません。" },
        { title: "6. 子どものプライバシー", body: "製品は子ども向けですが、本サイトは保護者向けです。13歳未満から意図的に個人情報を集めません。" },
        { title: "7. あなたの権利", body: "所在地により、開示・訂正・削除を請求できます。support@kidami-ent.com までご連絡ください。" },
        { title: "8. 変更", body: "本ポリシーは改定することがあります。本ページに改定日とともに掲載します。" },
        { title: "9. お問い合わせ", body: "ご質問は support@kidami-ent.com まで。" },
      ],
    },
    terms: {
      eyebrow: "法務",
      title: "利用規約",
      seoTitle: "利用規約",
      seoDesc: "KIDAMIウェブサイトの利用規約。",
      sections: [
        { title: "1. 同意", body: "kidami-ent.com の利用により、本規約に同意したものとみなします。" },
        { title: "2. KIDAMIについて", body: "KIDAMIはダイキャスト金属ミニカーとマグネットボードゲームのブランドで、AmazonとWalmartで販売しています。本サイトは公式ブランドポータルです。" },
        { title: "3. 購入", body: "購入はAmazon / Walmartで処理されます。本サイトでは決済・発送を行いません。" },
        { title: "4. 知的財産", body: "本サイトの文章・画像・ロゴ等はKIDAMIに帰属します。書面の許可なく複製できません。" },
        { title: "5. ユーザーコンテンツ", body: "フィードバック送信により、KIDAMIはその内容をマーケティング等に利用できる非独占的ライセンスを得ます。" },
        { title: "6. 安全と対象年齢", body: "製品はASTM F963およびCPCに適合します。保護者は年齢に合う製品を選び、遊びを監督してください。" },
        { title: "7. 免責", body: "本サイトは現状有姿で提供されます。購入前に販売ページで詳細をご確認ください。" },
        { title: "8. 責任の制限", body: "法律で認められる範囲で、間接損害には責任を負いません。責任上限は当該製品の購入代金です。" },
        { title: "9. 準拠法", body: "本規約はアメリカ合衆国の法令に準拠します。" },
        { title: "10. 変更", body: "本規約は改定できます。改定後の利用は同意とみなします。" },
        { title: "11. お問い合わせ", body: "ご質問は support@kidami-ent.com まで。" },
      ],
    },
  },
  ru: {
    updated: "Последнее обновление: сентябрь 2026",
    privacy: {
      eyebrow: "Правовая информация",
      title: "Политика конфиденциальности",
      seoTitle: "Политика конфиденциальности",
      seoDesc: "Политика конфиденциальности KIDAMI — сбор, использование и защита персональных данных.",
      sections: [
        { title: "1. Какие данные мы собираем", body: "Мы собираем минимум данных, в том числе:", items: ["Контакты — при отправке формы (имя, e-mail, тема, сообщение).", "Данные об использовании — анонимная аналитика.", "Рассылка — адреса, указанные добровольно."] },
        { title: "2. Как мы используем данные", body: "Данные нужны только чтобы:", items: ["Отвечать на вопросы.", "Присылать новости при подписке.", "Улучшать сайт и продукты.", "Обеспечивать безопасность."] },
        { title: "3. Передача данных", body: "KIDAMI не продаёт ваши данные. Передаём их только проверенным подрядчикам по договору конфиденциальности." },
        { title: "4. Файлы cookie", body: "Cookie помогают понять, как пользуются сайтом. Их можно отключить в браузере." },
        { title: "5. Безопасность", body: "Мы применяем отраслевые меры защиты. Ни одна передача в интернете не безопасна на 100%." },
        { title: "6. Конфиденциальность детей", body: "Игрушки для детей, сайт — для родителей. Мы сознательно не собираем данные детей младше 13 лет." },
        { title: "7. Ваши права", body: "Вы можете запросить доступ, исправление или удаление: support@kidami-ent.com." },
        { title: "8. Изменения", body: "Политика может обновляться. Изменения публикуются на этой странице." },
        { title: "9. Контакты", body: "Вопросы: support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Правовая информация",
      title: "Условия использования",
      seoTitle: "Условия использования",
      seoDesc: "Условия использования сайта KIDAMI.",
      sections: [
        { title: "1. Принятие", body: "Используя kidami-ent.com, вы принимаете эти условия." },
        { title: "2. О KIDAMI", body: "KIDAMI — бренд литых металлических машинок и магнитных настольных игр. Продажи через Amazon и Walmart. Этот сайт — официальный портал бренда." },
        { title: "3. Покупки", body: "Заказы оформляются на Amazon и Walmart. Сайт не принимает оплату и не отправляет товары." },
        { title: "4. Интеллектуальная собственность", body: "Контент сайта принадлежит KIDAMI. Копирование без письменного разрешения запрещено." },
        { title: "5. Контент пользователей", body: "Отправляя отзыв, вы даёте KIDAMI неисключительную лицензию на его использование." },
        { title: "6. Безопасность и возраст", body: "Продукция соответствует ASTM F963 и CPC. Родители выбирают возраст и следят за игрой." },
        { title: "7. Отказ от гарантий", body: "Сайт предоставляется «как есть». Перед покупкой проверяйте данные на маркетплейсе." },
        { title: "8. Ограничение ответственности", body: "В пределах закона KIDAMI не отвечает за косвенный ущерб. Ответственность не превышает цену товара." },
        { title: "9. Применимое право", body: "Условия регулируются законодательством США." },
        { title: "10. Изменения", body: "Мы можем менять условия. Продолжение использования означает согласие." },
        { title: "11. Контакты", body: "Вопросы: support@kidami-ent.com." },
      ],
    },
  },
  it: {
    updated: "Ultimo aggiornamento: settembre 2026",
    privacy: {
      eyebrow: "Legale",
      title: "Informativa sulla privacy",
      seoTitle: "Informativa sulla privacy",
      seoDesc: "Informativa privacy KIDAMI: raccolta, uso e tutela dei dati personali.",
      sections: [
        { title: "1. Dati che raccogliamo", body: "Raccogliamo il minimo indispensabile, tra cui:", items: ["Contatti — dal modulo (nome, e-mail, tema, messaggio).", "Dati di utilizzo — analitiche anonime.", "Newsletter — e-mail fornite volontariamente."] },
        { title: "2. Uso dei dati", body: "Usiamo i dati solo per:", items: ["Rispondere alle domande.", "Inviare aggiornamenti se ti iscrivi.", "Migliorare sito e prodotti.", "Garantire la sicurezza."] },
        { title: "3. Condivisione", body: "KIDAMI non vende i tuoi dati. Li condividiamo solo con fornitori fidati sotto riservatezza." },
        { title: "4. Cookie", body: "I cookie ci aiutano a capire l’uso del sito. Puoi disattivarli nel browser." },
        { title: "5. Sicurezza", body: "Adottiamo misure di settore. Nessuna trasmissione in rete è sicura al 100%." },
        { title: "6. Privacy dei minori", body: "I prodotti sono per bambini, il sito è per genitori. Non raccogliamo consapevolmente dati di minori di 13 anni." },
        { title: "7. I tuoi diritti", body: "Puoi chiedere accesso, correzione o cancellazione a support@kidami-ent.com." },
        { title: "8. Modifiche", body: "Possiamo aggiornare questa informativa. Le modifiche compariranno in questa pagina." },
        { title: "9. Contatti", body: "Domande: support@kidami-ent.com." },
      ],
    },
    terms: {
      eyebrow: "Legale",
      title: "Termini di servizio",
      seoTitle: "Termini di servizio",
      seoDesc: "Termini di servizio del sito KIDAMI.",
      sections: [
        { title: "1. Accettazione", body: "Usando kidami-ent.com accetti questi termini." },
        { title: "2. Su KIDAMI", body: "KIDAMI produce auto in metallo pressofuso e giochi da tavolo magnetici, in vendita su Amazon e Walmart. Questo è il portale ufficiale del marchio." },
        { title: "3. Acquisti", body: "Gli acquisti passano da Amazon e Walmart. Questo sito non elabora pagamenti né spedisce ordini." },
        { title: "4. Proprietà intellettuale", body: "I contenuti del sito appartengono a KIDAMI. Vietata la riproduzione senza autorizzazione scritta." },
        { title: "5. Contenuti utente", body: "Inviando un feedback concedi a KIDAMI una licenza non esclusiva per usarli." },
        { title: "6. Sicurezza ed età", body: "I prodotti rispettano ASTM F963 e CPC. I genitori scelgono l’età e supervisionano il gioco." },
        { title: "7. Esclusione di garanzie", body: "Il sito è fornito «così com’è». Verifica i dettagli sul marketplace prima dell’acquisto." },
        { title: "8. Limitazione di responsabilità", body: "Nei limiti di legge KIDAMI non risponde di danni indiretti. La responsabilità non supera il prezzo del prodotto." },
        { title: "9. Legge applicabile", body: "Questi termini sono regolati dalle leggi degli Stati Uniti." },
        { title: "10. Modifiche", body: "Possiamo modificare i termini. L’uso continuato vale come accettazione." },
        { title: "11. Contatti", body: "Domande: support@kidami-ent.com." },
      ],
    },
  },
  ko: {
    updated: "최종 업데이트: 2026년 9월",
    privacy: {
      eyebrow: "법적 고지",
      title: "개인정보 처리방침",
      seoTitle: "개인정보 처리방침",
      seoDesc: "KIDAMI 개인정보 처리방침 — 개인정보의 수집, 이용 및 보호.",
      sections: [
        { title: "1. 수집하는 정보", body: "더 나은 이용을 위해 최소한의 정보를 수집합니다.", items: ["문의 정보 — 양식 제출 시(이름, 이메일, 주제, 내용).", "이용 데이터 — 익명 분석.", "뉴스레터 — 자발적으로 제공한 이메일."] },
        { title: "2. 이용 목적", body: "정보는 다음 목적으로만 사용합니다.", items: ["문의 답변.", "수신 동의한 경우 소식 발송.", "사이트와 제품 개선.", "보안 및 부정 이용 방지."] },
        { title: "3. 제3자 제공", body: "KIDAMI는 개인정보를 판매하지 않습니다. 운영에 필요한 신뢰할 수 있는 수탁자에게만 비밀유지 계약 하에 공유합니다." },
        { title: "4. 쿠키", body: "사이트 이용을 이해하기 위해 쿠키를 사용합니다. 브라우저에서 끌 수 있습니다." },
        { title: "5. 보안", body: "업계 표준 보안을 적용합니다. 인터넷 전송은 100% 안전하다고 보장할 수 없습니다." },
        { title: "6. 아동 개인정보", body: "제품은 아동용이나 웹사이트는 보호자용입니다. 13세 미만의 정보를 고의로 수집하지 않습니다." },
        { title: "7. 권리", body: "열람·정정·삭제를 요청할 수 있습니다. support@kidami-ent.com" },
        { title: "8. 변경", body: "본 방침은 개정될 수 있으며 이 페이지에 게시됩니다." },
        { title: "9. 문의", body: "문의: support@kidami-ent.com" },
      ],
    },
    terms: {
      eyebrow: "법적 고지",
      title: "이용약관",
      seoTitle: "이용약관",
      seoDesc: "KIDAMI 웹사이트 이용약관.",
      sections: [
        { title: "1. 동의", body: "kidami-ent.com을 이용하면 본 약관에 동의한 것으로 봅니다." },
        { title: "2. KIDAMI 소개", body: "KIDAMI는 다이캐스트 메탈 자동차와 자석 보드게임을 만들며 Amazon과 Walmart에서 판매합니다. 이 사이트는 공식 브랜드 포털입니다." },
        { title: "3. 구매", body: "구매는 Amazon과 Walmart에서 처리됩니다. 본 사이트는 결제·배송을 하지 않습니다." },
        { title: "4. 지식재산권", body: "사이트 콘텐츠는 KIDAMI 소유입니다. 서면 허가 없이 복제할 수 없습니다." },
        { title: "5. 사용자 콘텐츠", body: "후기를 제출하면 KIDAMI가 마케팅과 고객 지원에 사용할 수 있는 비독점 라이선스를 부여합니다." },
        { title: "6. 안전과 연령", body: "제품은 ASTM F963 및 CPC를 충족합니다. 보호자가 연령에 맞는 제품을 고르고 놀이를 감독해야 합니다." },
        { title: "7. 보증 부인", body: "사이트는 있는 그대로 제공됩니다. 구매 전 마켓플레이스에서 확인하세요." },
        { title: "8. 책임 제한", body: "법이 허용하는 범위에서 간접 손해에 책임지지 않습니다. 책임 한도는 해당 제품 가격입니다." },
        { title: "9. 준거법", body: "본 약관은 미국 법률을 따릅니다." },
        { title: "10. 변경", body: "약관은 변경될 수 있으며, 계속 이용하면 동의한 것으로 봅니다." },
        { title: "11. 문의", body: "문의: support@kidami-ent.com" },
      ],
    },
  },
};
