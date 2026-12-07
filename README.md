# Awaaz

**Your voice. Your way.** Awaaz is a voice first service intake concept for people who would rather speak than navigate forms, and who deserve to be understood in the language they use every day.

This hackathon prototype demonstrates a neighborhood issue report. A person can choose English, Hindi, Tamil, or Bengali, speak or type a concern, and receive a clear next step in that language. With an OpenAI API key, a server-side Responses API call handles the conversation; without a key, the page runs a small rules-based demo so the interaction remains explorable.

## Run it

Install Node.js 22.9 or later, then run:

```sh
node --env-file-if-exists=.env server.js
```

Then visit `http://localhost:8000`. Copy `.env.example` to `.env` and set `OPENAI_API_KEY` to enable AI replies. The server reads the key from its environment; the browser never receives it. `OPENAI_MODEL` can select a model available to your API account. Without a key the page uses sample replies; it does not call a model.

Microphone input uses the browser's Web Speech API, which works in supported browsers and generally requires a secure context (`localhost` or HTTPS). Browser speech recognition may process audio through the browser provider. Typed input works as a fallback. The app does not store reports or send them to a real service; the local confirmation number is illustrative. When AI mode is enabled, conversation text is sent to the OpenAI API for a reply.

## What’s here

- Responsive landing page for the voice first service concept
- Four language choices with localized prompts and replies
- Browser speech recognition with typed fallback
- Optional server-side LLM replies through the OpenAI Responses API
- Interactive issue intake for water leaks, streetlights, roads, and waste
- Accessibility labels, live conversation updates, and microphone status

## Next steps for a real service

Add multilingual speech recognition and speech generation that work consistently across devices, evaluate the conversation with speakers of each supported language, connect verified drafts to a real service API, and return a trackable status. The person should be able to review the report before submission and switch to a human when needed.

## Built with

Vanilla HTML, CSS, and JavaScript with Node.js built-in modules. No dependency install is required. A key is optional for the demo mode.

