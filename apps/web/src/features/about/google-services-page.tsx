export function GoogleServicesPage({ locale }: { locale: "ru" | "en" }) {
  const ru = locale === "ru";
  const base = ru ? "https://webdiag.ru" : "https://webdiag.ru/en";
  return (
    <main className="shell page-main wd-internal-page wd-legal-page">
      <header className="page-heading wd-internal-hero">
        <img src="/favicon-96x96.png" width={64} height={64} alt="WebDiag" />
        <h1>WebDiag</h1>
        <p>{ru ? "Диагностика сайтов, SEO-аудит и мониторинг" : "Website diagnostics, SEO audits and monitoring"}</p>
        <p>{ru ? "WebDiag — независимый сервис для проверки технического состояния сайтов, скорости загрузки и SEO. Результаты проверок помогают выявлять ошибки и планировать улучшения. Информация о сервисе и каталог инструментов доступны без регистрации." : "WebDiag is an independent service for checking website health, loading performance and SEO. Audit results help identify technical issues and prioritize improvements. Product information and the tool catalog are publicly available without an account."}</p>
        <p>{ru ? "WebDiag не является продуктом Google, не аффилирован с Google и не заявляет о поддержке или одобрении со стороны Google." : "WebDiag is not a Google product, is not affiliated with Google and does not claim Google endorsement."}</p>
        <p><a href={base + "/privacy"}>{ru ? "Политика конфиденциальности" : "Privacy Policy"}</a>{" · "}<a href={base + "/terms"}>{ru ? "Условия использования" : "Terms of Service"}</a></p>
      </header>
      <section id="google-api" className="wd-internal-grid wd-legal-grid" aria-label={ru ? "Интеграции и данные Google" : "Google integrations and data"}>
        <article>
          <h2>Google PageSpeed Insights API</h2>
          <p>{ru ? "Для диагностики производительности WebDiag передаёт Google URL проверяемой страницы, параметры проверки и серверный API-ключ. Полученные показатели и рекомендации используются в отчётах. Доступ к личному аккаунту Google не требуется." : "For performance diagnostics, WebDiag sends the target page URL, check parameters and a server-side API key to Google. Returned metrics and recommendations are used in audit reports. Access to a personal Google Account is not required."}</p>
        </article>
        <article>
          <h2>{ru ? "Google Ads API — планируемая интеграция" : "Google Ads API — planned integration"}</h2>
          <p>{ru ? "Запрашиваемый доступ предназначен для исследования ключевых слов и агрегированных исторических поисковых показателей методами GenerateKeywordIdeas и GenerateKeywordHistoricalMetrics в пределах разрешений Google. Планируемые запросы используют исходные ключевые фразы, язык, регион, сеть поиска и авторизованный рекламный аккаунт оператора. Интеграция пока не активирована в публичном WebDiag; подключение аккаунтов Google Ads посетителей и вход через Google не предоставляются." : "The requested access is intended for keyword research and aggregated historical search metrics using GenerateKeywordIdeas and GenerateKeywordHistoricalMetrics, subject to Google's permissions. Planned requests use seed keywords, language, region, search network and the operator's authorized advertising account. This integration is not yet active in the public WebDiag service; visitors cannot connect Google Ads accounts, and Google sign-in is not offered."}</p>
        </article>
        <article>
          <h2>{ru ? "Использование и защита данных" : "Data use and protection"}</h2>
          <p>{ru ? "Запрашиваемое разрешение Google Ads API: " : "Requested Google Ads API permission: "}<code style={{ overflowWrap: "anywhere" }}>https://www.googleapis.com/auth/adwords</code>. {ru ? "Оно требуется для авторизации будущих запросов Keyword Planning от имени оператора, а не для входа пользователей." : "It is required to authorize future Keyword Planning requests on behalf of the operator, not to sign users in."}</p>
          <p>{ru ? "Данные диагностики используются для предоставления результатов проверок. Google API не используются для создания или обработки интимных изображений без согласия (AI NCII). Передача данных Google Ads API и пользовательских данных Google AI-провайдерам для обучения универсальных моделей не предусмотрена. Подробности обработки, хранения, удаления и ограничения использования (Limited Use) приведены в политике конфиденциальности." : "Diagnostic data is used to provide audit results. Google APIs are not used to create or process AI-generated non-consensual intimate imagery (AI NCII). Google Ads API data and Google user data are not intended for transfer to AI providers for generalized model training. The privacy policy explains data processing, retention, deletion and Limited Use restrictions."}</p>
        </article>
        <article>
          <h2>{ru ? "О сервисе и юридические документы" : "Product information and legal documents"}</h2>
          <p><a href={ru ? "https://webdiag.ru/" : base}>{ru ? "Главная страница WebDiag" : "WebDiag homepage"}</a></p>
          <p><a href={base + "/tools"}>{ru ? "Каталог инструментов" : "Tool catalog"}</a></p>
          <p><a href={base + "/privacy"}>{ru ? "Политика конфиденциальности" : "Privacy Policy"}</a></p>
          <p><a href={base + "/terms"}>{ru ? "Условия использования" : "Terms of Service"}</a></p>
          <p>{ru ? "Контакт: " : "Contact: "}<a href="mailto:support@webdiag.ru">support@webdiag.ru</a></p>
        </article>
      </section>
    </main>
  );
}
