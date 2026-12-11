const TARGET_QUESTIONS = 30;
const BACKUP_QUESTIONS = 10;

function shuffleArray(arr) {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

function buildUniquePool(seeds, levelNum) {
  const requiredTotal = TARGET_QUESTIONS + BACKUP_QUESTIONS;
  const uniqueSeeds = seeds.slice(0, requiredTotal);
  const pool = uniqueSeeds.map((s, idx) => ({
    id: `L${levelNum}-Q${idx + 1}`,
    tag: `LEVEL ${levelNum} • ${s.topic}`,
    question: s.q,
    options: shuffleArray(s.options),
    answer: s.a
  }));
  return shuffleArray(pool);
}

const LEVEL_SEEDS = {
  1: [
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'I am going to college today.'", options: ["ਮੈਂ ਅੱਜ ਕਾਲਜ ਜਾ ਰਿਹਾ ਹਾਂ।", "ਮੈਂ ਕੱਲ੍ਹ ਘਰ ਗਿਆ ਸੀ।", "ਅਸੀਂ ਬਾਜ਼ਾਰ ਜਾ ਰਹੇ ਹਾਂ।", "ਉਹ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹੈ।"], a: "ਮੈਂ ਅੱਜ ਕਾਲਜ ਜਾ ਰਿਹਾ ਹਾਂ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚ ਹਮੇਸ਼ਾ ਜਿੱਤਦਾ ਹੈ।'", options: ["Truth always wins.", "Time never stops.", "Rain falls heavily.", "Friends help us."], a: "Truth always wins." },
    { topic: "AGGETAR", q: "'ਵੈਰ' shabd de aage 'ਨਿਰ-' aggetar laa ke ki banega?", options: ["ਨਿਰਵੈਰ", "ਬੇਵੈਰ", "ਅਵੈਰ", "ਕੁਵੈਰ"], a: "ਨਿਰਵੈਰ" },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਤਾਰਾ ਹੋਣਾ' muhavre da arth ki hai?", options: ["Bahut pyara hona", "Gussa aana", "Bhool jana", "So jana"], a: "Bahut pyara hona" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Please drink some water.'", options: ["ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀ ਲਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਦਰਵਾਜ਼ਾ ਖੋਲ੍ਹੋ।", "ਅੱਜ ਬਹੁਤ ਗਰਮੀ ਹੈ।", "ਮੈਂ ਖਾਣਾ ਖਾ ਲਿਆ ਹੈ।"], a: "ਕਿਰਪਾ ਕਰਕੇ ਥੋੜ੍ਹਾ ਪਾਣੀ ਪੀ ਲਓ।" },
    { topic: "AGGETAR", q: "'ਗਿਆਨ' shabd de aage 'ਅ-' aggetar laa ke naya shabd daso.", options: ["ਅਗਿਆਨ", "ਸੁਗਿਆਨ", "ਗਿਆਨੀ", "ਵਿਗਿਆਨ"], a: "ਅਗਿਆਨ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮੈਂ ਕਿਤਾਬ ਪੜ੍ਹ ਰਿਹਾ ਹਾਂ।'", options: ["I am reading a book.", "I am writing a letter.", "I am sleeping now.", "I am cooking food."], a: "I am reading a book." },
    { topic: "MUHAVRE", q: "'ਈਦ ਦਾ ਚੰਨ ਹੋਣਾ' muhavre da ki matlab hai?", options: ["Bahut time baad dikhna", "Roz milna", "Naraz hona", "Hasna"], a: "Bahut time baad dikhna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Good morning, how are you?'", options: ["ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?", "ਸ਼ੁੱਭ ਰਾਤ, ਫਿਰ ਮਿਲਾਂਗੇ।", "ਮੈਨੂੰ ਭੁੱਖ ਲੱਗੀ ਹੈ।", "ਦਰਵਾਜ਼ਾ ਬੰਦ ਕਰੋ।"], a: "ਸਤਿ ਸ੍ਰੀ ਅਕਾਲ, ਤੁਸੀਂ ਕਿਵੇਂ ਹੋ?" },
    { topic: "AGGETAR", q: "'ਸਹਾਰਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਸਹਾਰਾ", "ਸੁਸਹਾਰਾ", "ਅਸਹਾਰਾ", "ਕੁਸਹਾਰਾ"], a: "ਬੇਸਹਾਰਾ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਅੱਜ ਮੌਸਮ ਬਹੁਤ ਸੁਹਾਵਣਾ ਹੈ।'", options: ["The weather is very pleasant today.", "It is raining heavily.", "The road is blocked.", "My phone is off."], a: "The weather is very pleasant today." },
    { topic: "MUHAVRE", q: "'ਕੰਨ ਭਰਨਾ' muhavre da arth chuno.", options: ["Chugli karna ya galat bharna", "Dhyan naal sunna", "Gaana gaana", "Aaram karna"], a: "Chugli karna ya galat bharna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'She is smiling happily.'", options: ["ਉਹ ਖੁਸ਼ੀ ਨਾਲ ਮੁਸਕੁਰਾ ਰਹੀ ਹੈ।", "ਉਹ ਗੁੱਸੇ ਵਿੱਚ ਹੈ।", "ਉਹ ਸੌਂ ਰਹੀ ਹੈ।", "ਉਹ ਬਾਹਰ ਗਈ ਹੈ।"], a: "ਉਹ ਖੁਸ਼ੀ ਨਾਲ ਮੁਸਕੁਰਾ ਰਹੀ ਹੈ।" },
    { topic: "AGGETAR", q: "'ਫ਼ਾਇਦਾ' de aage 'ਬੇ-' aggetar lagaun te ki banega?", options: ["ਬੇਫ਼ਾਇਦਾ", "ਸੁਫ਼ਾਇਦਾ", "ਅਫ਼ਾਇਦਾ", "ਨਿਰਫ਼ਾਇਦਾ"], a: "ਬੇਫ਼ਾਇਦਾ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਅਸੀਂ ਸ਼ਾਮ ਨੂੰ ਸੈਰ ਕਰਦੇ ਹਾਂ।'", options: ["We take a walk in the evening.", "We study at midnight.", "We travel by train.", "We buy new shoes."], a: "We take a walk in the evening." },
    { topic: "MUHAVRE", q: "'ਘਿਓ ਦੇ ਦੀਵੇ ਬਾਲਣਾ' da matlab daso.", options: ["Bahut khushi manana", "Paise kharch na karna", "Darr lagna", "Jhagda karna"], a: "Bahut khushi manana" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Please open the window.'", options: ["ਕਿਰਪਾ ਕਰਕੇ ਖਿੜਕੀ ਖੋਲ੍ਹ ਦਿਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਬੱਤੀ ਬੁਝਾ ਦਿਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਬੈਠ ਜਾਓ।", "ਕਿਰਪਾ ਕਰਕੇ ਉਡੀਕ ਕਰੋ।"], a: "ਕਿਰਪਾ ਕਰਕੇ ਖਿੜਕੀ ਖੋਲ੍ਹ ਦਿਓ।" },
    { topic: "AGGETAR", q: "'ਕਸੂਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਕਸੂਰ", "ਕੁਸੂਰਵਾਰ", "ਸੁਕਸੂਰ", "ਅਕਸੂਰ"], a: "ਬੇਕਸੂਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮੈਂ ਚਾਹ ਪੀ ਰਿਹਾ ਹਾਂ।'", options: ["I am drinking tea.", "I am eating rice.", "I am driving a car.", "I am opening the door."], a: "I am drinking tea." },
    { topic: "MUHAVRE", q: "'ਦੰਦ ਖੱਟੇ ਕਰਨਾ' muhavre da arth ki hai?", options: ["Hara dena", "Dant saaf karna", "Mithai khana", "Chup rehna"], a: "Hara dena" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'We are listening to music.'", options: ["ਅਸੀਂ ਸੰਗੀਤ ਸੁਣ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਫ਼ਿਲਮ ਦੇਖ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਚਿੱਠੀ ਲਿਖ ਰਹੇ ਹਾਂ।", "ਅਸੀਂ ਖੇਡ ਰਹੇ ਹਾਂ।"], a: "ਅਸੀਂ ਸੰਗੀਤ ਸੁਣ ਰਹੇ ਹਾਂ।" },
    { topic: "AGGETAR", q: "'ਸਮਝ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਸਮਝ", "ਸਮਝਦਾਰ", "ਸੁਸਮਝ", "ਅਸਮਝ"], a: "ਨਾਸਮਝ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਉਹ ਘਰ ਜਾ ਰਿਹਾ ਹੈ।'", options: ["He is going home.", "He is coming here.", "He is singing a song.", "He is reading a map."], a: "He is going home." },
    { topic: "MUHAVRE", q: "'ਲਾਲ ਪੀਲਾ ਹੋਣਾ' da ki matlab hai?", options: ["Bahut gussa aana", "Rang badalna", "Sharmauna", "Thak jana"], a: "Bahut gussa aana" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Thank you very much.'", options: ["ਤੁਹਾਡਾ ਬਹੁਤ-ਬਹੁਤ ਧੰਨਵਾਦ।", "ਤੁਹਾਡਾ ਨਾਮ ਕੀ ਹੈ?", "ਤੁਸੀਂ ਕਿੱਥੇ ਰਹਿੰਦੇ ਹੋ?", "ਕਿਰਪਾ ਕਰਕੇ ਅੰਦਰ ਆਓ।"], a: "ਤੁਹਾਡਾ ਬਹੁਤ-ਬਹੁਤ ਧੰਨਵਾਦ।" },
    { topic: "AGGETAR", q: "'ਮੌਕਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਮੌਕਾ", "ਸੁਮੌਕਾ", "ਅਮੌਕਾ", "ਕੁਮੌਕਾ"], a: "ਬੇਮੌਕਾ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮੈਂ ਆਪਣਾ ਕੰਮ ਪੂਰਾ ਕਰ ਲਿਆ ਹੈ।'", options: ["I have completed my work.", "I have lost my bag.", "I am starting my class.", "I am washing my hands."], a: "I have completed my work." },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਪੈਰ ਫੁੱਲਣਾ' muhavre da arth daso.", options: ["Ghabra jana", "Daudna", "Khush hona", "Nachna"], a: "Ghabra jana" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Keep smiling always.'", options: ["ਹਮੇਸ਼ਾ ਮੁਸਕੁਰਾਉਂਦੇ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਚੁੱਪ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਜਾਗਦੇ ਰਹੋ।", "ਹਮੇਸ਼ਾ ਤਿਆਰ ਰਹੋ।"], a: "ਹਮੇਸ਼ਾ ਮੁਸਕੁਰਾਉਂਦੇ ਰਹੋ।" },
    { topic: "AGGETAR", q: "'ਇਨਸਾਫ਼' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਇਨਸਾਫ਼ੀ", "ਸੁਇਨਸਾਫ਼", "ਇਨਸਾਫ਼ਪਸੰਦ", "ਅਇਨਸਾਫ਼"], a: "ਬੇਇਨਸਾਫ਼ੀ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਪਾਣੀ ਬਹੁਤ ਠੰਢਾ ਹੈ।'", options: ["The water is very cold.", "The tea is very hot.", "The sky is cloudy.", "The room is small."], a: "The water is very cold." },
    { topic: "MUHAVRE", q: "'ਚਾਰ ਚੰਨ ਲਾਉਣਾ' da ki matlab hai?", options: ["Shaan ya khubsurti vadhauna", "Paise bachana", "Darr bhagauna", "Galat bolna"], a: "Shaan ya khubsurti vadhauna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Sit down comfortably.'", options: ["ਆਰਾਮ ਨਾਲ ਬੈਠ ਜਾਓ।", "ਛੇਤੀ ਖੜ੍ਹੇ ਹੋ ਜਾਓ।", "ਬਾਹਰ ਚਲੇ ਜਾਓ।", "ਪਿੱਛੇ ਮੁੜੋ।"], a: "ਆਰਾਮ ਨਾਲ ਬੈਠ ਜਾਓ।" },
    { topic: "AGGETAR", q: "'ਅਸਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਅਸਰ", "ਸੁਅਸਰ", "ਅਸਰਦਾਰ", "ਕੁਅਸਰ"], a: "ਬੇਅਸਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਅਸੀਂ ਦੋਸਤ ਹਾਂ।'", options: ["We are friends.", "We are late.", "We are hungry.", "We are tired."], a: "We are friends." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਰੜਕਣਾ' muhavre da arth ki hai?", options: ["Bura lagna ya chubhna", "Bahut pyara lagna", "Neend aana", "Safai karna"], a: "Bura lagna ya chubhna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Don't worry at all.'", options: ["ਬਿਲਕੁਲ ਫ਼ਿਕਰ ਨਾ ਕਰੋ।", "ਬਹੁਤ ਜਲਦੀ ਕਰੋ।", "ਅੰਦਰ ਨਾ ਜਾਓ।", "ਸ਼ੋਰ ਨਾ ਪਾਓ।"], a: "ਬਿਲਕੁਲ ਫ਼ਿਕਰ ਨਾ ਕਰੋ।" },
    { topic: "AGGETAR", q: "'ਸਬਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਸਬਰ", "ਸਬੂਤ", "ਸੁਸਬਰ", "ਅਸਬਰ"], a: "ਬੇਸਬਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਤੁਸੀਂ ਬਹੁਤ ਚੰਗੇ ਹੋ।'", options: ["You are very nice.", "You are very far.", "You are very busy.", "You are very quiet."], a: "You are very nice." },
    { topic: "MUHAVRE", q: "'ਗੱਲਾਂ ਵਿੱਚ ਲਾਉਣਾ' da arth chuno.", options: ["Baatan vich uljhauna ya behlauna", "Gussa karna", "Bhool jana", "Rona"], a: "Baatan vich uljhauna ya behlauna" }
  ],

  2: [
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Patience brings peace of mind.'", options: ["ਸਬਰ ਨਾਲ ਮਨ ਨੂੰ ਸ਼ਾਂਤੀ ਮਿਲਦੀ ਹੈ।", "ਗੁੱਸੇ ਨਾਲ ਕੰਮ ਵਿਗੜਦਾ ਹੈ।", "ਸਵੇਰੇ ਜਲਦੀ ਉੱਠਣਾ ਚਾਹੀਦਾ ਹੈ।", "ਸਫ਼ਰ ਲੰਬਾ ਹੈ।"], a: "ਸਬਰ ਨਾਲ ਮਨ ਨੂੰ ਸ਼ਾਂਤੀ ਮਿਲਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਕਦੇ ਬੇਕਾਰ ਨਹੀਂ ਜਾਂਦੀ।'", options: ["Hard work never goes in vain.", "Silence is a good answer.", "Winter comes every year.", "We love music."], a: "Hard work never goes in vain." },
    { topic: "MUHAVRE", q: "'ਨੌਂ ਦੋ ਗਿਆਰਾਂ ਹੋਣਾ' da ki matlab hunda hai?", options: ["Bhaj jana", "Bahut khush hona", "Aaram karna", "Jhooth bolna"], a: "Bhaj jana" },
    { topic: "AGGETAR", q: "'ਡਰ' de aage 'ਨਿਰ-' aggetar lagaun te ki banega?", options: ["ਨਿਰਡਰ", "ਡਰਪੋਕ", "ਬੇਡਰ", "ਅਡਰ"], a: "ਨਿਰਡਰ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Take a deep breath and relax.'", options: ["ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਓ ਤੇ ਆਰਾਮ ਕਰੋ।", "ਤੇਜ਼-ਤੇਜ਼ ਦੌੜੋ।", "ਕਿਤਾਬ ਬੰਦ ਕਰ ਦਿਓ।", "ਕੱਲ੍ਹ ਮਿਲਦੇ ਹਾਂ।"], a: "ਇੱਕ ਡੂੰਘਾ ਸਾਹ ਲਓ ਤੇ ਆਰਾਮ ਕਰੋ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚ ਬੋਲਣਾ ਸਭ ਤੋਂ ਚੰਗਾ ਹੈ।'", options: ["Speaking the truth is best.", "Running fast is easy.", "Sleeping late is healthy.", "Forgetting is simple."], a: "Speaking the truth is best." },
    { topic: "MUHAVRE", q: "'ਉਂਗਲਾਂ 'ਤੇ ਨਚਾਉਣਾ' muhavre da arth ki hai?", options: ["Apne ishaare te chalauna", "Nachna sikhana", "Ginti karna", "Chup karwana"], a: "Apne ishaare te chalauna" },
    { topic: "AGGETAR", q: "'ਦੋਸ਼' de aage 'ਨਿਰ-' aggetar laa ke ki banega?", options: ["ਨਿਰਦੋਸ਼", "ਦੋਸ਼ੀ", "ਬੇਦੋਸ਼", "ਕੁਦੋਸ਼"], a: "ਨਿਰਦੋਸ਼" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Success comes with practice.'", options: ["ਅਭਿਆਸ ਨਾਲ ਸਫ਼ਲਤਾ ਮਿਲਦੀ ਹੈ।", "ਅਭਿਆਸ ਨਾਲ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।", "ਅਭਿਆਸ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹੈ।", "ਅਭਿਆਸ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਅਭਿਆਸ ਨਾਲ ਸਫ਼ਲਤਾ ਮਿਲਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਮਾਂ ਕੀਮਤੀ ਹੁੰਦਾ ਹੈ।'", options: ["Time is precious.", "Time is slow.", "Time is loud.", "Time is heavy."], a: "Time is precious." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਮੀਟ ਲੈਣਾ' da ki matlab hai?", options: ["Ankh band karna ya nazarandaz karna", "Bahut hasna", "Daudna", "Likhna"], a: "Ankh band karna ya nazarandaz karna" },
    { topic: "AGGETAR", q: "'ਮੁੱਲ' de aage 'ਅਣ-' aggetar laa ke ki banega?", options: ["ਅਣਮੁੱਲ", "ਸੁਮੁੱਲ", "ਮੁੱਲਵਾਨ", "ਬੇਮੁੱਲ"], a: "ਅਣਮੁੱਲ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Listen carefully before answering.'", options: ["ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਧਿਆਨ ਨਾਲ ਸੁਣੋ।", "ਬਿਨਾਂ ਸੁਣੇ ਬੋਲ ਦਿਓ।", "ਕਿਤਾਬ ਚੁੱਕ ਲਓ।", "ਦਰਵਾਜ਼ਾ ਬੰਦ ਕਰੋ।"], a: "ਜਵਾਬ ਦੇਣ ਤੋਂ ਪਹਿਲਾਂ ਧਿਆਨ ਨਾਲ ਸੁਣੋ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਪਿਆਰ ਨਾਲ ਹਰ ਗੱਲ ਬਣਦੀ ਹੈ।'", options: ["Everything works out with love.", "Anger solves every problem.", "Noise brings peace.", "Haste makes waste."], a: "Everything works out with love." },
    { topic: "MUHAVRE", q: "'ਸਿਰ ਚੁੱਕਣਾ' muhavre da arth daso.", options: ["Himmat ya aawaz uthauna", "So jana", "Bhool jana", "Rona"], a: "Himmat ya aawaz uthauna" },
    { topic: "AGGETAR", q: "'ਪੜ੍ਹ' de aage 'ਅਣ-' aggetar laa ke ki banega?", options: ["ਅਨਪੜ੍ਹ", "ਪੜ੍ਹਿਆ", "ਸੁਪੜ੍ਹ", "ਬੇਪੜ੍ਹ"], a: "ਅਨਪੜ੍ਹ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Kindness costs nothing.'", options: ["ਦਇਆ ਦਾ ਕੋਈ ਮੁੱਲ ਨਹੀਂ ਲੱਗਦਾ।", "ਦਇਆ ਬਹੁਤ ਮਹਿੰਗੀ ਹੈ।", "ਦਇਆ ਬੇਕਾਰ ਹੈ।", "ਦਇਆ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਦਇਆ ਦਾ ਕੋਈ ਮੁੱਲ ਨਹੀਂ ਲੱਗਦਾ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਚੰਗੀ ਸੰਗਤ ਚੰਗੇ ਗੁਣ ਦਿੰਦੀ ਹੈ।'", options: ["Good company gives good qualities.", "Bad weather brings rain.", "Long walks cause pain.", "Loud music wakes neighbors."], a: "Good company gives good qualities." },
    { topic: "MUHAVRE", q: "'ਪੱਲੇ ਬੰਨ੍ਹਣਾ' da ki matlab hai?", options: ["Pakk tarah yaad rakhna", "Kuch sutta marna", "Bistar lagana", "Chhod dena"], a: "Pakk tarah yaad rakhna" },
    { topic: "AGGETAR", q: "'ਹੋਸ਼' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਹੋਸ਼", "ਹੋਸ਼ਮੰਦ", "ਸੁਹੋਸ਼", "ਅਹੋਸ਼"], a: "ਬੇਹੋਸ਼" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Believe in yourself.'", options: ["ਆਪਣੇ ਆਪ 'ਤੇ ਵਿਸ਼ਵਾਸ ਰੱਖੋ।", "ਕਿਸੇ 'ਤੇ ਵਿਸ਼ਵਾਸ ਨਾ ਕਰੋ।", "ਹਾਰ ਮੰਨ ਲਓ।", "ਪਿੱਛੇ ਹਟ ਜਾਓ।"], a: "ਆਪਣੇ ਆਪ 'ਤੇ ਵਿਸ਼ਵਾਸ ਰੱਖੋ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਬਰ ਦਾ ਫਲ ਮਿੱਠਾ ਹੁੰਦਾ ਹੈ।'", options: ["The fruit of patience is sweet.", "The fruit of anger is sweet.", "The fruit of haste is sweet.", "The fruit of fear is sweet."], a: "The fruit of patience is sweet." },
    { topic: "MUHAVRE", q: "'ਮੂੰਹ ਲਟਕਾਉਣਾ' muhavre da arth ki hai?", options: ["Udaas ya naraz dikhna", "Bahut khush hona", "Gana gaana", "Daudna"], a: "Udaas ya naraz dikhna" },
    { topic: "AGGETAR", q: "'ਕਦਰ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਕਦਰ", "ਕਦਰਦਾਨ", "ਸੁਕਦਰ", "ਅਕਦਰ"], a: "ਬੇਕਦਰ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Every day is a new start.'", options: ["ਹਰ ਦਿਨ ਇੱਕ ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਹੁੰਦੀ ਹੈ।", "ਹਰ ਦਿਨ ਇੱਕੋ ਜਿਹਾ ਹੁੰਦਾ ਹੈ।", "ਕੋਈ ਨਵਾਂ ਦਿਨ ਨਹੀਂ ਹੁੰਦਾ।", "ਦਿਨ ਖ਼ਤਮ ਹੋ ਜਾਂਦਾ ਹੈ।"], a: "ਹਰ ਦਿਨ ਇੱਕ ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਹੁੰਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮਦਦ ਕਰਨਾ ਨੇਕ ਕੰਮ ਹੈ।'", options: ["Helping is a noble deed.", "Arguing is a noble deed.", "Ignoring is a noble deed.", "Hiding is a noble deed."], a: "Helping is a noble deed." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਖੁੱਲ੍ਹਣਾ' da ki matlab hai?", options: ["Asliyat samajh aana", "So ke uthna", "Rona", "Bhool jana"], a: "Asliyat samajh aana" },
    { topic: "AGGETAR", q: "'ਕਾਨੂੰਨ' de aage 'ਗ਼ੈਰ-' aggetar laa ke ki banega?", options: ["ਗ਼ੈਰਕਾਨੂੰਨੀ", "ਕਾਨੂੰਨੀ", "ਸੁਕਾਨੂੰਨੀ", "ਬੇਕਾਨੂੰਨੀ"], a: "ਗ਼ੈਰਕਾਨੂੰਨੀ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Stay calm in tough times.'", options: ["ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸ਼ਾਂਤ ਰਹੋ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਘਬਰਾ ਜਾਓ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਭੱਜ ਜਾਓ।", "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸੌਂ ਜਾਓ।"], a: "ਔਖੇ ਵੇਲੇ ਵਿੱਚ ਸ਼ਾਂਤ ਰਹੋ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਖੁਸ਼ੀ ਵੰਡਣ ਨਾਲ ਵਧਦੀ ਹੈ।'", options: ["Happiness grows by sharing.", "Happiness ends by sharing.", "Happiness hides by sharing.", "Happiness fades by sharing."], a: "Happiness grows by sharing." },
    { topic: "MUHAVRE", q: "'ਦਿਲ ਜਿੱਤਣਾ' muhavre da arth daso.", options: ["Pyar ya vishwas naal man moh lena", "Ladai karna", "Darr bhagauna", "Bhool jana"], a: "Pyar ya vishwas naal man moh lena" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Read good books daily.'", options: ["ਰੋਜ਼ ਚੰਗੀਆਂ ਕਿਤਾਬਾਂ ਪੜ੍ਹੋ।", "ਰੋਜ਼ ਝੂਠ ਬੋਲੋ।", "ਰੋਜ਼ ਲੜਾਈ ਕਰੋ।", "ਰੋਜ਼ ਦੇਰ ਨਾਲ ਉੱਠੋ।"], a: "ਰੋਜ਼ ਚੰਗੀਆਂ ਕਿਤਾਬਾਂ ਪੜ੍ਹੋ।" },
    { topic: "AGGETAR", q: "'ਸਹਿਮਤ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸਹਿਮਤ", "ਸਹਿਮਤ", "ਸੁਸਹਿਮਤ", "ਬੇਸਹਿਮਤ"], a: "ਅਸਹਿਮਤ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚਾਈ ਕਦੇ ਛੁਪਦੀ ਨਹੀਂ।'", options: ["Truth never stays hidden.", "Truth always stays hidden.", "Truth never matters.", "Truth is always loud."], a: "Truth never stays hidden." },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਵੰਡਾਉਣਾ' da ki matlab hai?", options: ["Kamm vich madad karna", "Hath dhona", "Chhod jana", "Gussa karna"], a: "Kamm vich madad karna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Speak softly and politely.'", options: ["ਨਰਮ ਅਤੇ ਤਮੀਜ਼ ਨਾਲ ਬੋਲੋ।", "ਜ਼ੋਰ-ਜ਼ੋਰ ਨਾਲ ਚੀਕੋ।", "ਬਿਲਕੁਲ ਨਾ ਬੋਲੋ।", "ਗੁੱਸੇ ਵਿੱਚ ਬੋਲੋ।"], a: "ਨਰਮ ਅਤੇ ਤਮੀਜ਼ ਨਾਲ ਬੋਲੋ।" },
    { topic: "AGGETAR", q: "'ਆਸ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਆਸ", "ਆਸਵੰਦ", "ਸੁਆਸ", "ਬੇਆਸ"], a: "ਨਾਆਸ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਰੰਗ ਲਿਆਉਂਦੀ ਹੈ।'", options: ["Hard work pays off.", "Hard work brings loss.", "Hard work is useless.", "Hard work stops growth."], a: "Hard work pays off." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਪਾਣੀ ਮਰ ਜਾਣਾ' da arth ki hai?", options: ["Sharam khatam ho jana", "Rona aana", "Paani peena", "Khush hona"], a: "Sharam khatam ho jana" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'We respect our elders.'", options: ["ਅਸੀਂ ਆਪਣੇ ਵੱਡਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰਦੇ ਹਾਂ।", "ਅਸੀਂ ਕਿਸੇ ਦਾ ਸਤਿਕਾਰ ਨਹੀਂ ਕਰਦੇ।", "ਅਸੀਂ ਘਰ ਨਹੀਂ ਜਾਂਦੇ।", "ਅਸੀਂ ਪੜ੍ਹਾਈ ਨਹੀਂ ਕਰਦੇ।"], a: "ਅਸੀਂ ਆਪਣੇ ਵੱਡਿਆਂ ਦਾ ਸਤਿਕਾਰ ਕਰਦੇ ਹਾਂ।" }
  ],

  3: [
    { topic: "MUHAVRE", q: "'ਅਸਮਾਨ ਸਿਰ 'ਤੇ ਚੁੱਕਣਾ' muhavre da sahi arth chuno.", options: ["Bahut shor pauna ya zidd karna", "Chupchaap baith jana", "Neend aana", "Safar karna"], a: "Bahut shor pauna ya zidd karna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Every cloud has a silver lining.'", options: ["ਹਰ ਮੁਸ਼ਕਿਲ ਦੇ ਪਿੱਛੇ ਉਮੀਦ ਦੀ ਕਿਰਨ ਹੁੰਦੀ ਹੈ।", "ਅੱਜ ਮੀਂਹ ਪੈਣ ਵਾਲਾ ਹੈ।", "ਰਾਤ ਬਹੁਤ ਹਨੇਰੀ ਹੈ।", "ਸਮਾਂ ਤੇਜ਼ੀ ਨਾਲ ਲੰਘਦਾ ਹੈ।"], a: "ਹਰ ਮੁਸ਼ਕਿਲ ਦੇ ਪਿੱਛੇ ਉਮੀਦ ਦੀ ਕਿਰਨ ਹੁੰਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਜਿੱਥੇ ਚਾਹ ਉੱਥੇ ਰਾਹ।'", options: ["Where there is a will, there is a way.", "Practice makes a man perfect.", "Honesty is the best policy.", "Knowledge is power."], a: "Where there is a will, there is a way." },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਮਲਣਾ' muhavre da ki matlab hai?", options: ["Pachhtana", "Jeet hasil karna", "Dawat dena", "Muskurana"], a: "Pachhtana" },
    { topic: "AGGETAR", q: "'ਸੰਭਵ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸੰਭਵ", "ਸੁਸੰਭਵ", "ਬੇਸੰਭਵ", "ਕੁਸੰਭਵ"], a: "ਅਸੰਭਵ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Actions speak louder than words.'", options: ["ਕੰਮ ਬੋਲਣ ਨਾਲੋਂ ਵੱਧ ਅਸਰ ਕਰਦਾ ਹੈ।", "ਸ਼ਬਦ ਸਭ ਕੁਝ ਹਨ।", "ਬੋਲਣਾ ਬੰਦ ਕਰ ਦਿਓ।", "ਕੰਮ ਕਦੇ ਨਾ ਕਰੋ।"], a: "ਕੰਮ ਬੋਲਣ ਨਾਲੋਂ ਵੱਧ ਅਸਰ ਕਰਦਾ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਆਪਣੀ ਕਦਰ ਆਪ ਕਰਨੀ ਚਾਹੀਦੀ ਹੈ।'", options: ["One should value oneself.", "One should blame others.", "One should stay silent.", "One should travel far."], a: "One should value oneself." },
    { topic: "MUHAVRE", q: "'ਖੂਨ ਪਸੀਨਾ ਇੱਕ ਕਰਨਾ' da ki matlab hai?", options: ["Bahut sakht mehnat karna", "Paise udaana", "So jana", "Jhagda karna"], a: "Bahut sakht mehnat karna" },
    { topic: "AGGETAR", q: "'ਸੰਤੁਸ਼ਟ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸੰਤੁਸ਼ਟ", "ਸੰਤੁਸ਼ਟੀ", "ਸੁਸੰਤੁਸ਼ਟ", "ਬੇਸੰਤੁਸ਼ਟ"], a: "ਅਸੰਤੁਸ਼ਟ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Gratitude changes perspective.'", options: ["ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨਜ਼ਰੀਆ ਬਦਲ ਜਾਂਦਾ ਹੈ।", "ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨੁਕਸਾਨ ਹੁੰਦਾ ਹੈ।", "ਨਜ਼ਰੀਆ ਕਦੇ ਨਹੀਂ ਬਦਲਦਾ।", "ਸ਼ੁਕਰਾਨਾ ਜ਼ਰੂਰੀ ਨਹੀਂ।"], a: "ਸ਼ੁਕਰਾਨਾ ਕਰਨ ਨਾਲ ਨਜ਼ਰੀਆ ਬਦਲ ਜਾਂਦਾ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਮਿੱਤਰ ਮੁਸ਼ਕਿਲ ਵਿੱਚ ਕੰਮ ਆਉਂਦੇ ਹਨ।'", options: ["True friends help in trouble.", "False friends stay forever.", "Friends never meet.", "Friends always argue."], a: "True friends help in trouble." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਧੂੜ ਪਾਉਣਾ' muhavre da arth ki hai?", options: ["Dhokha dena", "Safai karna", "Pyar karna", "Hasna"], a: "Dhokha dena" },
    { topic: "AGGETAR", q: "'ਮਨ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਮਨ", "ਮਨਮੋਹਕ", "ਸੁਮਨ", "ਅਮਨ"], a: "ਬੇਮਨ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Consistency beats intensity.'", options: ["ਲਗਾਤਾਰ ਮਿਹਨਤ ਵੱਧ ਨਤੀਜਾ ਦਿੰਦੀ ਹੈ।", "ਇੱਕ ਦਿਨ ਦੀ ਮਿਹਨਤ ਕਾਫ਼ੀ ਹੈ।", "ਮਿਹਨਤ ਤੋਂ ਬਿਨਾਂ ਜਿੱਤ ਮਿਲਦੀ ਹੈ।", "ਲਗਾਤਾਰ ਕੰਮ ਨਾ ਕਰੋ।"], a: "ਲਗਾਤਾਰ ਮਿਹਨਤ ਵੱਧ ਨਤੀਜਾ ਦਿੰਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਗਿਆਨ ਸਭ ਤੋਂ ਵੱਡੀ ਦੌਲਤ ਹੈ।'", options: ["Knowledge is the greatest wealth.", "Gold is the only wealth.", "Wealth is temporary.", "Books are heavy."], a: "Knowledge is the greatest wealth." },
    { topic: "MUHAVRE", q: "'ਕੰਨ 'ਤੇ ਜੂੰ ਨਾ ਸਰਕਣਾ' da ki matlab hai?", options: ["Koi asar na hona", "Bahut gussa aana", "Bhaj jana", "Rona"], a: "Koi asar na hona" },
    { topic: "AGGETAR", q: "'ਇੱਜ਼ਤ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਇੱਜ਼ਤੀ", "ਇੱਜ਼ਤਦਾਰ", "ਸੁਇੱਜ਼ਤ", "ਅਇੱਜ਼ਤ"], a: "ਬੇਇੱਜ਼ਤੀ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Peace begins with a smile.'", options: ["ਸ਼ਾਂਤੀ ਇੱਕ ਮੁਸਕਾਨ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਸ਼ੋਰ ਨਾਲ ਆਉਂਦੀ ਹੈ।", "ਮੁਸਕਾਨ ਜ਼ਰੂਰੀ ਨਹੀਂ ਹੈ।", "ਸ਼ਾਂਤੀ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਸ਼ਾਂਤੀ ਇੱਕ ਮੁਸਕਾਨ ਨਾਲ ਸ਼ੁਰੂ ਹੁੰਦੀ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਆਪਣੇ ਆਪ ਨੂੰ ਪਛਾਣੋ।'", options: ["Know yourself.", "Forget yourself.", "Hide yourself.", "Blame yourself."], a: "Know yourself." },
    { topic: "MUHAVRE", q: "'ਹਵਾ ਨਾਲ ਗੱਲਾਂ ਕਰਨਾ' muhavre da arth daso.", options: ["Bahut tez bhagna ya chalna", "Hawa vich udna", "Chup rehna", "So jana"], a: "Bahut tez bhagna ya chalna" },
    { topic: "AGGETAR", q: "'ਸਬਰ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸਬਰ", "ਸਬਰਾ", "ਸੁਸਬਰ", "ਕੁਸਬਰ"], a: "ਅਸਬਰ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Learning never stops.'", options: ["ਸਿੱਖਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਦੇ ਨਹੀਂ ਰੁਕਦੀ।", "ਸਿੱਖਣਾ ਬਚਪਨ ਵਿੱਚ ਖ਼ਤਮ ਹੁੰਦਾ ਹੈ।", "ਸਿੱਖਣ ਦੀ ਲੋੜ ਨਹੀਂ ਹੈ।", "ਸਿੱਖਣਾ ਔਖਾ ਹੈ।"], a: "ਸਿੱਖਣ ਦੀ ਪ੍ਰਕਿਰਿਆ ਕਦੇ ਨਹੀਂ ਰੁਕਦੀ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਦਿਲ ਨਾਲ ਕੀਤਾ ਕੰਮ ਸਫਲ ਹੁੰਦਾ ਹੈ।'", options: ["Work done wholeheartedly succeeds.", "Work done in anger succeeds.", "Work done lazily succeeds.", "Work done late succeeds."], a: "Work done wholeheartedly succeeds." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਭਰ ਆਉਣਾ' da ki matlab hai?", options: ["Bhavuk hona ya ansu aana", "Khush hona", "Daudna", "Hasna"], a: "Bhavuk hona ya ansu aana" },
    { topic: "AGGETAR", q: "'ਉਮੀਦ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਉਮੀਦ", "ਉਮੀਦਵਾਰ", "ਸੁਉਮੀਦ", "ਬੇਉਮੀਦ"], a: "ਨਾਉਮੀਦ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Be honest with yourself.'", options: ["ਆਪਣੇ ਆਪ ਨਾਲ ਇਮਾਨਦਾਰ ਰਹੋ।", "ਆਪਣੇ ਆਪ ਨੂੰ ਧੋਖਾ ਦਿਓ।", "ਸੱਚ ਨਾ ਬੋਲੋ।", "ਕੰਮ ਨਾ ਕਰੋ।"], a: "ਆਪਣੇ ਆਪ ਨਾਲ ਇਮਾਨਦਾਰ ਰਹੋ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਹੱਸਣਾ ਸਿਹਤ ਲਈ ਚੰਗਾ ਹੈ।'", options: ["Laughing is good for health.", "Crying is good for health.", "Anger is good for health.", "Stress is good for health."], a: "Laughing is good for health." },
    { topic: "MUHAVRE", q: "'ਗੱਲ ਪੱਕੀ ਹੋਣਾ' muhavre da arth ki hai?", options: ["Faisla ya vaada pakka hona", "Baat bhool jana", "Jhagda hona", "Safar shuru hona"], a: "Faisla ya vaada pakka hona" },
    { topic: "AGGETAR", q: "'ਸਹਿਯੋਗ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸਹਿਯੋਗ", "ਸਹਿਯੋਗੀ", "ਸੁਸਹਿਯੋਗ", "ਬੇਸਹਿਯੋਗ"], a: "ਅਸਹਿਯੋਗ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Focus on what matters.'", options: ["ਉਨ੍ਹਾਂ ਚੀਜ਼ਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ ਜੋ ਜ਼ਰੂਰੀ ਹਨ।", "ਹਰ ਚੀਜ਼ 'ਤੇ ਸ਼ੱਕ ਕਰੋ।", "ਕੁਝ ਵੀ ਨਾ ਸੋਚੋ।", "ਸਮਾਂ ਬਰਬਾਦ ਕਰੋ।"], a: "ਉਨ੍ਹਾਂ ਚੀਜ਼ਾਂ 'ਤੇ ਧਿਆਨ ਦਿਓ ਜੋ ਜ਼ਰੂਰੀ ਹਨ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਦਇਆਵਾਨ ਬਣਨਾ ਵੱਡੀ ਗੱਲ ਹੈ।'", options: ["Being compassionate is a big thing.", "Being rude is a big thing.", "Being late is a big thing.", "Being noisy is a big thing."], a: "Being compassionate is a big thing." },
    { topic: "MUHAVRE", q: "'ਸਿਰ 'ਤੇ ਭਾਰ ਪੈਣਾ' da ki matlab hai?", options: ["Zimmedari aana", "Chhutti milna", "Khana milna", "Gana sunna"], a: "Zimmedari aana" },
    { topic: "AGGETAR", q: "'ਸੁਰੱਖਿਅਤ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸੁਰੱਖਿਅਤ", "ਸੁਰੱਖਿਆ", "ਸੁਸੁਰੱਖਿਅਤ", "ਬੇਸੁਰੱਖਿਅਤ"], a: "ਅਸੁਰੱਖਿਅਤ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Small steps build big results.'", options: ["ਛੋਟੇ ਕਦਮ ਵੱਡੇ ਨਤੀਜੇ ਬਣਾਉਂਦੇ ਹਨ।", "ਛੋਟੇ ਕਦਮ ਬੇਕਾਰ ਹਨ।", "ਕਦਮ ਨਾ ਚੁੱਕੋ।", "ਨਤੀਜੇ ਕਦੇ ਨਹੀਂ ਆਉਂਦੇ।"], a: "ਛੋਟੇ ਕਦਮ ਵੱਡੇ ਨਤੀਜੇ ਬਣਾਉਂਦੇ ਹਨ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਬਰ ਰੱਖਣ ਵਾਲਾ ਕਦੇ ਹਾਰਦਾ ਨਹੀਂ।'", options: ["One who stays patient never loses.", "One who stays angry never loses.", "One who stays lazy never loses.", "One who stays late never loses."], a: "One who stays patient never loses." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਚੁਰਾਉਣਾ' muhavre da arth daso.", options: ["Nazar bachauna ya sharminda hona", "Pyar naal dekhna", "Gaana gaana", "Aaram karna"], a: "Nazar bachauna ya sharminda hona" },
    { topic: "AGGETAR", q: "'ਭਰੋਸਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਭਰੋਸਾ", "ਭਰੋਸੇਮੰਦ", "ਸੁਭਰੋਸਾ", "ਅਭਰੋਸਾ"], a: "ਬੇਭਰੋਸਾ" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Kind words stay forever.'", options: ["ਮਿੱਠੇ ਬੋਲ ਹਮੇਸ਼ਾ ਯਾਦ ਰਹਿੰਦੇ ਹਨ।", "ਕੌੜੇ ਬੋਲ ਹਮੇਸ਼ਾ ਚੰਗੇ ਹੁੰਦੇ ਹਨ।", "ਬੋਲਣਾ ਛੱਡ ਦਿਓ।", "ਸ਼ਬਦ ਭੁੱਲ ਜਾਂਦੇ ਹਨ।"], a: "ਮਿੱਠੇ ਬੋਲ ਹਮੇਸ਼ਾ ਯਾਦ ਰਹਿੰਦੇ ਹਨ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਹੌਂਸਲਾ ਰੱਖੋ।'", options: ["Keep courage.", "Lose hope.", "Run away.", "Stay quiet."], a: "Keep courage." },
    { topic: "MUHAVRE", q: "'ਲਕੀਰ ਦਾ ਫ਼ਕੀਰ ਹੋਣਾ' da ki matlab hai?", options: ["Purani reet te hi chalna", "Nayi cheez banana", "Bahut ameer hona", "Tez daudna"], a: "Purani reet te hi chalna" }
  ],

  4: [
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'True strength lies in staying calm.'", options: ["ਅਸਲੀ ਤਾਕਤ ਸ਼ਾਂਤ ਰਹਿਣ ਵਿੱਚ ਹੈ।", "ਉੱਚੀ ਆਵਾਜ਼ ਵਿੱਚ ਬੋਲਣਾ ਸਹੀ ਹੈ।", "ਹਮੇਸ਼ਾ ਕਾਹਲੀ ਵਿੱਚ ਰਹੋ।", "ਕੁਝ ਵੀ ਯਾਦ ਨਹੀਂ ਰਹਿੰਦਾ।"], a: "ਅਸਲੀ ਤਾਕਤ ਸ਼ਾਂਤ ਰਹਿਣ ਵਿੱਚ ਹੈ।" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਮਾਂ ਕਿਸੇ ਦੀ ਉਡੀਕ ਨਹੀਂ ਕਰਦਾ।'", options: ["Time waits for no one.", "Happiness comes easily.", "Words speak louder.", "Stars shine at noon."], a: "Time waits for no one." },
    { topic: "MUHAVRE", q: "'ਦਾਲ ਵਿੱਚ ਕੁਝ ਕਾਲਾ ਹੋਣਾ' da matlab daso.", options: ["Kuch gadbad ya shaq hona", "Sab kuch bilkul saaf hona", "Khana swaad hona", "Bhookh lagna"], a: "Kuch gadbad ya shaq hona" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'You have already come so far.'", options: ["ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਕਾਫ਼ੀ ਅੱਗੇ ਆ ਚੁੱਕੇ ਹੋ।", "ਅਸੀਂ ਅਜੇ ਸ਼ੁਰੂ ਵੀ ਨਹੀਂ ਕੀਤਾ।", "ਸਫ਼ਰ ਇੱਥੇ ਹੀ ਮੁੱਕ ਗਿਆ।", "ਕੋਈ ਵੀ ਨਹੀਂ ਆਇਆ।"], a: "ਤੁਸੀਂ ਪਹਿਲਾਂ ਹੀ ਕਾਫ਼ੀ ਅੱਗੇ ਆ ਚੁੱਕੇ ਹੋ।" },
    { topic: "AGGETAR", q: "'ਸੰਭਾਲ' de aage 'ਅਣ-' aggetar laa ke ki banega?", options: ["ਅਣਸੰਭਾਲ", "ਸੁਸੰਭਾਲ", "ਸੰਭਾਲਿਆ", "ਬੇਸੰਭਾਲ"], a: "ਅਣਸੰਭਾਲ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਅਤੇ ਸਬਰ ਨਾਲ ਮੰਜ਼ਿਲ ਮਿਲਦੀ ਹੈ।'", options: ["Hard work and patience lead to the goal.", "Laziness leads to the goal.", "Fear leads to the goal.", "Luck alone leads to the goal."], a: "Hard work and patience lead to the goal." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਦਾ ਨੂਰ ਹੋਣਾ' muhavre da arth ki hai?", options: ["Bahut pyara ya khushi da karan hona", "Gussa aana", "Bhool jana", "So jana"], a: "Bahut pyara ya khushi da karan hona" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Graceful mind shines brightest.'", options: ["ਕਿਰਪਾਲੂ ਮਨ ਸਭ ਤੋਂ ਵੱਧ ਚਮਕਦਾ ਹੈ।", "ਗੁੱਸੇ ਵਾਲਾ ਮਨ ਚਮਕਦਾ ਹੈ।", "ਮਨ ਕਦੇ ਨਹੀਂ ਚਮਕਦਾ।", "ਸ਼ੋਰ ਨਾਲ ਮਨ ਚਮਕਦਾ ਹੈ।"], a: "ਕਿਰਪਾਲੂ ਮਨ ਸਭ ਤੋਂ ਵੱਧ ਚਮਕਦਾ ਹੈ।" },
    { topic: "AGGETAR", q: "'ਤਿਆਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਤਿਆਰ", "ਤਿਆਰੀ", "ਸੁਤਿਆਰ", "ਬੇਤਿਆਰ"], a: "ਨਾਤਿਆਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਖੁਸ਼ ਰਹਿਣਾ ਸਭ ਤੋਂ ਵੱਡੀ ਕਲਾ ਹੈ।'", options: ["Staying happy is the greatest art.", "Staying angry is the greatest art.", "Staying sad is the greatest art.", "Staying idle is the greatest art."], a: "Staying happy is the greatest art." },
    { topic: "MUHAVRE", q: "'ਦਿਲ ਖੋਲ੍ਹ ਕੇ ਗੱਲ ਕਰਨਾ' da ki matlab hai?", options: ["Bina lukaye saaf-saaf gal karna", "Chup rehna", "Jhooth bolna", "Bhaj jana"], a: "Bina lukaye saaf-saaf gal karna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Every effort counts.'", options: ["ਹਰ ਕੋਸ਼ਿਸ਼ ਦਾ ਮੁੱਲ ਹੁੰਦਾ ਹੈ।", "ਕੋਸ਼ਿਸ਼ ਬੇਕਾਰ ਹੈ।", "ਕੋਸ਼ਿਸ਼ ਨਾ ਕਰੋ।", "ਕੋਸ਼ਿਸ਼ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਹਰ ਕੋਸ਼ਿਸ਼ ਦਾ ਮੁੱਲ ਹੁੰਦਾ ਹੈ।" },
    { topic: "AGGETAR", q: "'ਵਫ਼ਾ' de aage 'ਬੇ-' aggetar laa ke ki banega?", options: ["ਬੇਵਫ਼ਾ", "ਵਫ਼ਾਦਾਰ", "ਸੁਵਫ਼ਾ", "ਅਵਫ਼ਾ"], a: "ਬੇਵਫ਼ਾ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਫ਼ਰ ਖੂਬਸੂਰਤ ਹੋਵੇ ਤਾਂ ਥਕਾਵਟ ਨਹੀਂ ਹੁੰਦੀ।'", options: ["If the journey is beautiful, there is no fatigue.", "Journeys always cause fatigue.", "Walking is never fun.", "Travel has no meaning."], a: "If the journey is beautiful, there is no fatigue." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਵਿੱਚ ਵਸਾਉਣਾ' muhavre da arth daso.", options: ["Dil te dimag vich hamesha rakhna", "Bhool jana", "Gussa karna", "Rona"], a: "Dil te dimag vich hamesha rakhna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Celebrate your journey.'", options: ["ਆਪਣੇ ਸਫ਼ਰ ਦਾ ਜਸ਼ਨ ਮਨਾਓ।", "ਆਪਣਾ ਸਫ਼ਰ ਭੁੱਲ ਜਾਓ।", "ਸਫ਼ਰ ਰੋਕ ਦਿਓ।", "ਉਦਾਸ ਹੋ ਜਾਓ।"], a: "ਆਪਣੇ ਸਫ਼ਰ ਦਾ ਜਸ਼ਨ ਮਨਾਓ।" },
    { topic: "AGGETAR", q: "'ਮੁਮਕਿਨ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਮੁਮਕਿਨ", "ਮੁਮਕਿਨ", "ਸੁਮੁਮਕਿਨ", "ਬੇਮੁਮਕਿਨ"], a: "ਨਾਮੁਮਕਿਨ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸੱਚੇ ਲੋਕ ਹਮੇਸ਼ਾ ਅੱਗੇ ਵਧਦੇ ਹਨ।'", options: ["Sincere people always move forward.", "Sincere people always stay back.", "Sincere people lose always.", "Sincere people hide always."], a: "Sincere people always move forward." },
    { topic: "MUHAVRE", q: "'ਹੱਥ ਮਜ਼ਬੂਤ ਕਰਨਾ' da ki matlab hai?", options: ["Sahara ya taakat dena", "Hath todna", "Chhod dena", "Gussa karna"], a: "Sahara ya taakat dena" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'You did wonderfully well.'", options: ["ਤੁਸੀਂ ਬਹੁਤ ਹੀ ਸ਼ਾਨਦਾਰ ਕੀਤਾ।", "ਤੁਸੀਂ ਕੁਝ ਵੀ ਨਹੀਂ ਕੀਤਾ।", "ਤੁਸੀਂ ਬਹੁਤ ਦੇਰ ਕੀਤੀ।", "ਤੁਸੀਂ ਹਾਰ ਗਏ।"], a: "ਤੁਸੀਂ ਬਹੁਤ ਹੀ ਸ਼ਾਨਦਾਰ ਕੀਤਾ।" },
    { topic: "AGGETAR", q: "'ਕਦਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਕਦਰ", "ਕਦਰਦਾਨ", "ਸੁਕਦਰ", "ਅਕਦਰ"], a: "ਨਾਕਦਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਚੰਗੀਆਂ ਯਾਦਾਂ ਸਾਥ ਰਹਿੰਦੀਆਂ ਹਨ।'", options: ["Good memories stay with us.", "Good memories disappear quickly.", "Memories never matter.", "Memories bring harm."], a: "Good memories stay with us." },
    { topic: "MUHAVRE", q: "'ਅੱਖਾਂ ਖੁੱਲ੍ਹੀਆਂ ਰੱਖਣਾ' muhavre da arth ki hai?", options: ["Chaukanna ya satark rehna", "So jana", "Bhool jana", "Darrna"], a: "Chaukanna ya satark rehna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Shine bright like a star.'", options: ["ਇੱਕ ਤਾਰੇ ਵਾਂਗ ਚਮਕਦੇ ਰਹੋ।", "ਹਨੇਰੇ ਵਿੱਚ ਲੁਕ ਜਾਓ।", "ਸੌਂਦੇ ਰਹੋ।", "ਬੁਝ ਜਾਓ।"], a: "ਇੱਕ ਤਾਰੇ ਵਾਂਗ ਚਮਕਦੇ ਰਹੋ।" },
    { topic: "AGGETAR", q: "'ਸਹਿਯੋਗੀ' de aage 'ਅ-' aggetar laa ke ki banega?", options: ["ਅਸਹਿਯੋਗੀ", "ਸਹਿਯੋਗੀ", "ਸੁਸਹਿਯੋਗੀ", "ਬੇਸਹਿਯੋਗੀ"], a: "ਅਸਹਿਯੋਗੀ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਮਿਹਨਤ ਕਦੇ ਧੋਖਾ ਨਹੀਂ ਦਿੰਦੀ।'", options: ["Hard work never betrays.", "Hard work always betrays.", "Hard work hides truth.", "Hard work brings fear."], a: "Hard work never betrays." },
    { topic: "MUHAVRE", q: "'ਦਿਲੋਂ ਦੁਆ ਦੇਣਾ' da ki matlab hai?", options: ["Sachhe mann naal bhali kamna karna", "Bura bolna", "Bhool jana", "Chup rehna"], a: "Sachhe mann naal bhali kamna karna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Peace is within you.'", options: ["ਸ਼ਾਂਤੀ ਤੁਹਾਡੇ ਅੰਦਰ ਹੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਕਿਤੇ ਨਹੀਂ ਹੈ।", "ਸ਼ਾਂਤੀ ਬਾਹਰ ਮਿਲਦੀ ਹੈ।", "ਸ਼ਾਂਤੀ ਮੁਸ਼ਕਿਲ ਹੈ।"], a: "ਸ਼ਾਂਤੀ ਤੁਹਾਡੇ ਅੰਦਰ ਹੀ ਹੈ।" },
    { topic: "AGGETAR", q: "'ਭਰੋਸੇਮੰਦ' de aage 'ਗ਼ੈਰ-' aggetar laa ke ki banega?", options: ["ਗ਼ੈਰਭਰੋਸੇਮੰਦ", "ਭਰੋਸੇਮੰਦ", "ਸੁਭਰੋਸੇਮੰਦ", "ਬੇਭਰੋਸੇਮੰਦ"], a: "ਗ਼ੈਰਭਰੋਸੇਮੰਦ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਅੱਜ ਦਾ ਦਿਨ ਯਾਦਗਾਰ ਹੈ।'", options: ["Today is a memorable day.", "Today is a forgotten day.", "Today is a boring day.", "Today is a hard day."], a: "Today is a memorable day." },
    { topic: "MUHAVRE", q: "'ਅਸਮਾਨ ਛੂਹਣਾ' muhavre da arth daso.", options: ["Bahut tarakki ya kamyabi pauna", "Zameen te girna", "So jana", "Rona"], a: "Bahut tarakki ya kamyabi pauna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Stay true to your roots.'", options: ["ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਨਾਲ ਜੁੜੇ ਰਹੋ।", "ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਭੁੱਲ ਜਾਓ।", "ਦੂਰ ਭੱਜ ਜਾਓ।", "ਬਦਲ ਨਾ ਸਕੋ।"], a: "ਆਪਣੀਆਂ ਜੜ੍ਹਾਂ ਨਾਲ ਜੁੜੇ ਰਹੋ।" },
    { topic: "AGGETAR", q: "'ਸਮਝਦਾਰ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਸਮਝਦਾਰ", "ਸਮਝਦਾਰ", "ਸੁਸਮਝਦਾਰ", "ਬੇਸਮਝਦਾਰ"], a: "ਨਾਸਮਝਦਾਰ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਸਫ਼ਰ ਪੂਰਾ ਹੋਇਆ।'", options: ["The journey is complete.", "The journey is cancelled.", "The journey is delayed.", "The journey is lost."], a: "The journey is complete." },
    { topic: "MUHAVRE", q: "'ਖੁਸ਼ੀਆਂ ਦੀ ਬਹਾਰ ਆਉਣਾ' da ki matlab hai?", options: ["Bahut khushiyan aana", "Gham aana", "Barish rukna", "So jana"], a: "Bahut khushiyan aana" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Always keep learning.'", options: ["ਹਮੇਸ਼ਾ ਸਿੱਖਦੇ ਰਹੋ।", "ਸਿੱਖਣਾ ਬੰਦ ਕਰੋ।", "ਪਿੱਛੇ ਮੁੜੋ।", "ਚੁੱਪ ਰਹੋ।"], a: "ਹਮੇਸ਼ਾ ਸਿੱਖਦੇ ਰਹੋ।" },
    { topic: "AGGETAR", q: "'ਮਨਪਸੰਦ' de aage 'ਨਾ-' aggetar laa ke ki banega?", options: ["ਨਾਮਨਪਸੰਦ", "ਮਨਪਸੰਦ", "ਸੁਮਨਪਸੰਦ", "ਬੇਮਨਪਸੰਦ"], a: "ਨਾਮਨਪਸੰਦ" },
    { topic: "PUNJABI → ENG", q: "Translate into English: 'ਤੁਹਾਡੀ ਮਿਹਨਤ ਰੰਗ ਲਿਆਈ ਹੈ।'", options: ["Your hard work has paid off.", "Your hard work failed.", "Your hard work stopped.", "Your hard work was hidden."], a: "Your hard work has paid off." },
    { topic: "MUHAVRE", q: "'ਦਿਲ ਖੁਸ਼ ਹੋਣਾ' muhavre da arth ki hai?", options: ["Bahut khushi milna", "Udaas hona", "Gussa aana", "Bhool jana"], a: "Bahut khushi milna" },
    { topic: "ENG → PUNJABI", q: "Translate into Punjabi: 'Here is to new beginnings.'", options: ["ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਲਈ ਸ਼ੁਭਕਾਮਨਾਵਾਂ।", "ਸਭ ਖ਼ਤਮ ਹੋ ਗਿਆ।", "ਕੋਈ ਸ਼ੁਰੂਆਤ ਨਹੀਂ।", "ਅੱਜ ਕੁਝ ਨਹੀਂ।"], a: "ਨਵੀਂ ਸ਼ੁਰੂਆਤ ਲਈ ਸ਼ੁਭਕਾਮਨਾਵਾਂ।" }
  ]
};

