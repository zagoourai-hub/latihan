export default () => ({
  ai: {
    provider: process.env.AI_PROVIDER || 'ollama',

    ollama: {
      model: process.env.OLLAMA_MODEL || 'qwen2.5:3b',
    },

    openai: {
      model: process.env.OPENAI_MODEL || 'gpt-4.1-mini',
    },
  },
});
