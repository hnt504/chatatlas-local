# ChatAtlas

Your ChatGPT, Claude, Gemini and other AI chats, searchable from Claude. Ask "what did ChatGPT tell
me about my sourdough starter?" or "find the chat where I planned the garden beds", and Claude
searches and reads the conversations saved in your [ChatAtlas](https://chatatlas.pro) account to
answer.

## What's in this plugin

- **A connection to ChatAtlas** at `https://chatatlas.pro/mcp`, with four read-only tools:
  `search_chats`, `list_chats`, `read_chat` and `recent_topics`. They can't change, move, share or
  delete anything.
- **A skill** that tells Claude when to look in your saved chats and how to search and read them.

Nothing is installed or run on your computer. The plugin holds no programs, only the address above
and the skill.

## What you need

A ChatAtlas account with chats saved in it. Connecting an assistant is part of ChatAtlas Pro, and
new accounts start with a 14-day Pro trial. On the free plan the tools answer with a note about
upgrading and nothing else. Plans and prices: https://chatatlas.pro/pricing

The first time Claude uses the plugin, a browser page opens where you sign in to ChatAtlas and
choose Allow. You can disconnect at any time in ChatAtlas under Settings, Connected apps.

## Data and privacy

Your chats stay in your ChatAtlas account. Claude reads only what it needs to answer you, as you,
so it can never see another person's chats, your password, your billing or your API keys. What
Claude reads from your archive becomes part of your conversation with Claude, like anything else you
tell it. The privacy policy: https://chatatlas.pro/privacy

## Would you rather keep everything on your own computer?

ChatAtlas Local is the free, open-source version: your chats in one file on your computer, no
account and no network connections. It is a separate plugin, installed from its own repository:
https://github.com/hnt504/chatatlas-local

MIT license.