// Game state
let currentLevel = 1;
let targetQueue = [];
let backupQueue = [];
let completedCount = 0;
let score = 0;
let lives = 2;
let currentQ = null;
let selectedOption = "";
let answeredCurrent = false;

const gameCard = document.getElementById("gameCard");
const summaryCard = document.getElementById("summaryCard");
const finaleCard = document.getElementById("finaleCard");
const mcqContainer = document.getElementById("mcqContainer");
const submitAnswerBtn = document.getElementById("submitAnswerBtn");
const feedbackBox = document.getElementById("feedbackBox");
const nextQuestionBtn = document.getElementById("nextQuestionBtn");

function playCelebrationTune() {
  try {
    const AudioCtx = window.AudioContext || window.webkitAudioContext;
    if (!AudioCtx) return;
    const ctx = new AudioCtx();
    const notes = [523.25, 659.25, 783.99, 1046.5, 1318.5];
    notes.forEach((freq, idx) => {
      const osc = ctx.createOscillator();
      const gain = ctx.createGain();
      osc.type = "triangle";
      osc.frequency.value = freq;
      gain.gain.setValueAtTime(0.09, ctx.currentTime + idx * 0.13);
      gain.gain.exponentialRampToValueAtTime(0.001, ctx.currentTime + idx * 0.13 + 0.42);
      osc.connect(gain);
      gain.connect(ctx.destination);
      osc.start(ctx.currentTime + idx * 0.13);
      osc.stop(ctx.currentTime + idx * 0.13 + 0.44);
    });
  } catch (_) {}
}

