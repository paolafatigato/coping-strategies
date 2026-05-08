// ============================================================
// STRATEGY DATA
// ============================================================
var STRATEGIES = [
  {
    id: "box-breathing",
    icon: "🌬️", iconBg: "#e0f7f4", iconColor: "#047857",
    title: "Box Breathing", sub: "Respirazione a quadrato",
    number: "01",
    emotions: ["anger","anxiety","stress"],
    emotionLabels: ["😡 Anger","😰 Anxiety","😩 Stress"],
    who: ["active","reflective"],
    whoLabels: ["🏃 Active","📖 Reflective"],
    situations: ["Before a test","During an argument","When overwhelmed"],
    howTo: [
      "Breathe IN slowly for 4 counts.",
      "HOLD your breath for 4 counts.",
      "Breathe OUT slowly for 4 counts.",
      "HOLD again for 4 counts.",
      "Repeat 3-5 times and notice the difference."
    ],
    science: "When angry or anxious, our amygdala releases cortisol and adrenaline. Slow, controlled breathing activates the <strong>vagus nerve</strong>, which sends a 'calm down' signal — switching you from <em>fight-or-flight</em> to <em>rest-and-digest</em> mode.",
    summary: "A controlled breathing technique using a 4-count rhythm to activate your nervous system's calm response. Works in under 2 minutes.",
    quiz: [
      { q: "What does box breathing activate?", opts: ["The amygdala","The vagus nerve","The hippocampus","The spinal cord"], ans: 1, exp: "The vagus nerve connects brain to heart. Stimulating it through slow breathing reduces heart rate and stress hormones." },
      { q: "How many counts per phase of box breathing?", opts: ["2","8","4","10"], ans: 2, exp: "4 counts in, hold 4, out 4, hold 4 — a 'box' with four equal sides." },
      { q: "Box breathing switches you from _______ to _______ mode.", opts: ["rest to fight","fight-or-flight to rest-and-digest","happy to sad","asleep to awake"], ans: 1, exp: "Fight-or-flight (sympathetic) causes panic. Rest-and-digest (parasympathetic) brings calm." }
    ]
  },
  {
    id: "reframing",
    icon: "🔄", iconBg: "#f3f0ff", iconColor: "#6c2bd9",
    title: "Reframing", sub: "Ristrutturazione cognitiva",
    number: "02",
    emotions: ["anxiety","sadness","shame"],
    emotionLabels: ["😰 Anxiety","😢 Sadness","😳 Shame"],
    who: ["reflective","creative"],
    whoLabels: ["📖 Reflective","🎨 Creative"],
    situations: ["After a failure","When you make a mistake","When thinking negatively about yourself"],
    howTo: [
      "Notice the negative automatic thought (e.g. 'I am stupid').",
      "Ask: Is this thought 100% true? What is the evidence?",
      "Ask: What would I say to a good friend in this situation?",
      "Replace the thought with a more balanced, realistic one.",
      "Write it down to make it concrete."
    ],
    science: "CBT identifies <strong>cognitive distortions</strong> — unhelpful thinking patterns like catastrophising, black-and-white thinking, or mind-reading. Reframing trains the prefrontal cortex to override these patterns by deliberately generating balanced interpretations.",
    summary: "Identify a negative automatic thought, challenge it with evidence, and replace it with a balanced, realistic alternative.",
    quiz: [
      { q: "What is a 'cognitive distortion'?", opts: ["A healthy thought","An unhelpful, exaggerated thinking pattern","A type of emotion","A breathing exercise"], ans: 1, exp: "'I am a total failure' is a distortion. A balanced version: 'I did not do well this time. I can learn from this.'" },
      { q: "Which question is most useful when reframing?", opts: ["Why am I so stupid?","What would I say to a good friend here?","How can I avoid this feeling?","Who is to blame?"], ans: 1, exp: "Self-compassion is key. We are often kinder to friends than to ourselves. This perspective breaks the self-critical loop." },
      { q: "'I failed this test so I am stupid and will never succeed.' This is an example of:", opts: ["A balanced thought","Positive thinking","Catastrophising","Grounding"], ans: 2, exp: "Catastrophising means jumping to the worst possible interpretation. A reframe: 'I found this test difficult. I can study more and improve.'" }
    ]
  },
  {
    id: "grounding",
    icon: "🌿", iconBg: "#f0fff9", iconColor: "#047857",
    title: "Grounding 5-4-3-2-1", sub: "Radicamento sensoriale",
    number: "03",
    emotions: ["anxiety","sadness","stress"],
    emotionLabels: ["😰 Anxiety","😢 Sadness","😩 Stress"],
    who: ["active","reflective"],
    whoLabels: ["🏃 Active","📖 Reflective"],
    situations: ["During an anxiety attack","When your mind is racing","When you feel disconnected"],
    howTo: [
      "Name 5 things you can SEE around you right now.",
      "Name 4 things you can TOUCH — and actually touch them.",
      "Name 3 things you can HEAR.",
      "Name 2 things you can SMELL.",
      "Name 1 thing you can TASTE."
    ],
    science: "The 5-4-3-2-1 technique works through <strong>attentional redirection</strong>. Anxiety pulls attention into past regrets or future worries. Engaging all five senses forces the brain to process <em>present-moment sensory information</em>, interrupting the anxiety loop.",
    summary: "Engage all five senses to anchor yourself in the present moment and interrupt the cycle of anxious or sad thoughts.",
    quiz: [
      { q: "The 5-4-3-2-1 technique redirects attention to:", opts: ["The future","Past memories","The present moment through the senses","Logical problem-solving"], ans: 2, exp: "Anxiety lives in the past or future. Grounding pulls you into the NOW through your five senses." },
      { q: "Which comes LAST in the 5-4-3-2-1 technique?", opts: ["Touch","Sight","Taste","Smell"], ans: 2, exp: "5 SEE, 4 TOUCH, 3 HEAR, 2 SMELL, 1 TASTE." },
      { q: "Grounding works best when you feel:", opts: ["Great and happy","Anxious, overwhelmed, or disconnected from the present","Bored","Excited"], ans: 1, exp: "Any time your mind is stuck in a loop of worry or sadness, grounding brings it back to now." }
    ]
  },
  {
    id: "behavioural-activation",
    icon: "⚡", iconBg: "#fff8e1", iconColor: "#b45309",
    title: "Behavioural Activation", sub: "Attivazione comportamentale",
    number: "04",
    emotions: ["sadness","numbness"],
    emotionLabels: ["😢 Sadness","😑 Numbness"],
    who: ["active","social","creative"],
    whoLabels: ["🏃 Active","🤝 Social","🎨 Creative"],
    situations: ["When you feel numb or empty","When you lost interest in things you loved","When you feel stuck and unmotivated"],
    howTo: [
      "Write a list of small activities you USED TO enjoy.",
      "Pick just ONE — the smallest, easiest one.",
      "Do it for 5 minutes ONLY, even if you do not feel like it.",
      "Notice how you feel AFTER doing it (not before or during).",
      "Gradually expand: do it longer, or add a second activity."
    ],
    science: "When we feel low, we stop doing things → fewer positive experiences → lower mood → even less motivation: a <strong>vicious cycle</strong>. Behavioural Activation breaks it by reintroducing small pleasant activities. The brain's reward system (dopamine pathways) is reactivated through <em>action before motivation</em>.",
    summary: "Do one small enjoyable activity even without motivation. Action creates better mood — not the other way round.",
    quiz: [
      { q: "Behavioural Activation is based on the idea that:", opts: ["You need to feel happy before acting","Action can create better mood, not the other way around","Staying in bed helps","Emotions never change"], ans: 1, exp: "'Action before motivation' is the key CBT principle. Waiting to 'feel like it' keeps you stuck in the low-mood cycle." },
      { q: "What is the 'vicious cycle' of low mood?", opts: ["Feeling bad, acting more, feeling worse","Feeling bad, stopping activities, fewer positive feelings, feeling worse","Feeling bad, talking to friends, feeling better","Feeling bad, exercising, feeling good"], ans: 1, exp: "Low mood -> withdrawal -> fewer positive experiences -> worse mood. Behavioural Activation breaks this loop." },
      { q: "How long should you start with for the first activity?", opts: ["3 hours","1 full day","5 minutes","1 hour"], ans: 2, exp: "Starting tiny removes the barrier of 'I cannot do this.' 5 minutes is manageable for anyone." }
    ]
  },
  {
    id: "journaling",
    icon: "📓", iconBg: "#f0fff9", iconColor: "#047857",
    title: "Emotional Journaling", sub: "Diario emotivo",
    number: "05",
    emotions: ["sadness","shame","stress","anxiety"],
    emotionLabels: ["😢 Sadness","😳 Shame","😩 Stress","😰 Anxiety"],
    who: ["reflective","creative"],
    whoLabels: ["📖 Reflective","🎨 Creative"],
    situations: ["After a difficult day","When emotions feel too big to talk about","Before bed to unload your mind"],
    howTo: [
      "Find a private notebook or use your phone's notes app.",
      "Write the date and your current emotion.",
      "Write: 'I feel _______ because _______.'",
      "Write what happened without judging yourself.",
      "Optional: write one small positive thing from today."
    ],
    science: "<strong>Affect labelling</strong> — putting a word to an emotion — reduces the emotional intensity processed by the amygdala. Writing creates cognitive distance: instead of <em>being</em> the emotion, you <em>observe</em> it. Journaling also activates the prefrontal cortex, improving emotional regulation over time.",
    summary: "Writing about emotions reduces their intensity ('name it to tame it') and creates healthy distance between you and the feeling.",
    quiz: [
      { q: "'Name it to tame it' refers to:", opts: ["Giving your diary a name","Labelling your emotion to reduce its intensity","Naming your friends","Taming animals"], ans: 1, exp: "Research shows finding the right word for an emotion reduces amygdala activation almost immediately." },
      { q: "Journaling helps you switch from 'being' an emotion to:", opts: ["Ignoring it","Suppressing it","Observing it from a distance","Feeling more of it"], ans: 2, exp: "This is called cognitive defusion — seeing a thought or emotion as something you HAVE, not something you ARE." },
      { q: "Which is the best first sentence to write in an emotional journal?", opts: ["Everyone is against me.","I feel overwhelmed because I have too much to do today.","I never do anything right.","I do not want to write."], ans: 1, exp: "'I feel _______ because _______' names the emotion and identifies the trigger, without judgment." }
    ]
  },
  {
    id: "i-statements",
    icon: "💬", iconBg: "#eff6ff", iconColor: "#1d4ed8",
    title: "I Statements", sub: "Messaggi in prima persona",
    number: "06",
    emotions: ["anger","stress"],
    emotionLabels: ["😡 Anger","😩 Stress"],
    who: ["social","reflective"],
    whoLabels: ["🤝 Social","📖 Reflective"],
    situations: ["During a conflict with a friend","When you need to say how someone hurt you","When you want to communicate without arguing"],
    howTo: [
      "INSTEAD OF: 'You always ignore me! You are so selfish!'",
      "SAY: 'I feel _______ when _______ because _______. I need _______.'",
      "Start with 'I feel' — never 'You are'.",
      "Describe the BEHAVIOUR (what happened), not the person's character.",
      "Say what you NEED, not what they did wrong."
    ],
    science: "When we use 'you' language ('You are so mean!'), the listener becomes <strong>defensive</strong> and the conversation escalates. 'I' statements communicate the same information without triggering the other person's threat response. This is called <strong>Non-Violent Communication (NVC)</strong>, developed by Marshall Rosenberg.",
    summary: "Replace 'You are...' accusations with 'I feel... when... because... I need...' — this opens dialogue instead of triggering defensiveness.",
    quiz: [
      { q: "Why do 'you' statements make conflicts worse?", opts: ["They are too short","They trigger defensiveness in the other person","They are not honest","They take too long to say"], ans: 1, exp: "When someone feels attacked, their brain activates a threat response. 'You are...' sounds like an attack; 'I feel...' sounds like an invitation." },
      { q: "The correct structure for an 'I' statement is:", opts: ["You always make me feel bad.","I feel __ when __ because __ and I need __.","You need to change.","I think you are wrong."], ans: 1, exp: "The four parts are: emotion, behaviour, reason, need. This gives all the information without blame." },
      { q: "An 'I' statement should describe:", opts: ["The person's character","The specific behaviour that happened","Your whole life story","Your opinion about them"], ans: 1, exp: "Specific behaviour ('you looked at your phone') not character ('you are selfish'). Behaviour can change; character feels like an attack." }
    ]
  },
  {
    id: "self-compassion",
    icon: "🫶", iconBg: "#fdf4ff", iconColor: "#7e22ce",
    title: "Self-Compassion", sub: "Autocompassione",
    number: "07",
    emotions: ["shame","sadness","anxiety"],
    emotionLabels: ["😳 Shame","😢 Sadness","😰 Anxiety"],
    who: ["reflective","social","creative"],
    whoLabels: ["📖 Reflective","🤝 Social","🎨 Creative"],
    situations: ["After making a mistake","When you feel ashamed or embarrassed","When your inner voice is very critical"],
    howTo: [
      "Notice your self-critical thought: 'I am so stupid / pathetic / useless.'",
      "Ask: 'Would I say this to a good friend in the same situation?'",
      "Write or say: 'This is a difficult moment. Everyone struggles. I can be kind to myself.'",
      "Place a hand on your heart and say one kind thing to yourself.",
      "Repeat: you are not your mistakes."
    ],
    science: "Self-compassion, developed by psychologist <strong>Kristin Neff</strong>, has three components: <em>self-kindness</em>, <em>common humanity</em> (recognising that suffering is universal), and <em>mindfulness</em>. Research shows it is more effective than self-esteem at promoting resilience, because it does not depend on success.",
    summary: "Treat yourself with the same kindness you would give a good friend. Self-compassion builds more resilience than self-criticism.",
    quiz: [
      { q: "Self-compassion involves three things. Which is NOT one of them?", opts: ["Self-kindness","Common humanity","Mindfulness","Self-punishment"], ans: 3, exp: "The three components are: kindness to yourself, recognising that pain is universal, and observing your feelings without over-dramatising them." },
      { q: "The 'good friend' technique asks you to:", opts: ["Call a friend immediately","Ask how you would treat a friend in the same situation","Ignore your feelings","Compare yourself to your friends"], ans: 1, exp: "We are usually far kinder to friends than to ourselves. This perspective reveals how irrational our self-criticism often is." },
      { q: "Why is self-compassion more effective than self-esteem?", opts: ["It is faster","It does not depend on success or achievement","It makes you feel superior","It is easier to learn"], ans: 1, exp: "Self-esteem: 'I feel good when I succeed.' Self-compassion: 'I am worthy even when I fail.' This makes it stable even during difficult times." }
    ]
  },
  {
    id: "positive-self-talk",
    icon: "🌟", iconBg: "#fffbeb", iconColor: "#b45309",
    title: "Positive Self-Talk", sub: "Dialogo interiore positivo",
    number: "08",
    emotions: ["anxiety","shame","sadness"],
    emotionLabels: ["😰 Anxiety","😳 Shame","😢 Sadness"],
    who: ["active","reflective","creative","social"],
    whoLabels: ["👤 Everyone"],
    situations: ["Before a performance or test","When self-doubt takes over","When you need an inner confidence boost"],
    howTo: [
      "Identify your negative inner voice: 'I will fail. I cannot do this.'",
      "Challenge it: 'Is this definitely true?'",
      "Replace it with a realistic affirmation: 'I have prepared. I can do my best.'",
      "Say it out loud (in private) or write it on a sticky note.",
      "Repeat before difficult situations until it becomes automatic."
    ],
    science: "Our inner voice constantly comments on what we do. When consistently negative, it creates a <strong>self-fulfilling prophecy</strong>: we believe we will fail, we perform worse. Positive self-talk means replacing <em>distorted negative thoughts</em> with <em>realistic, encouraging ones</em>. Neuroscience shows repeated affirmations build new neural pathways.",
    summary: "Replace distorted negative inner voice with realistic, encouraging thoughts. With practice, this literally rewires your brain.",
    quiz: [
      { q: "What is a 'self-fulfilling prophecy'?", opts: ["A dream that comes true","Believing you will fail -> performing worse -> confirming the belief","A strategy for success","A type of journal"], ans: 1, exp: "'I cannot do this' -> anxiety increases -> performance drops -> 'See, I was right.' The belief creates the outcome." },
      { q: "Positive self-talk means:", opts: ["Pretending everything is perfect","Ignoring your real feelings","Replacing distorted thoughts with realistic, encouraging ones","Always saying I am amazing!"], ans: 2, exp: "It is not about toxic positivity ('Everything is great!') but about accuracy: 'I find this hard, AND I can do my best.'" },
      { q: "What does neuroscience tell us about repeated positive affirmations?", opts: ["They are useless","They build new neural pathways in the brain","They make you arrogant","They only work for adults"], ans: 1, exp: "The brain is neuroplastic — it changes based on repeated patterns of thought. Regular positive self-talk rewires default thought patterns." }
    ]
  },
  {
    id: "problem-solving",
    icon: "📋", iconBg: "#eff6ff", iconColor: "#1d4ed8",
    title: "Problem-Solving", sub: "Problem solving",
    number: "09",
    emotions: ["stress","anxiety"],
    emotionLabels: ["😩 Stress","😰 Anxiety"],
    who: ["reflective","active"],
    whoLabels: ["📖 Reflective","🏃 Active"],
    situations: ["When you feel overwhelmed by too many problems","When you do not know where to start","When a situation feels out of control"],
    howTo: [
      "WRITE DOWN all your worries on paper — get them out of your head.",
      "Separate: what can you CONTROL vs. what you cannot.",
      "Focus only on the controllable ones.",
      "For each: brainstorm 3 possible solutions, however small.",
      "Pick ONE action to do TODAY. Just one."
    ],
    science: "Overwhelm is caused by the brain treating all problems as <strong>one giant unsolvable block</strong>. Writing problems down reduces the mental load on working memory. The CBT <strong>problem-solving model</strong> reduces depression, anxiety and stress by restoring the sense of personal agency — the belief that your actions matter.",
    summary: "Break the overwhelm: write down all problems, separate controllable from uncontrollable, and choose ONE small action.",
    quiz: [
      { q: "What does 'externalisation' mean in problem-solving?", opts: ["Blaming others","Writing problems down to remove them from your head","Sharing on social media","Ignoring them"], ans: 1, exp: "When worries stay in your head, they loop and feel bigger. Writing them down gives your brain permission to stop repeating them." },
      { q: "In CBT problem-solving, which problems should you focus on?", opts: ["The biggest","The oldest","Problems you can control","Problems other people have"], ans: 2, exp: "Trying to solve uncontrollable problems wastes energy. Focus on what you CAN do." },
      { q: "Why is choosing just ONE action for today important?", opts: ["One action is always enough","Too many choices cause analysis paralysis and inaction","The other actions will solve themselves","You only have time for one"], ans: 1, exp: "Too many choices lead to overwhelm and inaction. ONE concrete next step builds momentum and restores a sense of agency." }
    ]
  },
  {
    id: "thought-stopping",
    icon: "🛑", iconBg: "#fff0f3", iconColor: "#be123c",
    title: "Thought Stopping", sub: "Stop al pensiero",
    number: "10",
    emotions: ["shame","anxiety"],
    emotionLabels: ["😳 Shame","😰 Anxiety"],
    who: ["active","reflective"],
    whoLabels: ["🏃 Active","📖 Reflective"],
    situations: ["When you replay an embarrassing moment","When an anxious thought loops repeatedly","When rumination will not stop at night"],
    howTo: [
      "When the unwanted thought appears, say 'STOP' — out loud if possible.",
      "Clap your hands once or snap your fingers.",
      "Immediately redirect to a chosen replacement thought (prepare one in advance).",
      "OR use grounding (5-4-3-2-1) to shift attention to the present.",
      "Write the thought down and then deliberately close the notebook."
    ],
    science: "<strong>Rumination</strong> — repetitively thinking about past events — is one of the strongest predictors of depression and anxiety. The brain's default mode network keeps 'replaying' because it mistakenly thinks it is solving a problem. Thought stopping introduces a <em>pattern interrupt</em> and works best when combined with replacing the thought.",
    summary: "Interrupt the loop of rumination with a physical or verbal cue, then immediately redirect to a replacement thought.",
    quiz: [
      { q: "What is 'rumination'?", opts: ["A type of breathing","Chewing food slowly","Repetitively thinking about past events","Talking to yourself positively"], ans: 2, exp: "Rumination = replaying. Your brain is stuck in a loop, thinking it is solving a problem — but actually just generating more anxiety." },
      { q: "Why is thought stopping more effective combined with cognitive restructuring?", opts: ["It is not — stopping is enough","Because if you only stop, the thought often comes back. Replacing it gives the brain something better.","Because cognitive restructuring is faster","Because stopping alone is too physical"], ans: 1, exp: "The brain dislikes a void. If you stop a thought without replacing it, it returns. A prepared replacement thought gives the brain a new destination." },
      { q: "Rumination keeps happening because:", opts: ["You are weak","The brain mistakenly thinks it is solving a problem","You enjoy thinking about the past","You have a bad memory"], ans: 1, exp: "The default mode network processes unresolved situations. It keeps running the problem hoping to find a solution." }
    ]
  },
  {
    id: "physical-activity",
    icon: "🏃", iconBg: "#fefce8", iconColor: "#854d0e",
    title: "Physical Activity", sub: "Attivita fisica",
    number: "11",
    emotions: ["anger","stress","numbness"],
    emotionLabels: ["😡 Anger","😩 Stress","😑 Numbness"],
    who: ["active"],
    whoLabels: ["🏃 Active person"],
    situations: ["When you feel a surge of anger","After a stressful day","When you feel flat and unmotivated"],
    howTo: [
      "Choose ANY movement: walking, running, dancing, jumping, stretching.",
      "Even 10 minutes makes a difference.",
      "If angry: move FAST to burn off adrenaline.",
      "If flat or numb: start SLOW — a short walk is fine.",
      "Notice how your body feels BEFORE and AFTER."
    ],
    science: "During anger or stress, the body releases <strong>adrenaline and cortisol</strong> — hormones that prepare you to fight or run. Physical activity burns off these chemicals. Exercise also triggers <strong>endorphins, serotonin and BDNF</strong> (Brain-Derived Neurotrophic Factor), which improve mood, reduce anxiety, and grow new brain cells.",
    summary: "Movement burns off stress hormones (adrenaline, cortisol) and releases endorphins — your brain's natural mood boosters.",
    quiz: [
      { q: "Which hormones are released when you feel angry or stressed?", opts: ["Endorphins and serotonin","Adrenaline and cortisol","Oxytocin and dopamine","Melatonin and insulin"], ans: 1, exp: "Adrenaline and cortisol prepare the body for fight or flight. Physical activity metabolises them efficiently." },
      { q: "BDNF (Brain-Derived Neurotrophic Factor) is important because:", opts: ["It makes you angry","It helps grow new brain cells","It causes stress","It releases cortisol"], ans: 1, exp: "Exercise increases BDNF, sometimes called Miracle-Gro for the brain. It supports the growth of new neural connections." },
      { q: "Research shows regular exercise is comparable to:", opts: ["Surgery","Medication for mild-to-moderate depression","Sleeping all day","A strict diet"], ans: 1, exp: "Multiple studies confirm that regular aerobic exercise has antidepressant effects comparable to medication, with no negative side effects." }
    ]
  },
  {
    id: "talking",
    icon: "🤝", iconBg: "#f0fff9", iconColor: "#047857",
    title: "Talking to Someone", sub: "Parlare con qualcuno",
    number: "12",
    emotions: ["sadness","anxiety","stress","shame"],
    emotionLabels: ["😢 Sadness","😰 Anxiety","😩 Stress","😳 Shame"],
    who: ["social"],
    whoLabels: ["🤝 Social person"],
    situations: ["When a problem feels too big to carry alone","When you feel isolated or disconnected","When you need a different perspective"],
    howTo: [
      "Identify ONE trusted person: a friend, family member, teacher or counsellor.",
      "You do not need to explain everything. Start with: 'I am not feeling great — can I talk to you?'",
      "Tell them what you need: 'I just need someone to listen' OR 'I need advice.'",
      "If talking feels too hard: text, write a letter, or use a support service.",
      "Remember: asking for help is a sign of strength, not weakness."
    ],
    science: "Humans are wired for <strong>social connection</strong>. Even brief social contact reduces cortisol and increases <strong>oxytocin</strong> — the bonding hormone that promotes feelings of safety and trust. Studies show that social isolation is as damaging to health as smoking 15 cigarettes a day (Holt-Lunstad, 2015).",
    summary: "Sharing problems with a trusted person reduces cortisol, increases oxytocin, and activates the brain's rational thinking areas.",
    quiz: [
      { q: "Oxytocin is important for coping because:", opts: ["It increases stress","It promotes feelings of safety and social trust","It makes you feel isolated","It triggers fight-or-flight"], ans: 1, exp: "Oxytocin is released through positive social contact. It directly reduces the stress response." },
      { q: "Research found that social isolation is:", opts: ["Healthy for introverts","As damaging as smoking 15 cigarettes a day","Only dangerous for elderly people","Less harmful than stress"], ans: 1, exp: "Human beings evolved to live in groups. Our nervous systems need social connection to regulate properly." },
      { q: "When asking for support, what is most important to tell the other person?", opts: ["Your full life history","Whether you want them to listen or give advice","What they did wrong","Your diagnosis"], ans: 1, exp: "'I just need to vent' and 'I need your advice' are very different requests. Clarifying this prevents frustration on both sides." }
    ]
  }
];

