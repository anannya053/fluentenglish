# FluentMate AI MVP — implementation plan

## Architecture
- React + TypeScript + Vite single-page application with responsive, accessible layouts.
- Browser speech recognition and speech synthesis for voice input/output, with capability detection and clear fallback messaging.
- Small Node/Express API for OpenAI chat and structured correction; all API secrets remain server-side. Local conversation mode remains usable without a key.
- Browser local storage for this single-user MVP's profile, completed learning sessions, vocabulary reviews, conversation history, and daily activity. Activity metrics are derived from recorded events.
- Curriculum and learning content are typed local data; a 20-day progression powers the daily plan and practice modules.

## Build phases
1. Create the runnable project, visual system, navigation, dashboard, and data model.
2. Implement speaking room: conversational turn-taking, correction panel, voice input/output, interruption, timer, persistence, and fallback behavior.
3. Implement 20-day curriculum and session tracking, vocabulary learning/review, pronunciation/listening drills, and confidence practice.
4. Implement analytics and learning memory from actual recorded activity; add server AI integration and setup documentation.
5. Run build/type checks and fix issues.

## MVP limits
Voice APIs depend on browser support and user microphone permission. OpenAI conversation requires OPENAI_API_KEY; without it, a deterministic local conversation coach is available. Persistence is local to the browser; multi-user authentication and hosted PostgreSQL are outside this self-contained MVP.