function spawnRain(emojis = ["🌸", "🌺", "🌼", "🌹", "🎉", "✨", "🎆"], count = 36) {
  const layer = document.getElementById("rainLayer");
  if (!layer) return;
  for (let i = 0; i < count; i++) {
    const drop = document.createElement("div");
    drop.className = "rain-drop";
    drop.textContent = emojis[Math.floor(Math.random() * emojis.length)];
    drop.style.left = `${Math.random() * 100}%`;
    drop.style.animationDuration = `${2.2 + Math.random() * 2.2}s`;
    drop.style.animationDelay = `${Math.random() * 0.6}s`;
    layer.appendChild(drop);
    setTimeout(() => drop.remove(), 4800);
  }
}

function updateHud() {
  const qProg = document.getElementById("qProgressPill");
  const scPill = document.getElementById("scorePill");
  const lvPill = document.getElementById("livesPill");
  const bkPill = document.getElementById("backupPill");
  const pInfo = document.getElementById("poolInfo");
  const pBar = document.getElementById("progressBar");

  if (qProg) qProg.textContent = `Question ${Math.min(completedCount + 1, TARGET_QUESTIONS)} / ${TARGET_QUESTIONS}`;
  if (scPill) scPill.textContent = `Score: ${score}`;
  if (lvPill) lvPill.textContent = `Lives: ${"❤️".repeat(Math.max(0, lives)) || "0"}`;
  if (bkPill) bkPill.textContent = `Backup: ${backupQueue.length}`;
  if (pInfo) pInfo.textContent = `Level ${currentLevel} • Completed: ${completedCount} / ${TARGET_QUESTIONS}`;
  if (pBar) pBar.style.width = `${(completedCount / TARGET_QUESTIONS) * 100}%`;

  document.querySelectorAll(".level-btn").forEach((btn) => {
    btn.classList.toggle("active", Number(btn.dataset.level) === currentLevel);
  });
}

