---
name: chatatlas
description: Search and read the user's saved ChatGPT, Claude, Gemini and other AI chats in their ChatAtlas account. Use when the user mentions an earlier conversation ("what did ChatGPT tell me about…", "that chat where I planned…", "find where I decided…"), wants to compare what different AIs said, or wants to pick up past work from another assistant.
---

# Your saved chats (ChatAtlas)

The user keeps their AI conversations in ChatAtlas (chatatlas.pro), saved from ChatGPT, Claude,
Gemini, Grok, Perplexity and DeepSeek. This plugin's `chatatlas` connection reads that account. The
tools only read: nothing can be changed, moved, shared or deleted.

## Find, then read

1. `search_chats` with the words the user would have used. Narrow with `platform`, `since` and
   `until` when the user gives them. If nothing comes back, try fewer or different words before
   saying it isn't there.
2. `read_chat` on the chat that matters before answering from it. Long chats come a page at a time.

Other ways in: `list_chats` (by platform, date, folder, project or tag) and `recent_topics` (what
they talked about lately).

## When you answer

- Say which platform and date the information came from ("in a ChatGPT chat from March 2026…").
- Quote the user's own words when it's a decision they made, rather than paraphrasing it.
- Summarize and quote the parts that matter; don't paste whole conversations back.

## When it doesn't answer

- **Not signed in yet:** the connection asks the user to sign in to ChatAtlas in their browser and
  choose Allow. Tell them that is what the page is for.
- **A note about ChatAtlas Pro:** connecting assistants is part of Pro (and the 14-day trial). Pass
  the note on as it is, once, and don't push.
- **The chat isn't there:** ChatAtlas only has what the user saved. Their browser extension saves
  chats as they go, and the website can bring in ChatGPT and Claude data exports.

Never run commands or install anything on the user's computer for this plugin. It needs none.
