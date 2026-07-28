export const swaggerUiTemplate = (projectName: string): string => {
  const swaggerCustomJs = `
    (function() {
      window.addEventListener('load', function() {
        var btn = document.createElement('button');
        btn.id = 'theme-toggle';
        btn.className = 'theme-toggle-btn';
        btn.setAttribute('aria-label', 'Toggle Theme');
        
        // Lightbulb SVG icon
        btn.innerHTML = '<svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 18h6M10 22h4M12 2v1M5.22 5.22l.71.71M2 12h1M21 12h1M18.07 5.93l.71-.71M15 12a3 3 0 1 1-6 0c0-1.66.7-3.14 1.8-4.2A4.98 4.98 0 0 1 12 7c.4 0 .78.05 1.15.15A4.96 4.96 0 0 1 15 12z"></path></svg>';
        
        var currentTheme = localStorage.getItem('swagger-theme') || 'dark';
        if (currentTheme === 'dark') {
          document.body.classList.add('dark-mode');
        } else {
          document.body.classList.remove('dark-mode');
        }
        
        btn.addEventListener('click', function() {
          if (document.body.classList.contains('dark-mode')) {
            document.body.classList.remove('dark-mode');
            localStorage.setItem('swagger-theme', 'light');
          } else {
            document.body.classList.add('dark-mode');
            localStorage.setItem('swagger-theme', 'dark');
          }
        });
        
        var checkExist = setInterval(function() {
          var container = document.querySelector('.swagger-ui');
          if (container) {
            container.appendChild(btn);
            clearInterval(checkExist);
          }
        }, 100);
      });
    })();
  `;

  const swaggerCustomCss = `
    .swagger-ui .topbar {
      display: none !important;
    }
    .swagger-ui .info .version,
    .swagger-ui .info .version-stamp {
      display: none !important;
    }
    
    /* Light Mode Styles */
    body:not(.dark-mode) {
      background-color: #ffffff !important;
    }
    body:not(.dark-mode) .swagger-ui {
      background-color: #ffffff !important;
      color: #0f172a !important;
      padding-bottom: 80px;
    }
    body:not(.dark-mode) .swagger-ui .info .title {
      color: #0ea5e9 !important;
      font-family: sans-serif;
    }
    body:not(.dark-mode) .swagger-ui .info p, body:not(.dark-mode) .swagger-ui .info li, body:not(.dark-mode) .swagger-ui .info td, body:not(.dark-mode) .swagger-ui .info a {
      color: #475569 !important;
    }
    body:not(.dark-mode) .swagger-ui .scheme-container {
      background-color: #f8fafc !important;
      box-shadow: none !important;
      border: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui select {
      background-color: #ffffff !important;
      color: #0f172a !important;
      border: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui input[type=text],
    body:not(.dark-mode) .swagger-ui textarea {
      background-color: #ffffff !important;
      color: #0f172a !important;
      border: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock {
      border-radius: 8px !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-get {
      background: rgba(14, 165, 233, 0.08) !important;
      border-color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-get .opblock-summary-method {
      background: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-post {
      background: rgba(16, 185, 129, 0.08) !important;
      border-color: #10b981 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-post .opblock-summary-method {
      background: #10b981 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-delete {
      background: rgba(239, 68, 68, 0.08) !important;
      border-color: #ef4444 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-delete .opblock-summary-method {
      background: #ef4444 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-put {
      background: rgba(245, 158, 11, 0.08) !important;
      border-color: #f59e0b !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock.opblock-put .opblock-summary-method {
      background: #f59e0b !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock .opblock-summary-method {
      border-radius: 6px !important;
      font-weight: bold !important;
      color: #ffffff !important;
    }
    body:not(.dark-mode) .swagger-ui .btn.authorize {
      background-color: #0ea5e9 !important;
      color: white !important;
      border-color: #0ea5e9 !important;
      border-radius: 6px !important;
    }
    body:not(.dark-mode) .swagger-ui .btn.authorize svg {
      fill: white !important;
    }
    body:not(.dark-mode) .swagger-ui .dialog-ux .modal-ux {
      background-color: #ffffff !important;
      border: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui .dialog-ux .modal-ux-header h3 {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .dialog-ux .modal-ux-content {
      color: #0f172a !important;
    }
    body:not(.dark-mode) .swagger-ui .dialog-ux .modal-ux-content h4 {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .parameter__name {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .parameter__type {
      color: #475569 !important;
    }
    body:not(.dark-mode) .swagger-ui table thead tr td, body:not(.dark-mode) .swagger-ui table thead tr th {
      color: #0f172a !important;
      border-bottom: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui table tbody tr td {
      border-bottom: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui .response-col_status {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .tabli button.active {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .model-box {
      background: #f8fafc !important;
      border: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui .model-title {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui section.models {
      border: 1px solid #cbd5e1 !important;
      border-radius: 8px !important;
    }
    body:not(.dark-mode) .swagger-ui section.models .model-container {
      background: #f8fafc !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock-body pre.microlight {
      background: #f8fafc !important;
      border: 1px solid #cbd5e1 !important;
      color: #0f172a !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock-section-header {
      background: #f8fafc !important;
      color: #0f172a !important;
      border-bottom: 1px solid #cbd5e1 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock-section-header h4 {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .opblock .opblock-summary-path,
    body:not(.dark-mode) .swagger-ui .opblock .opblock-summary-description,
    body:not(.dark-mode) .swagger-ui .opblock-description-wrapper p,
    body:not(.dark-mode) .swagger-ui .opblock-external-docs-wrapper p,
    body:not(.dark-mode) .swagger-ui .opblock-title_normal p {
      color: #0f172a !important;
    }
    body:not(.dark-mode) .swagger-ui .markdown p,
    body:not(.dark-mode) .swagger-ui .markdown li,
    body:not(.dark-mode) .swagger-ui .renderedMarkdown p,
    body:not(.dark-mode) .swagger-ui .renderedMarkdown li {
      color: #475569 !important;
    }
    body:not(.dark-mode) .swagger-ui .responses-inner h4,
    body:not(.dark-mode) .swagger-ui .responses-inner h5 {
      color: #0ea5e9 !important;
    }
    body:not(.dark-mode) .swagger-ui .response-col_description {
      color: #0f172a !important;
    }

    /* Dark Mode Styles */
    body.dark-mode {
      background-color: #0f172a !important;
    }
    body.dark-mode .swagger-ui {
      background-color: #0f172a !important;
      color: #f1f5f9 !important;
      padding-bottom: 80px;
    }
    body.dark-mode .swagger-ui .info .title {
      color: #38bdf8 !important;
      font-family: sans-serif;
    }
    body.dark-mode .swagger-ui .info p, body.dark-mode .swagger-ui .info li, body.dark-mode .swagger-ui .info td, body.dark-mode .swagger-ui .info a {
      color: #94a3b8 !important;
    }
    body.dark-mode .swagger-ui .scheme-container {
      background-color: #1e293b !important;
      box-shadow: none !important;
      border: 1px solid #334155 !important;
    }
    body.dark-mode .swagger-ui select {
      background-color: #334155 !important;
      color: #f1f5f9 !important;
      border: 1px solid #475569 !important;
    }
    body.dark-mode .swagger-ui input[type=text],
    body.dark-mode .swagger-ui textarea {
      background-color: #334155 !important;
      color: #f1f5f9 !important;
      border: 1px solid #475569 !important;
    }
    body.dark-mode .swagger-ui .opblock {
      border-radius: 8px !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-get {
      background: rgba(14, 165, 233, 0.08) !important;
      border-color: #0ea5e9 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-get .opblock-summary-method {
      background: #0ea5e9 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-post {
      background: rgba(16, 185, 129, 0.08) !important;
      border-color: #10b981 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-post .opblock-summary-method {
      background: #10b981 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-delete {
      background: rgba(239, 68, 68, 0.08) !important;
      border-color: #ef4444 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-delete .opblock-summary-method {
      background: #ef4444 !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-put {
      background: rgba(245, 158, 11, 0.08) !important;
      border-color: #f59e0b !important;
    }
    body.dark-mode .swagger-ui .opblock.opblock-put .opblock-summary-method {
      background: #f59e0b !important;
    }
    body.dark-mode .swagger-ui .opblock .opblock-summary-method {
      border-radius: 6px !important;
      font-weight: bold !important;
      color: #ffffff !important;
    }
    body.dark-mode .swagger-ui .btn.authorize {
      background-color: #0ea5e9 !important;
      color: white !important;
      border-color: #0ea5e9 !important;
      border-radius: 6px !important;
    }
    body.dark-mode .swagger-ui .btn.authorize svg {
      fill: white !important;
    }
    body.dark-mode .swagger-ui .dialog-ux .modal-ux {
      background-color: #1e293b !important;
      border: 1px solid #334155 !important;
    }
    body.dark-mode .swagger-ui .dialog-ux .modal-ux-header h3 {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .dialog-ux .modal-ux-content {
      color: #f1f5f9 !important;
    }
    body.dark-mode .swagger-ui .dialog-ux .modal-ux-content h4 {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .parameter__name {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .parameter__type {
      color: #94a3b8 !important;
    }
    body.dark-mode .swagger-ui table thead tr td, body.dark-mode .swagger-ui table thead tr th {
      color: #f1f5f9 !important;
      border-bottom: 1px solid #334155 !important;
    }
    body.dark-mode .swagger-ui .response-col_status {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .tabli button.active {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .model-box {
      background: #1e293b !important;
    }
    body.dark-mode .swagger-ui .model-title {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui section.models {
      border: 1px solid #334155 !important;
      border-radius: 8px !important;
    }
    body.dark-mode .swagger-ui section.models .model-container {
      background: #1e293b !important;
    }
    body.dark-mode .swagger-ui .opblock-body pre.microlight {
      background: #1e293b !important;
      border: 1px solid #334155 !important;
      color: #f1f5f9 !important;
    }
    body.dark-mode .swagger-ui .opblock-section-header {
      background: #1e293b !important;
      color: #f1f5f9 !important;
    }
    body.dark-mode .swagger-ui .opblock-section-header h4 {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .opblock .opblock-summary-path,
    body.dark-mode .swagger-ui .opblock .opblock-summary-description,
    body.dark-mode .swagger-ui .opblock-description-wrapper p,
    body.dark-mode .swagger-ui .opblock-external-docs-wrapper p,
    body.dark-mode .swagger-ui .opblock-title_normal p {
      color: #f1f5f9 !important;
    }
    body.dark-mode .swagger-ui .markdown p,
    body.dark-mode .swagger-ui .markdown li,
    body.dark-mode .swagger-ui .renderedMarkdown p,
    body.dark-mode .swagger-ui .renderedMarkdown li {
      color: #94a3b8 !important;
    }
    body.dark-mode .swagger-ui .responses-inner h4,
    body.dark-mode .swagger-ui .responses-inner h5 {
      color: #38bdf8 !important;
    }
    body.dark-mode .swagger-ui .response-col_description {
      color: #f1f5f9 !important;
    }
    .swagger-ui {
      position: relative;
    }
    .theme-toggle-btn {
      position: absolute;
      top: 30px;
      right: 30px;
      background: #1e293b;
      border: 1px solid #334155;
      color: #f1f5f9;
      padding: 10px;
      border-radius: 50%;
      cursor: pointer;
      display: flex;
      align-items: center;
      justify-content: center;
      transition: all 0.2s ease;
      z-index: 1000;
      box-shadow: 0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06);
    }
    .theme-toggle-btn:hover {
      background: #334155;
      transform: scale(1.05);
    }
    body:not(.dark-mode) .theme-toggle-btn {
      background: #ffffff;
      border: 1px solid #cbd5e1;
      color: #0f172a;
    }
    body:not(.dark-mode) .theme-toggle-btn:hover {
      background: #f1f5f9;
    }
    body.dark-mode .theme-toggle-btn svg {
      fill: #f59e0b;
      stroke: #f59e0b;
    }
    body:not(.dark-mode) .theme-toggle-btn svg {
      fill: none;
      stroke: currentColor;
    }
  `;

  return `export const swaggerCustomJs = \`${swaggerCustomJs.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`;

export const swaggerOptions = {
  customSiteTitle: "${projectName} API Documentation",
  customCss: \`${swaggerCustomCss.replace(/`/g, '\\`').replace(/\$/g, '\\$')}\`,
  customJs: "/api-docs/custom.js"
};
`;
};