function renderMcqOptions(options) {
  if (!mcqContainer) return;
  mcqContainer.innerHTML = "";
  mcqContainer.classList.remove("hidden");
  selectedOption = "";
  const letters = ["A", "B", "C", "D"];

  options.forEach((opt, idx) => {
    const btn = document.createElement("button");
    btn.type = "button";
    btn.className = "mcq-btn";
    btn.textContent = `${letters[idx]}. ${opt}`;
    btn.addEventListener("click", () => {
      if (answeredCurrent) return;
      mcqContainer.querySelectorAll(".mcq-btn").forEach((b) => b.classList.remove("selected"));
      btn.classList.add("selected");
      selectedOption = opt;
    });
    mcqContainer.appendChild(btn);
  });
}

function highlightMcqResult(userChoice) {
  if (!mcqContainer || !currentQ) return;
  mcqContainer.querySelectorAll(".mcq-btn").forEach((btn) => {
    const text = btn.textContent.replace(/^[A-D]\.\s*/, "").trim();
    if (text === currentQ.answer.trim()) {
      btn.classList.add("correct-mark");
    } else if (text === userChoice.trim()) {
      btn.classList.add("wrong-mark");
    }
    btn.disabled = true;
  });
}

function pullNextQuestion() {
  if (completedCount >= TARGET_QUESTIONS) {
    handleLevelComplete();
    return;
  }

  currentQ = targetQueue.shift();
  if (!currentQ && backupQueue.length > 0) {
    currentQ = backupQueue.shift();
  }
  if (!currentQ) {
    handleLevelComplete();
    return;
  }

  answeredCurrent = false;
  selectedOption = "";

  const qTag = document.getElementById("questionTag");
  const qText = document.getElementById("questionText");
  if (qTag) qTag.textContent = currentQ.tag;
  if (qText) qText.textContent = currentQ.question;

  if (feedbackBox) {
    feedbackBox.className = "feedback-box hidden";
    feedbackBox.textContent = "";
  }
  nextQuestionBtn?.classList.add("hidden");
  if (submitAnswerBtn) submitAnswerBtn.disabled = false;

  renderMcqOptions(currentQ.options);
  updateHud();
}

