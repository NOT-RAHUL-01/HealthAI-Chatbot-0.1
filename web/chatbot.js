document.getElementById('chat-form').addEventListener('submit', async function(e) {
  e.preventDefault();
  const input = document.getElementById('chat-input');
  const chatWindow = document.getElementById('chat-window');
  const lang = document.getElementById('lang').value;
  const text = input.value.trim();
  if (!text) return;

  // Add user message
  const userMsg = document.createElement('div');
  userMsg.className = 'message user';
  userMsg.innerHTML = `<span>${text}</span>`;
  chatWindow.appendChild(userMsg);
  input.value = '';
  chatWindow.scrollTop = chatWindow.scrollHeight;

  // Show bot typing
  const botTyping = document.createElement('div');
  botTyping.className = 'message bot';
  botTyping.innerHTML = `<span class="avatar">🤖</span> <span>Bot is typing…</span>`;
  chatWindow.appendChild(botTyping);
  chatWindow.scrollTop = chatWindow.scrollHeight;

  // Send to backend
  try {
    const res = await fetch('http://localhost:5000/api/chat', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ message: text, language: lang })
    });
    const data = await res.json();
    botTyping.innerHTML = `<span class="avatar">🤖</span> <span>${data.reply}</span>`;
  } catch (err) {
    botTyping.innerHTML = `<span class="avatar">🤖</span> <span>Sorry, there was an error connecting to the server.</span>`;
  }
  chatWindow.scrollTop = chatWindow.scrollHeight;
});