// ============================================================
// STATE
// ============================================================
var ratings = {};
var comments = {};
var personalitySelections = {};
var quizScores = {};
var activeEmotionFilter = "all";
var activePersonFilter = "all";

try { ratings = JSON.parse(localStorage.getItem("cl_ratings") || "{}"); } catch(e) {}
try { comments = JSON.parse(localStorage.getItem("cl_comments") || "{}"); } catch(e) {}
try { personalitySelections = JSON.parse(localStorage.getItem("cl_pers") || "{}"); } catch(e) {}
try { quizScores = JSON.parse(localStorage.getItem("cl_quiz") || "{}"); } catch(e) {}

// ============================================================
// UTILS
// ============================================================
function el(tag, cls, txt) {
  var e = document.createElement(tag);
  if (cls) e.className = cls;
  if (txt !== undefined) e.textContent = txt;
  return e;
}

function save(key, data) {
  try { localStorage.setItem(key, JSON.stringify(data)); } catch(e) {}
}

// ============================================================
// RENDER ALL CARDS
// ============================================================
function buildAllCards() {
  var container = document.getElementById("cards-container");
  STRATEGIES.forEach(function(s) {
    container.appendChild(buildCard(s));
  });
  updateStats();
  updateRanking();
}

// ============================================================
// BUILD A SINGLE CARD
// ============================================================
function buildCard(s) {
  var card = el("div", "strategy-card");
  card.id = "card-" + s.id;
  card.dataset.emotions = s.emotions.join(",");
  card.dataset.who = s.who.join(",");

  // --- HEADER ---
  var hdr = el("div", "card-header");
  var icon = el("div", "card-icon");
  icon.style.background = s.iconBg;
  icon.textContent = s.icon;
  var tw = el("div", "card-title-wrap");
  tw.appendChild(el("div", "card-title", s.title));
  tw.appendChild(el("div", "card-title-sub", s.sub));
  hdr.appendChild(icon);
  hdr.appendChild(tw);
  hdr.appendChild(el("div", "card-number", s.number));
  card.appendChild(hdr);

  // --- TAGS ---
  var tagRow = el("div", "tag-row");
  s.emotionLabels.forEach(function(l) { tagRow.appendChild(el("span", "tag tag-emotion", l)); });
  var whoLbls = (s.who.indexOf("all") >= 0) ? ["Everyone"] : s.whoLabels;
  whoLbls.forEach(function(l) { tagRow.appendChild(el("span", "tag tag-who", l)); });
  s.situations.forEach(function(l) { tagRow.appendChild(el("span", "tag tag-situation", "📍 " + l)); });
  card.appendChild(tagRow);

  // --- TABS ---
  var tabs = el("div", "card-tabs");
  var panelsWrap = el("div");
  var tabDefs = [
    { id: "info", label: "📖 Learn" },
    { id: "quiz", label: "✅ Quiz" },
    { id: "rate", label: "⭐ Rate & Comment" }
  ];

  tabDefs.forEach(function(td, i) {
    var tab = el("button", "card-tab" + (i === 0 ? " active" : ""), td.label);
    tab.dataset.tab = td.id;
    tab.addEventListener("click", function() {
      tabs.querySelectorAll(".card-tab").forEach(function(t) { t.classList.remove("active"); });
      panelsWrap.querySelectorAll(".tab-panel").forEach(function(p) { p.classList.remove("active"); });
      tab.classList.add("active");
      document.getElementById("tp-" + s.id + "-" + td.id).classList.add("active");
    });
    tabs.appendChild(tab);
  });
  card.appendChild(tabs);

  // --- PANEL: INFO ---
  var pInfo = el("div", "tab-panel active");
  pInfo.id = "tp-" + s.id + "-info";

  var sumBox = el("div", "science-box");
  sumBox.appendChild(el("div", "science-box-title", "💡 IN A NUTSHELL"));
  sumBox.appendChild(el("div", "science-box-text", s.summary));
  pInfo.appendChild(sumBox);

  var secHow = el("div", "info-section");
  secHow.style.marginTop = "16px";
  secHow.appendChild(el("div", "info-title", "HOW TO DO IT"));
  var steps = el("ul", "steps-list");
  s.howTo.forEach(function(step, i) {
    var li = document.createElement("li");
    var sn = el("div", "step-num", String(i + 1));
    sn.style.background = s.iconColor;
    li.appendChild(sn);
    li.appendChild(document.createTextNode(step));
    steps.appendChild(li);
  });
  secHow.appendChild(steps);
  pInfo.appendChild(secHow);

  var secSci = el("div", "info-section");
  secSci.appendChild(el("div", "info-title", "THE SCIENCE"));
  var sciText = el("div", "info-text");
  sciText.innerHTML = s.science;
  secSci.appendChild(sciText);
  pInfo.appendChild(secSci);

  panelsWrap.appendChild(pInfo);

  // --- PANEL: QUIZ ---
  var pQuiz = el("div", "tab-panel");
  pQuiz.id = "tp-" + s.id + "-quiz";
  var qw = el("div", "quiz-wrap");
  var correct = 0;
  var answered = 0;
  var total = s.quiz.length;

  var scoreRow = el("div", "quiz-score-row");
  var scoreText = el("span");
  var resetBtn = el("button", "btn-reset-quiz", "Try again");
  scoreRow.appendChild(scoreText);
  scoreRow.appendChild(resetBtn);

  s.quiz.forEach(function(q, qi) {
    var qDiv = el("div", "quiz-q");
    qDiv.appendChild(el("div", "quiz-q-text", (qi + 1) + ". " + q.q));
    var opts = el("div", "quiz-options");
    var expEl = el("div", "quiz-explanation", "💡 " + q.exp);

    q.opts.forEach(function(opt, oi) {
      var btn = el("button", "quiz-opt", opt);
      btn.addEventListener("click", function() {
        if (btn.classList.contains("qo-locked")) return;
        opts.querySelectorAll(".quiz-opt").forEach(function(b) { b.classList.add("qo-locked"); });
        if (oi === q.ans) {
          btn.classList.add("qo-correct");
          correct++;
        } else {
          btn.classList.add("qo-wrong");
          opts.querySelectorAll(".quiz-opt")[q.ans].classList.add("qo-correct");
        }
        expEl.classList.add("visible");
        answered++;
        if (answered === total) {
          scoreText.textContent = "Score: " + correct + "/" + total;
          scoreRow.classList.add("visible");
          quizScores[s.id] = { correct: correct, total: total };
          save("cl_quiz", quizScores);
          updateStats();
        }
      });
      opts.appendChild(btn);
    });

    qDiv.appendChild(opts);
    qDiv.appendChild(expEl);
    qw.appendChild(qDiv);
  });

  resetBtn.addEventListener("click", function() {
    qw.querySelectorAll(".quiz-opt").forEach(function(b) {
      b.classList.remove("qo-correct", "qo-wrong", "qo-locked");
    });
    qw.querySelectorAll(".quiz-explanation").forEach(function(e) { e.classList.remove("visible"); });
    scoreRow.classList.remove("visible");
    correct = 0; answered = 0;
    delete quizScores[s.id];
    save("cl_quiz", quizScores);
    updateStats();
  });

  qw.appendChild(scoreRow);
  pQuiz.appendChild(qw);
  panelsWrap.appendChild(pQuiz);

  // --- PANEL: RATE & COMMENT ---
  var pRate = el("div", "tab-panel");
  pRate.id = "tp-" + s.id + "-rate";
  var rs = el("div", "rating-section");

  // Stars
  var rr1 = el("div", "rating-row");
  rr1.appendChild(el("div", "rating-label", "HOW USEFUL IS THIS STRATEGY FOR YOU? (1-5 stars)"));
  var starsWrap = el("div", "stars");
  var rval = el("span", "rating-val");
  var ratingLabels = ["", "Not useful", "A bit useful", "Useful", "Very useful", "My favourite!"];
  var currentRating = (ratings[s.id] && ratings[s.id].overall) ? ratings[s.id].overall : 0;

  for (var i = 1; i <= 5; i++) {
    (function(val) {
      var sb = el("button", "star-btn", "⭐");
      if (currentRating >= val) sb.classList.add("filled");
      sb.addEventListener("click", function() {
        currentRating = val;
        if (!ratings[s.id]) ratings[s.id] = {};
        ratings[s.id].overall = val;
        save("cl_ratings", ratings);
        starsWrap.querySelectorAll(".star-btn").forEach(function(b, bi) {
          b.classList.toggle("filled", bi < val);
        });
        rval.textContent = ratingLabels[val];
        updateStats();
        updateRanking();
      });
      starsWrap.appendChild(sb);
    })(i);
  }
  if (currentRating > 0) rval.textContent = ratingLabels[currentRating];
  rr1.appendChild(starsWrap);
  rr1.appendChild(rval);
  rs.appendChild(rr1);

  // Personality chips
  var rr2 = el("div", "rating-row");
  rr2.appendChild(el("div", "rating-label", "WHO IS THIS STRATEGY BEST FOR? (select all that apply)"));
  var pg = el("div", "personality-grid");
  var persOptions = [
    { id: "introvert", label: "🧘 Introvert" },
    { id: "extrovert", label: "🗣️ Extrovert" },
    { id: "active",    label: "🏃 Active person" },
    { id: "reflective",label: "📖 Reflective" },
    { id: "creative",  label: "🎨 Creative" },
    { id: "social",    label: "🤝 Social" },
    { id: "anxious",   label: "😰 Often anxious" },
    { id: "angry",     label: "😡 Often angry" }
  ];
  var myPers = personalitySelections[s.id] || [];
  persOptions.forEach(function(p) {
    var chip = el("button", "pers-chip" + (myPers.indexOf(p.id) >= 0 ? " selected" : ""), p.label);
    chip.addEventListener("click", function() {
      chip.classList.toggle("selected");
      personalitySelections[s.id] = persOptions
        .filter(function(_, i) { return pg.children[i] && pg.children[i].classList.contains("selected"); })
        .map(function(x) { return x.id; });
      save("cl_pers", personalitySelections);
    });
    pg.appendChild(chip);
  });
  rr2.appendChild(pg);
  rs.appendChild(rr2);

  // Comment
  var rr3 = el("div", "rating-row");
  rr3.appendChild(el("div", "rating-label", "YOUR COMMENT OR PERSONAL EXPERIENCE"));
  var textarea = el("textarea", "comment-area");
  textarea.placeholder = "Write your thoughts — e.g. 'I tried this when I felt angry and it helped because...'";
  var savedC = el("div", "saved-comments");
  savedC.id = "saved-" + s.id;
  renderComments(s.id, savedC);
  var saveBtn = el("button", "btn-save-comment", "Save comment 💾");
  var flash = el("span", "save-flash", "Saved!");
  flash.id = "flash-" + s.id;

  saveBtn.addEventListener("click", function() {
    var val = textarea.value.trim();
    if (!val) return;
    if (!comments[s.id]) comments[s.id] = [];
    comments[s.id].push({
      text: val,
      date: new Date().toLocaleDateString("en-GB", { day: "numeric", month: "short" })
    });
    save("cl_comments", comments);
    textarea.value = "";
    renderComments(s.id, savedC);
    flash.classList.add("show");
    setTimeout(function() { flash.classList.remove("show"); }, 2500);
    updateStats();
  });

  rr3.appendChild(textarea);
  rr3.appendChild(saveBtn);
  rr3.appendChild(flash);
  rr3.appendChild(savedC);
  rs.appendChild(rr3);
  pRate.appendChild(rs);
  panelsWrap.appendChild(pRate);

  card.appendChild(panelsWrap);
  return card;
}