document.getElementById("answerForm")?.addEventListener("submit", (e) => {
  e.preventDefault();
  if (answeredCurrent || !currentQ || !selectedOption) return;

  answeredCurrent = true;
  if (submitAnswerBtn) submitAnswerBtn.disabled = true;
  highlightMcqResult(selectedOption);

  const isCorrect = selectedOption.trim() === currentQ.answer.trim();

  if (isCorrect) {
    score += 1;
    completedCount += 1;
    if (feedbackBox) {
      feedbackBox.className = "feedback-box ok";
      feedbackBox.textContent = `✓ Sahi jawab! (${currentQ.answer})`;
    }
    nextQuestionBtn?.classList.remove("hidden");
    updateHud();
    return;
  }

  if (backupQueue.length > 0) {
    targetQueue.unshift(backupQueue.shift());
  }

  if (currentLevel === 2) {
    lives = Math.max(0, lives - 1);
    updateHud();
    if (lives <= 0) {
      showOutSummary(2, "Level 2 mein life khatam ho gayi!");
      return;
    }
  } else {
    lives = Math.max(1, lives - 1);
  }

  completedCount += 1;
  if (feedbackBox) {
    feedbackBox.className = "feedback-box bad";
    feedbackBox.textContent = `✕ Galat jawab! Sahi jawab: ${currentQ.answer}`;
  }
  nextQuestionBtn?.classList.remove("hidden");
  updateHud();
});

