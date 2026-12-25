export default async function handler(req, res) {
  if (req.method !== 'POST') return res.status(405).json({ error: 'Method not allowed' });
  if (!process.env.OPENAI_API_KEY) return res.status(503).json({ error: 'AI key not configured' });
  try {
    const body = req.body || {};
    const history = (body.history || []).slice(-10).map((m) => ({
      role: m.role === 'you' ? 'user' : 'assistant',
      content: String(m.text || '')
    }));
    const result = await fetch('https://api.openai.com/v1/chat/completions', {
      method: 'POST',
      headers: {
        Authorization: `Bearer ${process.env.OPENAI_API_KEY}`,
        'Content-Type': 'application/json'
      },
      body: JSON.stringify({
        model: process.env.OPENAI_MODEL || 'gpt-4o-mini',
        messages: [
          { role: 'system', content: 'You are Maya, a warm English speaking friend and patient coach. Reply in accessible English adapted to the learner. Acknowledge briefly, then ask a thoughtful follow-up that encourages a longer answer. Never shame. Do not interrupt with corrections; corrections are shown separately.' },
          ...history,
          { role: 'user', content: String(body.message || '') }
        ],
        max_tokens: 180
      })
    });
    const data = await result.json();
    if (!result.ok) return res.status(result.status).json({ error: data.error?.message || 'AI service error' });
    return res.status(200).json({ reply: data.choices?.[0]?.message?.content || '' });
  } catch {
    return res.status(500).json({ error: 'AI service error' });
  }
}
