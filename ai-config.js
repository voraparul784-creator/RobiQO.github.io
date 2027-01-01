/* Built-in AI key for RobiQO. Leave key empty and each user can type their own in Settings.
   Anyone who has the app or website can read a key placed here and use it at your cost,
   so use a key with a spending limit.
   provider: '' (detect from the key), 'anthropic', 'gemini', 'openai', 'groq', 'openrouter' or 'custom'.
   model and base: leave empty for the usual ones. */
window.ROBIQO_AI = { provider: '', key: '', model: '', base: '' };

/* Gmail sign-in on your own website (the Android app does not need this).
   In Google Cloud Console create an "OAuth client ID" of type "Web application",
   add your website's address under "Authorized JavaScript origins", and paste the ID here. */
window.ROBIQO_GOOGLE_CLIENT_ID = '';

/* Reports by mail: the address and code of the club's post office (see mail/Code.gs and the README).
   Leave empty and a teacher can type them in Settings. */
window.ROBIQO_MAIL = { url: '', code: '' };