nextQuestionBtn?.addEventListener("click", () => {
  pullNextQuestion();
});

function showOutSummary(lvl, reason) {
  gameCard?.classList.add("hidden");
  summaryCard?.classList.remove("hidden");

  const sTitle = document.getElementById("summaryTitle");
  const sMsg = document.getElementById("summaryMessage");
  const sExt = document.getElementById("summaryExtras");
  const pNext = document.getElementById("proceedNextBtn");
  const rCurr = document.getElementById("retryCurrentBtn");

  if (sTitle) sTitle.textContent = `Level ${lvl} Out!`;
  if (sMsg) sMsg.textContent = reason;
  if (sExt) sExt.textContent = `Score: ${score} | Completed: ${completedCount} / ${TARGET_QUESTIONS}`;
  pNext?.classList.add("hidden");
  if (rCurr) rCurr.onclick = () => startLevel(lvl);
}

function handleLevelComplete() {
  playCelebrationTune();
  spawnRain(["🌸", "🌺", "🌼", "🌹", "🎉", "✨"], 40);
  gameCard?.classList.add("hidden");

  const sTitle = document.getElementById("summaryTitle");
  const sMsg = document.getElementById("summaryMessage");
  const sExt = document.getElementById("summaryExtras");
  const pNext = document.getElementById("proceedNextBtn");
  const rCurr = document.getElementById("retryCurrentBtn");

  if (currentLevel < 4) {
    summaryCard?.classList.remove("hidden");
    if (sTitle) sTitle.textContent = `Level ${currentLevel} Complete! 🎉`;
    if (sMsg) sMsg.textContent = `Bahut badhiya! Ab Level ${currentLevel + 1} ke liye ready ho jaao.`;
    if (sExt) sExt.textContent = `Score: ${score} / ${TARGET_QUESTIONS}`;
    if (pNext) {
      pNext.classList.remove("hidden");
      pNext.textContent = `Start Level ${currentLevel + 1} →`;
      pNext.onclick = () => startLevel(currentLevel + 1);
    }
    if (rCurr) rCurr.onclick = () => startLevel(currentLevel);
  } else {
    finaleCard?.classList.remove("hidden");
    const fText = document.getElementById("finaleText");
    if (fText) {
      fText.textContent = `Grand Celebration! Tumne saare levels poore kar liye! Final Score: ${score} / ${TARGET_QUESTIONS}.`;
    }
    spawnRain(["🎆", "✨", "🎉", "🥳", "🌸", "🎂", "🏆"], 65);
  }
}