// ============================================================
// COMMENTS
// ============================================================
function renderComments(id, container) {
  container.innerHTML = "";
  var list = comments[id] || [];
  list.forEach(function(c, i) {
    var b = el("div", "comment-bubble");
    var textWrap = el("div");
    textWrap.appendChild(el("div", "comment-meta", c.date));
    textWrap.appendChild(document.createTextNode(c.text));
    var del = el("button", "btn-del", "✕");
    (function(idx) {
      del.addEventListener("click", function() {
        comments[id].splice(idx, 1);
        save("cl_comments", comments);
        renderComments(id, container);
        updateStats();
      });
    })(i);
    b.appendChild(textWrap);
    b.appendChild(del);
    container.appendChild(b);
  });
}

// ============================================================
// FILTERS
// ============================================================
function filterCards(emotion, btn) {
  activeEmotionFilter = emotion;
  document.querySelectorAll(".tb-btn").forEach(function(b) { b.classList.remove("active"); });
  btn.classList.add("active");
  applyFilters();
}

function filterPersonality(pers, btn) {
  activePersonFilter = pers;
  document.querySelectorAll(".filter-pill").forEach(function(b) { b.classList.remove("active"); });
  btn.classList.add("active");
  applyFilters();
}

function applyFilters() {
  var visible = 0;
  STRATEGIES.forEach(function(s) {
    var card = document.getElementById("card-" + s.id);
    var emotionOk = activeEmotionFilter === "all" || s.emotions.indexOf(activeEmotionFilter) >= 0;
    var whoOk = activePersonFilter === "all" || s.who.indexOf(activePersonFilter) >= 0 || s.who.indexOf("all") >= 0;
    if (emotionOk && whoOk) {
      card.classList.remove("filtered-out");
      visible++;
    } else {
      card.classList.add("filtered-out");
    }
  });
  var msg = document.getElementById("no-cards-msg");
  if (msg) msg.style.display = visible === 0 ? "block" : "none";
}

