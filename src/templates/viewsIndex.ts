export const viewsIndexTemplate = (): string => `<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8">
  <meta name="viewport" content="width=device-width, initial-scale=1.0">
  <title><%= title %></title>
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
  <link href="https://fonts.googleapis.com/css2?family=Outfit:wght@300;400;600;800&display=swap" rel="stylesheet">
  <style>
    :root {
      --bg: #0b0f19;
      --card-bg: rgba(255, 255, 255, 0.03);
      --card-border: rgba(255, 255, 255, 0.06);
      --primary: #6366f1;
      --primary-glow: rgba(99, 102, 241, 0.15);
      --text: #f3f4f6;
      --text-muted: #9ca3af;
      --accent: #10b981;
    }

    * {
      box-sizing: border-box;
      margin: 0;
      padding: 0;
    }

    body {
      background-color: var(--bg);
      color: var(--text);
      font-family: 'Outfit', sans-serif;
      line-height: 1.6;
      overflow-x: hidden;
      min-height: 100vh;
      display: flex;
      flex-direction: column;
      align-items: center;
      padding: 4rem 2rem;
    }

    /* Gradient Backgrounds */
    .glow-bg {
      position: absolute;
      top: -10%;
      left: 20%;
      width: 600px;
      height: 600px;
      background: radial-gradient(circle, var(--primary-glow) 0%, transparent 70%);
      z-index: -1;
      filter: blur(80px);
      pointer-events: none;
    }

    .container {
      width: 100%;
      max-width: 900px;
      position: relative;
    }

    header {
      margin-bottom: 3.5rem;
      text-align: center;
    }

    h1 {
      font-size: 3.5rem;
      font-weight: 800;
      background: linear-gradient(135deg, #fff 0%, #a5b4fc 100%);
      -webkit-background-clip: text;
      -webkit-text-fill-color: transparent;
      margin-bottom: 0.5rem;
      letter-spacing: -1px;
    }

    p.subtitle {
      color: var(--text-muted);
      font-size: 1.15rem;
      font-weight: 300;
    }

    .grid {
      display: grid;
      grid-template-columns: 1fr;
      gap: 2rem;
    }

    @media (min-width: 768px) {
      .grid {
        grid-template-columns: 1.5fr 1fr;
      }
    }

    .card {
      background: var(--card-bg);
      border: 1px solid var(--card-border);
      border-radius: 18px;
      padding: 2rem;
      backdrop-filter: blur(12px);
      box-shadow: 0 8px 32px 0 rgba(0, 0, 0, 0.37);
      transition: transform 0.3s ease, border-color 0.3s ease;
    }

    .card:hover {
      border-color: rgba(99, 102, 241, 0.3);
      transform: translateY(-2px);
    }

    h2 {
      font-size: 1.5rem;
      font-weight: 600;
      margin-bottom: 1.5rem;
      display: flex;
      align-items: center;
      gap: 0.5rem;
    }

    /* List styling */
    .items-list {
      display: flex;
      flex-direction: column;
      gap: 1rem;
    }

    .item-card {
      padding: 1.25rem;
      border-radius: 12px;
      background: rgba(255, 255, 255, 0.015);
      border: 1px solid rgba(255, 255, 255, 0.03);
      transition: all 0.2s ease;
    }

    .item-card:hover {
      background: rgba(255, 255, 255, 0.025);
      border-color: rgba(255, 255, 255, 0.06);
    }

    .item-header {
      display: flex;
      justify-content: space-between;
      align-items: center;
      margin-bottom: 0.25rem;
    }

    .item-name {
      font-weight: 600;
      color: #fff;
      font-size: 1.1rem;
    }

    .item-id {
      font-size: 0.8rem;
      color: var(--primary);
      background: rgba(99, 102, 241, 0.1);
      padding: 0.1rem 0.5rem;
      border-radius: 20px;
      border: 1px solid rgba(99, 102, 241, 0.2);
    }

    .item-desc {
      color: var(--text-muted);
      font-size: 0.95rem;
      font-weight: 300;
    }

    .item-date {
      font-size: 0.75rem;
      color: rgba(255, 255, 255, 0.2);
      margin-top: 0.5rem;
      display: block;
    }

    /* Form styling */
    .form-group {
      margin-bottom: 1.25rem;
    }

    label {
      display: block;
      font-size: 0.9rem;
      color: var(--text-muted);
      margin-bottom: 0.5rem;
      font-weight: 400;
    }

    input, textarea {
      width: 100%;
      background: rgba(0, 0, 0, 0.2);
      border: 1px solid var(--card-border);
      border-radius: 8px;
      padding: 0.75rem 1rem;
      color: #fff;
      font-family: inherit;
      font-size: 0.95rem;
      transition: border-color 0.2s ease, box-shadow 0.2s ease;
    }

    input:focus, textarea:focus {
      outline: none;
      border-color: var(--primary);
      box-shadow: 0 0 0 3px var(--primary-glow);
    }

    button {
      width: 100%;
      background: var(--primary);
      color: #fff;
      border: none;
      border-radius: 8px;
      padding: 0.75rem;
      font-size: 1rem;
      font-weight: 600;
      cursor: pointer;
      transition: background 0.2s ease, transform 0.2s ease;
    }

    button:hover {
      background: #4f46e5;
    }

    button:active {
      transform: scale(0.98);
    }

    .empty-state {
      text-align: center;
      padding: 2rem;
      color: var(--text-muted);
      font-weight: 300;
    }

    .api-docs-link {
      display: inline-block;
      margin-top: 1.25rem;
      color: #a5b4fc;
      text-decoration: none;
      background: rgba(99, 102, 241, 0.15);
      border: 1px solid rgba(99, 102, 241, 0.3);
      padding: 0.5rem 1.5rem;
      border-radius: 30px;
      font-weight: 600;
      font-size: 0.95rem;
      transition: all 0.2s ease;
    }

    .api-docs-link:hover {
      background: rgba(99, 102, 241, 0.3);
      border-color: rgba(99, 102, 241, 0.6);
      color: #fff;
      transform: translateY(-1px);
      box-shadow: 0 4px 12px rgba(99, 102, 241, 0.2);
    }
  </style>
</head>
<body>
  <div class="glow-bg"></div>
  <div class="container">
    <header>
      <h1>express-mvc</h1>
      <p class="subtitle">Welcome to your beautiful production-ready Express MVC Boilerplate</p>
      <a href="/api-docs" class="api-docs-link" target="_blank">📖 Open Swagger API Docs</a>
    </header>

    <div class="grid">
      <!-- Items Section -->
      <section class="card">
        <h2>📦 Scaffolded Items</h2>
        <div class="items-list" id="itemsContainer">
          <% if (items.length > 0) { %>
            <% items.forEach(item => { %>
              <div class="item-card">
                <div class="item-header">
                  <span class="item-name"><%= item.name %></span>
                  <span class="item-id">ID: <%= item.id %></span>
                </div>
                <p class="item-desc"><%= item.description %></p>
                <span class="item-date">Created on: <%= new Date(item.createdAt).toLocaleString() %></span>
              </div>
            <% }) %>
          <% } else { %>
            <div class="empty-state">No items found. Create one on the right!</div>
          <% } %>
        </div>
      </section>

      <!-- Form Section -->
      <section class="card">
        <h2>⚡ Create New Item</h2>
        <form id="createForm">
          <div class="form-group">
            <label for="name">Item Name</label>
            <input type="text" id="name" required placeholder="e.g. SQLite database">
          </div>
          <div class="form-group">
            <label for="description">Description</label>
            <textarea id="description" rows="4" required placeholder="Describe your item..."></textarea>
          </div>
          <button type="submit">Submit Item</button>
        </form>
      </section>
    </div>
  </div>

  <script>
    document.getElementById('createForm').addEventListener('submit', async (e) => {
      e.preventDefault();
      const name = document.getElementById('name').value;
      const description = document.getElementById('description').value;

      try {
        const response = await fetch('/api/examples', {
          method: 'POST',
          headers: {
            'Content-Type': 'application/json'
          },
          body: JSON.stringify({ name, description })
        });

        const result = await response.json();
        if (result.success) {
          // Real-time update the page without refreshing
          const container = document.getElementById('itemsContainer');
          const emptyState = container.querySelector('.empty-state');
          if (emptyState) {
            emptyState.remove();
          }

          const newItem = result.data;
          const cardHtml = \`
            <div class="item-card">
              <div class="item-header">
                <span class="item-name">\${newItem.name}</span>
                <span class="item-id">ID: \${newItem.id}</span>
              </div>
              <p class="item-desc">\${newItem.description}</p>
              <span class="item-date">Created on: \${new Date(newItem.createdAt).toLocaleString()}</span>
            </div>
          \`;
          container.insertAdjacentHTML('afterbegin', cardHtml);

          // Reset Form
          document.getElementById('name').value = '';
          document.getElementById('description').value = '';
        } else {
          alert('Error: ' + result.message);
        }
      } catch (err) {
        console.error(err);
        alert('Failed to connect to the API server.');
      }
    });
  </script>
</body>
</html>
`;