const bringKnifeBtn = document.getElementById("bringKnifeBtn");
const cutCakeBtn = document.getElementById("cutCakeBtn");
const feedCreamBtn = document.getElementById("feedCreamBtn");
const cakeVisual = document.getElementById("cakeVisual");
const cakeStatus = document.getElementById("cakeStatus");

bringKnifeBtn?.addEventListener("click", () => {
  playCelebrationTune();
  if (cakeVisual) cakeVisual.textContent = "🔪🎂✨";
  if (cakeStatus) cakeStatus.textContent = "Knife aa gayi! Ab cake cut karo.";
  if (bringKnifeBtn) bringKnifeBtn.disabled = true;
  if (cutCakeBtn) cutCakeBtn.disabled = false;
});

cutCakeBtn?.addEventListener("click", () => {
  spawnRain(["🍰", "🎂", "🎉", "✨"], 30);
  if (cakeVisual) cakeVisual.textContent = "🍰🎂🥳";
  if (cakeStatus) cakeStatus.textContent = "Cake cut ho gaya! Ab celebration bite khilao.";
  if (cutCakeBtn) cutCakeBtn.disabled = true;
  if (feedCreamBtn) feedCreamBtn.disabled = false;
});

feedCreamBtn?.addEventListener("click", () => {
  playCelebrationTune();
  if (cakeVisual) cakeVisual.textContent = "🍰🍦😊🎆";
  if (cakeStatus) cakeStatus.textContent = "Grand Celebration complete! Full-on party!";
  if (feedCreamBtn) feedCreamBtn.disabled = true;
  spawnRain(["🎆", "✨", "🎉", "🥳", "🌸", "🎂", "🏆"], 60);
});

