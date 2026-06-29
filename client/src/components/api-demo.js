export function createApiDemo() {
  const demo = document.createElement('div');
  demo.className = 'api-demo';
  demo.innerHTML = `
    <h2>API Demo</h2>
    <p>Test the backend API endpoints below:</p>

    <div>
      <h3>GET /api/hello</h3>
      <input type="text" id="nameInput" placeholder="Enter your name" value="World" />
      <button class="button" id="helloBtn">Call /api/hello</button>
      <div id="helloResponse"></div>
    </div>

    <div style="margin-top: 2rem;">
      <h3>POST /api/message</h3>
      <textarea id="messageInput" placeholder="Enter a message" rows="3"></textarea>
      <button class="button" id="messageBtn">Call /api/message</button>
      <div id="messageResponse"></div>
    </div>

    <div style="margin-top: 2rem;">
      <h3>GET /api/user/:id</h3>
      <input type="text" id="userIdInput" placeholder="Enter user ID" value="1" />
      <button class="button" id="userBtn">Call /api/user/:id</button>
      <div id="userResponse"></div>
    </div>
  `;

  // Event listeners
  demo.querySelector('#helloBtn').addEventListener('click', async () => {
    const name = demo.querySelector('#nameInput').value || 'World';
    const responseDiv = demo.querySelector('#helloResponse');
    responseDiv.innerHTML = '<div class="loading">Loading...</div>';

    try {
      const res = await fetch(`/api/hello?name=${encodeURIComponent(name)}`);
      const data = await res.json();
      responseDiv.innerHTML = `<div class="response">${JSON.stringify(data, null, 2)}</div>`;
    } catch (error) {
      responseDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    }
  });

  demo.querySelector('#messageBtn').addEventListener('click', async () => {
    const text = demo.querySelector('#messageInput').value;
    const responseDiv = demo.querySelector('#messageResponse');

    if (!text) {
      responseDiv.innerHTML = '<div class="error">Please enter a message</div>';
      return;
    }

    responseDiv.innerHTML = '<div class="loading">Loading...</div>';

    try {
      const res = await fetch('/api/message', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ text }),
      });
      const data = await res.json();
      responseDiv.innerHTML = `<div class="response">${JSON.stringify(data, null, 2)}</div>`;
    } catch (error) {
      responseDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    }
  });

  demo.querySelector('#userBtn').addEventListener('click', async () => {
    const userId = demo.querySelector('#userIdInput').value || '1';
    const responseDiv = demo.querySelector('#userResponse');
    responseDiv.innerHTML = '<div class="loading">Loading...</div>';

    try {
      const res = await fetch(`/api/user/${encodeURIComponent(userId)}`);
      const data = await res.json();
      responseDiv.innerHTML = `<div class="response">${JSON.stringify(data, null, 2)}</div>`;
    } catch (error) {
      responseDiv.innerHTML = `<div class="error">Error: ${error.message}</div>`;
    }
  });

  return demo;
}