// ============================================================
// STATS + RANKING
// ============================================================
function updateStats() {
  var rated = Object.keys(ratings).filter(function(k) { return ratings[k] && ratings[k].overall; }).length;
  var commented = Object.keys(comments).filter(function(k) { return comments[k] && comments[k].length > 0; }).length;
  var qVals = Object.values(quizScores);
  var qCorrect = qVals.reduce(function(a, q) { return a + q.correct; }, 0);
  var qTotal = qVals.reduce(function(a, q) { return a + q.total; }, 0);
  var statRated = document.getElementById("stat-rated");
  var statCommented = document.getElementById("stat-commented");
  var statQuiz = document.getElementById("stat-quiz");
  if (statRated) statRated.textContent = rated;
  if (statCommented) statCommented.textContent = commented;
  if (statQuiz) statQuiz.textContent = qTotal > 0 ? (qCorrect + "/" + qTotal) : "0/0";
}

function updateRanking() {
  var list = document.getElementById("ranking-list");
  if (!list) return;
  var ranked = STRATEGIES
    .filter(function(s) { return ratings[s.id] && ratings[s.id].overall; })
    .sort(function(a, b) { return (ratings[b.id].overall || 0) - (ratings[a.id].overall || 0); })
    .slice(0, 6);

  if (ranked.length === 0) {
    list.innerHTML = '<div class="ranking-empty">Rate strategies to build your personal ranking!</div>';
    return;
  }
  list.innerHTML = "";
  ranked.forEach(function(s, i) {
    var item = el("div", "ranking-item");
    item.appendChild(el("div", "rank-pos", String(i + 1)));
    item.appendChild(el("div", "rank-icon", s.icon));
    item.appendChild(el("div", "rank-name", s.title));
    item.appendChild(el("div", "rank-stars", "⭐".repeat(ratings[s.id].overall || 0)));
    item.addEventListener("click", function() {
      var card = document.getElementById("card-" + s.id);
      if (card) card.scrollIntoView({ behavior: "smooth", block: "start" });
    });
    list.appendChild(item);
  });
}

// ============================================================
// INIT
// ============================================================
document.addEventListener("DOMContentLoaded", function() {
  buildAllCards();
});