document.getElementById("moreFireworksBtn")?.addEventListener("click", () => {
  playCelebrationTune();
  spawnRain(["🎆", "✨", "🎉", "🥳", "🌸", "🎂", "🏆"], 55);
});

document.getElementById("replayAllBtn")?.addEventListener("click", () => {
  if (bringKnifeBtn) bringKnifeBtn.disabled = false;
  if (cutCakeBtn) cutCakeBtn.disabled = true;
  if (feedCreamBtn) feedCreamBtn.disabled = true;
  if (cakeVisual) cakeVisual.textContent = "🎂";
  if (cakeStatus) cakeStatus.textContent = "Step 1: Knife le aao cake cut karne ke liye.";
  startLevel(1);
});

function startLevel(lvl) {
  currentLevel = lvl;
  const seeds = LEVEL_SEEDS[lvl] || LEVEL_SEEDS[1];
  const freshPool = buildUniquePool(seeds, lvl);

  targetQueue = freshPool.slice(0, TARGET_QUESTIONS);
  backupQueue = freshPool.slice(TARGET_QUESTIONS, TARGET_QUESTIONS + BACKUP_QUESTIONS);
  completedCount = 0;
  score = 0;
  lives = lvl === 2 ? 1 : 2;

  summaryCard?.classList.add("hidden");
  finaleCard?.classList.add("hidden");
  gameCard?.classList.remove("hidden");

  pullNextQuestion();
}

document.getElementById("restartLevelBtn")?.addEventListener("click", () => startLevel(currentLevel));
document.getElementById("levelButtons")?.addEventListener("click", (e) => {
  const btn = e.target.closest(".level-btn");
  if (!btn) return;
  startLevel(Number(btn.dataset.level));
});

document.getElementById("startChallengeBtn")?.addEventListener("click", () => {
  document.getElementById("openingModal")?.classList.add("hidden");
  startLevel(1);
});


