const STAGE2_LESSONS = [
    {
        id: 's2_l1_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Architect\'s Frame', duration: '8 min',
        slides: [
            { type: 'intro', title: 'Controlling the Narrative', content: 'Stage 2 begins with "Framing". He who controls the frame controls the perception of reality. A frame is the underlying psychological premise of an interaction.' },
            { type: 'explain', title: 'What is a Frame?', content: 'If you are being interviewed for a job, the interviewer holds the "Prize Frame" (they have the job, you want it). Your goal is to shatter their frame and establish your own.' },
            { type: 'explain', title: 'Frame Control Techniques', content: 'To break a frame, use humor, mild defiance, or strategic ignoring. If someone acts overly authoritative, respond with a slight, amused smile. You are communicating: "Your authority is an illusion here."' },
            { type: 'explain', title: 'The Hannibal Application', content: 'Hannibal never operates within someone else\'s frame. Even when incarcerated behind glass, he forces the FBI agents to operate within his psychological frame by withholding information and demanding quid pro quo.' },
            { type: 'explain', title: 'The Frame Collision', content: 'When two strong frames collide, the person who is most "invested" in the outcome loses. By remaining emotionally detached and seemingly willing to walk away, you force the other person to enter your frame to keep the interaction alive.' },
            { type: 'explain', title: 'The Illusion of Choice', content: 'The Master Architect designs the frame so that any choice the target makes leads to the desired outcome. "Do you want to fix this mistake now or after the meeting?" Both choices acknowledge a mistake was made and that it must be fixed.' },
            { type: 'realworld', title: 'Application', content: 'Next time someone tries to rush you or force a decision (urgency frame), physically slow down your movements and speech. Take a long pause. You have just taken control of the interaction\'s pacing.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the most effective way to shatter someone\'s "Authority Frame"?', options: [{text: 'Argue with them logically.', isCorrect: false}, {text: 'Respond with mild, detached amusement.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l2_criminal', domain: 'criminal', emoji: '🔍', title: 'The Disorganized Offender', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Chaos and Pathology', content: 'In Stage 1 we studied the Organized mind. Now we dissect the Disorganized mind: impulsive, chaotic, and driven by immediate psychosis.' },
            { type: 'explain', title: 'Profile Characteristics', content: 'The disorganized offender is often socially inadequate, acts under the influence of drugs or severe mental illness, leaves the weapon at the scene, and chooses victims of opportunity.' },
            { type: 'explain', title: 'The Crime Scene', content: 'The scene is messy. There is no attempt to conceal the body. The violence is usually explosive, frantic, and lacks the surgical precision of an organized mind.' },
            { type: 'explain', title: 'The Vulnerability', content: 'They are predictable in their unpredictability. Because they act on raw impulse, their crimes happen close to their comfort zones. They do not follow the news; they retreat into their delusions.' },
            { type: 'explain', title: 'The Forensic Trail', content: 'Disorganized offenders leave a "Forensic Signature" of panic. Because they do not plan, they leave biological evidence, fingerprints, and even personal items. Their signature is their lack of control.' },
            { type: 'explain', title: 'Psychological Deterioration', content: 'A disorganized mind is often in a state of active breakdown. Their crimes are not strategic moves, but "Screams of the Amygdala". Understanding this allows you to de-escalate them by providing a temporary sense of order or safety.' },
            { type: 'realworld', title: 'Application', content: 'When dealing with a highly erratic, emotionally explosive person, do not look for a "master plan". Look for the immediate trigger. Their actions are reactionary, not strategic.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Does a disorganized offender typically bring their own weapon to the scene?', options: [{text: 'Yes, they prepare heavily.', isCorrect: false}, {text: 'No, they usually use weapons of opportunity found at the scene.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l3_philosophy', domain: 'philosophy', emoji: '⚡', title: 'Nietzschean Utility', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Beyond Good and Evil', content: 'To reach the apex of cognitive detachment, one must discard the moral conditioning imposed by the herd.' },
            { type: 'explain', title: 'Master vs Slave Morality', content: 'Slave morality values kindness, humility, and sympathy—traits that benefit the weak. Master morality values pride, strength, and nobility—traits that benefit the strong.' },
            { type: 'explain', title: 'The Will to Power', content: 'The fundamental driving force of all living things is not survival, but the desire to exert one\'s will over their environment. It is the drive to overcome and dominate.' },
            { type: 'explain', title: 'The Architect\'s Application', content: 'You must view morality not as an absolute truth, but as a tool. Adhere to social contracts when they benefit your Will to Power, and discard them when they hinder your architecture.' },
            { type: 'explain', title: 'The Overman (Übermensch)', content: 'The Overman is one who has successfully transcended the herd morality and created their own values. They are not "evil" in the traditional sense; they are simply "Above" the social constraints of the average person.' },
            { type: 'explain', title: 'Amor Fati', content: 'The "Love of Fate". To reach Stage 2 mastery, you must not only accept the obstacles in your path but embrace them as necessary for your growth. Every betrayal and failure is just another block in your architecture.' },
            { type: 'realworld', title: 'Application', content: 'Identify a "moral rule" you follow out of guilt rather than logic. If breaking it harms no one but benefits your long-term goals, systematically desensitize yourself to that guilt.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to Nietzsche, what is the ultimate driving force of humanity?', options: [{text: 'The desire for peace and survival.', isCorrect: false}, {text: 'The Will to Power.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l4_eq', domain: 'eq', emoji: '👁', title: 'The Micro-Expression Map', duration: '8 min',
        slides: [
            { type: 'intro', title: 'The Face Never Lies', content: 'A micro-expression is an involuntary facial movement that occurs in 1/25th of a second when a person attempts to conceal an emotion.' },
            { type: 'explain', title: 'The 7 Universal Emotions', content: 'Anger, Fear, Disgust, Happiness, Sadness, Surprise, and Contempt. These are biologically hardwired and identical across all human cultures.' },
            { type: 'explain', title: 'Contempt: The Most Dangerous Emotion', content: 'Contempt is the only asymmetrical emotion. It manifests as a unilateral lip raise (a half-smirk). It signals moral superiority and is the #1 predictor of relationship failure.' },
            { type: 'explain', title: 'Spotting Fear', content: 'Eyebrows raised and pulled together, upper eyelids raised, lower eyelids tensed. Lips stretched horizontally back toward the ears.' },
            { type: 'explain', title: 'The Surprise-Fear Transition', content: 'Surprise is the most fleeting emotion. It lasts only a second before the brain processes the data and converts it to Fear, Happiness, or Anger. If a person stays "Surprised" for more than 2 seconds, they are faking the emotion.' },
            { type: 'explain', title: 'Involuntary Micro-Leakage', content: 'The muscles around the eyes (Orbicularis Oculi) are the hardest to control consciously. A fake smile reaches the mouth but not the eyes. A fake look of concern often involves "Tense Lower Eyelids" which signal genuine stress despite the spoken words.' },
            { type: 'realworld', title: 'Application', content: 'In your next conversation, ignore the words. Focus entirely on the muscles around the eyes and the corners of the mouth. Watch the rapid flashes of emotion before the social mask returns.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which emotion is uniquely asymmetrical on the human face?', options: [{text: 'Disgust', isCorrect: false}, {text: 'Contempt', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l5_mindset', domain: 'mindset', emoji: '🧊', title: 'Cognitive Dissonance Weaponization', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Fracturing the Mind', content: 'Cognitive dissonance is the psychological stress experienced by a person holding two or more contradictory beliefs. You can use this to break their resolve.' },
            { type: 'explain', title: 'The Mechanism', content: 'The human brain cannot tolerate dissonance. When faced with a contradiction, the brain will instantly rationalize, ignore, or alter memories to restore harmony.' },
            { type: 'explain', title: 'Weaponizing the Ben Franklin Effect', content: 'If you force an enemy to do you a small favor, their brain experiences dissonance: "I hate this person, but I just helped them." To resolve the stress, the brain concludes: "I must actually like this person."' },
            { type: 'explain', title: 'The Double Bind', content: 'Give a target an illusion of choice where both outcomes serve your architecture. "Would you prefer to do this difficult task now, or wait until tomorrow when the deadline is tighter?"' },
            { type: 'explain', title: 'Post-Decision Rationalization', content: 'Once a target makes a choice (even under pressure), they will subconsciously rationalize it as the "right" decision to avoid dissonance. You can cement this by praising their "wisdom" or "decisiveness" immediately after the choice.' },
            { type: 'explain', title: 'The Identity Anchor', content: 'Tie a desired action to the target\'s self-identity. "As someone who values efficiency, I know you\'ll want to handle this quickly." If they refuse, they experience dissonance because they are acting against their own stated identity.' },
            { type: 'realworld', title: 'Application', content: 'Identify a person who dislikes you. Ask them for a tiny, harmless favor (e.g., to borrow a pen or ask for a simple recommendation). Watch their brain rationalize a friendlier attitude toward you.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does the brain typically respond to severe cognitive dissonance?', options: [{text: 'It accepts the contradiction logically.', isCorrect: false}, {text: 'It forces rationalization or alters beliefs to eliminate the psychological stress.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l6_manipulation', domain: 'manipulation', emoji: '♟️', title: 'Gaslighting Mechanics', duration: '8 min',
        slides: [
            { type: 'intro', title: 'Eroding Reality', content: 'Gaslighting is not just lying; it is a systematic psychological attack designed to make the victim question their own memory, perception, and sanity.' },
            { type: 'explain', title: 'The Slow Burn', content: 'It starts small. Moving objects, denying minor conversations. "I never said that, you must have misheard me." The goal is to establish a pattern of memory failure.' },
            { type: 'explain', title: 'Isolation and Escalation', content: 'Once the victim doubts themselves, the manipulator isolates them from external validation. "Your friends are lying to you. I am the only one who tells you the truth."' },
            { type: 'explain', title: 'The Hannibal Application', content: 'Lecter gaslights Will Graham by exploiting his encephalitis, feeding him false realities, and convincing him that he (Will) is the killer, fracturing his sanity entirely.' },
            { type: 'explain', title: 'Withholding Information', content: 'A gaslighter doesn\'t just lie; they strategically withhold information to create a sense of disorientation. By controlling the flow of truth, you become the only source of "reality" the victim has.' },
            { type: 'explain', title: 'Trivializing the Target', content: 'When a target challenges a false reality, the master gaslighter dismisses their concern as "over-sensitivity" or "hysteria." This forces the target to defend their emotional state rather than the objective facts.' },
            { type: 'realworld', title: 'Application', content: 'Defense: If you suspect gaslighting, document everything. Keep a private journal. Do not rely on your memory if someone is actively trying to rewrite it.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the ultimate goal of gaslighting?', options: [{text: 'To make the victim question their own perception of reality.', isCorrect: true}, {text: 'To win a logical argument.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l7_iq', domain: 'iq', emoji: '🧠', title: 'The Socratic Trap', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Leading to the Gallows', content: 'Never tell someone they are wrong. Instead, ask them questions that force them to prove themselves wrong.' },
            { type: 'explain', title: 'Socratic Questioning', content: 'Feign ignorance. Ask innocent, logical questions that dismantle their argument piece by piece. "If X is true, then how does Y work?"' },
            { type: 'explain', title: 'The Illusion of Discovery', content: 'When a person realizes their error on their own, they change their mind. If you point it out to them, they will fight you defensively.' },
            { type: 'explain', title: 'Hypothetical Framing', content: 'Frame your challenge as a neutral hypothetical. "If we were to assume X is incorrect for a moment, how would the rest of the system hold up?" This allows the target to explore the failure without feeling personally attacked.' },
            { type: 'explain', title: 'The Socratic Pivot', content: 'Once you have exposed a flaw through questioning, do not provide the solution. Ask another question: "Given this contradiction, what do you think is the most logical way forward?" This locks the target into your preferred solution because they "invented" it.' },
            { type: 'realworld', title: 'Application', content: 'When someone presents a terrible idea, do not reject it. Say, "That is interesting. Walk me through how we handle [obvious flaw]?" Let them discover the impossibility.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why is Socratic questioning more effective than direct confrontation?', options: [{text: 'It avoids defensive reactions and allows the target to "discover" their own error.', isCorrect: true}, {text: 'It proves you are smarter than them.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l8_cultural', domain: 'cultural', emoji: '🎭', title: 'The Bystander Apathy', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Illusion of the Crowd', content: 'The greater the number of bystanders, the less likely any single person is to intervene or take responsibility.' },
            { type: 'explain', title: 'Diffusion of Responsibility', content: 'In a crowd, everyone assumes someone else will handle the crisis. The psychological weight of action is divided by the number of people present.' },
            { type: 'explain', title: 'Bypassing the Effect', content: 'If you are in danger, do not yell "Help!" Point at a specific person and say, "You, in the red shirt, call the police." Force the responsibility onto an individual.' },
            { type: 'explain', title: 'The Pluralistic Ignorance', content: 'Bystanders often look at each other to gauge the severity of an event. If everyone is acting calm, each individual assumes nothing is wrong, even if they are personally worried. This is "Pluralistic Ignorance".' },
            { type: 'explain', title: 'Weaponizing Apathy', content: 'If you need to perform a controversial or clandestine act in public, do it with absolute, boring normalcy. If you act like you belong and nothing is wrong, the "Pluralistic Ignorance" of the crowd will shield you from scrutiny.' },
            { type: 'realworld', title: 'Application', content: 'In business emails, never send a task to a group asking "Can someone handle this?" Assign the task to one specific person to avoid diffusion of responsibility.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How do you overcome Bystander Apathy in an emergency?', options: [{text: 'Yell as loud as possible to the whole crowd.', isCorrect: false}, {text: 'Single out one specific person and give them a direct command.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l9_mindset', domain: 'mindset', emoji: '🧊', title: 'Emotional Suppression', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Dead Hand', content: 'True power is the ability to feel absolute rage or terror and display absolutely nothing.' },
            { type: 'explain', title: 'The Cortisol Spike', content: 'When provoked, cortisol and adrenaline flood your system. Your heart rate spikes. You lose access to the prefrontal cortex (logic) and rely on the amygdala (reaction).' },
            { type: 'explain', title: 'Box Breathing', content: 'To regain control, inhale for 4 seconds, hold for 4, exhale for 4, hold for 4. This mathematically forces your heart rate down and re-engages your prefrontal cortex.' },
            { type: 'explain', title: 'The Dead Eye Gaze', content: 'In high-stress moments, the eyes naturally dilate and dart. To project absolute coldness, practice the "Dead Eye Gaze": relax the muscles around your eyes until your vision is slightly out of focus. This signals to others that you are not only unafraid, but completely emotionally absent.' },
            { type: 'explain', title: 'Cognitive Recoupling', content: 'Once you have suppressed the immediate emotion, you must "recouple" your logic. Instead of focusing on how you feel, immediately identify three tactical objectives in the room. This shifts your brain from the limbic system (emotion) back to the executive function (strategy).' },
            { type: 'realworld', title: 'Application', content: 'Next time you are insulted, do not react. Perform one cycle of Box Breathing. Let the silence hang. Respond only when your heart rate is at resting pace.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the biological purpose of Box Breathing?', options: [{text: 'To lower heart rate and re-engage the prefrontal cortex.', isCorrect: true}, {text: 'To increase oxygen to the muscles for a fight.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l10_criminal', domain: 'criminal', emoji: '🔍', title: 'The Psychopath\'s Mask', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Mask of Sanity', content: 'Psychopaths do not appear crazy. They appear charming, rational, and overly sane.' },
            { type: 'explain', title: 'Superficial Charm', content: 'They study human emotion mathematically. They know when to smile, when to act sad, and what words trigger sympathy, but they feel none of it.' },
            { type: 'explain', title: 'The Glib Nature', content: 'Their speech is often extremely fluent and entertaining. They are immune to social anxiety because they do not care about the opinions of others.' },
            { type: 'explain', title: 'The Empathy Void', content: 'Psychopaths do not "feel" the pain of others, but they understand it intellectually. They use this knowledge to simulate sympathy exactly when it will provide the most leverage. It is a "Cognitive Empathy" devoid of "Affective Empathy".' },
            { type: 'explain', title: 'Impulsivity Control', content: 'The high-functioning psychopath (The Architect) differs from the low-functioning one by their ability to delay gratification. They can maintain the mask for years to achieve a single, high-value strategic goal.' },
            { type: 'realworld', title: 'Application', content: 'Beware the person who is instantly "too perfect." True human connection involves awkwardness and vulnerability. Absolute, flawless charm is often a manufactured mask.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why are psychopaths often highly charming?', options: [{text: 'Because they are deeply empathetic.', isCorrect: false}, {text: 'Because they study human emotion intellectually and mimic it flawlessly without feeling it.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l11_eloquence', domain: 'eloquence', emoji: '✍️', title: 'Neurolinguistic Anchoring', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Pavlovian Speech', content: 'You can train humans to associate specific physical gestures or tones of voice with specific emotional states.' },
            { type: 'explain', title: 'The Setup', content: 'Wait until the target is experiencing a strong, genuine emotion (e.g., they are laughing hard). At the peak of the emotion, perform a specific, unique gesture (like touching your watch or a specific hand motion).' },
            { type: 'explain', title: 'The Trigger', content: 'Repeat this pairing several times. Eventually, their brain will link your gesture to the feeling of happiness. Later, when you need them to be agreeable, simply perform the gesture to trigger the subconscious emotion.' },
            { type: 'explain', title: 'Spatial Anchoring', content: 'Anchors don\'t have to be gestures. They can be physical locations. If you always deliver good news while standing by the window, the window becomes an anchor for positivity. Deliver bad news in the hallway. Never mix the locations.' },
            { type: 'explain', title: 'Anchor Collapse', content: 'You can use anchors to "cancel out" a target\'s negative state. If they are stressed, trigger their "Relaxation Anchor" (which you previously set) while simultaneously applying a new, neutral stimulus. This disrupts the negative pattern and allows for a reset.' },
            { type: 'realworld', title: 'Application', content: 'When praising a subordinate, always stand in a specific spot or use a specific hand gesture. Use that same anchor later when you need to soften the blow of a difficult task.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the goal of Neurolinguistic Anchoring?', options: [{text: 'To link a specific physical trigger to a specific emotional state in the target\'s brain.', isCorrect: true}, {text: 'To confuse the target using large vocabulary.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l12_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Reciprocity Trap', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Debt of Kindness', content: 'Humans are biologically programmed to feel extreme psychological discomfort when they owe someone a favor.' },
            { type: 'explain', title: 'Unsolicited Gifts', content: 'Give a target something they did not ask for. A coffee, a piece of vital information. They will instantly feel a subconscious debt.' },
            { type: 'explain', title: 'The Exploitation', content: 'Once the debt is established, you can extract a favor vastly disproportionate to the original gift. They will agree just to relieve the psychological burden of owing you.' },
            { type: 'explain', title: 'The "Refusal" Trap', content: 'If a target tries to refuse your initial gift, insist that "it\'s nothing" or "I was doing it anyway." By forcing the gift, you force the debt. Most people are too socially polite to continue refusing a persistent act of "kindness".' },
            { type: 'explain', title: 'Strategic Vulnerability', content: 'Share a "secret" or a minor vulnerability with someone. They will feel a psychological need to reciprocate by sharing their own. You have traded a low-value manufactured secret for high-value intelligence.' },
            { type: 'realworld', title: 'Application', content: 'Do a small, highly visible favor for a rival colleague. When you later need them to back down on a crucial project point, call in the debt.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why do unsolicited gifts create leverage?', options: [{text: 'Because people like free things.', isCorrect: false}, {text: 'Because they trigger an uncomfortable psychological obligation to repay the debt.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l13_iq', domain: 'iq', emoji: '🧠', title: 'The Availability Heuristic', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Illusion of Frequency', content: 'People judge the probability of an event based on how easily examples come to mind.' },
            { type: 'explain', title: 'Media Manipulation', content: 'Shark attacks are incredibly rare, but because they are heavily reported, people fear the ocean. Car crashes are common, but ignored.' },
            { type: 'explain', title: 'Weaponizing Availability', content: 'If you want to make someone fear a specific outcome, do not use statistics. Tell them three vivid, highly emotional stories about that outcome. Their brain will automatically assume it is highly probable.' },
            { type: 'explain', title: 'The Recency Bias', content: 'Events that happened recently are "more available" to the brain than events from the past. By timing your pitch to coincide with a recent, relevant news event, you can artificially inflate the perceived importance or risk of your topic.' },
            { type: 'explain', title: 'Anecdotal Superiority', content: 'In a debate, a single, heartbreaking anecdote will often defeat a mountain of statistical data. Humans are story-driven creatures. The Architect uses "Available Stories" to override "Statistical Reality".' },
            { type: 'realworld', title: 'Application', content: 'In a pitch, don\'t just give data on why the competitor will fail. Tell a vivid, detailed story of a recent, famous failure similar to theirs. It will anchor in their mind.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to the Availability Heuristic, how do people judge risk?', options: [{text: 'By analyzing statistical data.', isCorrect: false}, {text: 'By how easily a vivid example comes to memory.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l14_philosophy', domain: 'philosophy', emoji: '⚡', title: 'The Noble Lie', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Plato\'s Republic', content: 'Plato argued that a society sometimes requires a "Noble Lie"—a myth or untruth propagated by the elite to maintain social harmony.' },
            { type: 'explain', title: 'The Architecture of Belief', content: 'Not everyone is equipped to handle absolute, brutal reality. The Architect must sometimes construct a comforting illusion to keep the herd functioning efficiently.' },
            { type: 'explain', title: 'Ethical Manipulation', content: 'The Noble Lie is not told out of malice, but out of necessity. It is the lie a commander tells his soldiers to give them the courage to survive an impossible battle.' },
            { type: 'explain', title: 'The Myth of the Meritocracy', content: 'A common Noble Lie is that "anyone can succeed if they work hard enough." While statistically unlikely, this belief keeps the herd motivated and prevents the societal collapse that would occur if the masses realized the game was tilted.' },
            { type: 'explain', title: 'Maintaining the Sacred', content: 'The Architect recognizes that some institutions or beliefs (e.g., the "Integrity" of a company) must be protected by Noble Lies. If the belief is shattered, the system it supports will disintegrate. You lie to protect the structure.' },
            { type: 'realworld', title: 'Application', content: 'If a project is failing but panic will guarantee its destruction, project absolute confidence. Your Noble Lie of certainty may be the very thing that prevents collapse.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the purpose of Plato\'s "Noble Lie"?', options: [{text: 'To maintain social harmony and operational efficiency when the truth would cause panic.', isCorrect: true}, {text: 'To enrich the elite at the expense of the poor.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l15_eq', domain: 'eq', emoji: '👁', title: 'Cold Reading Fundamentals', duration: '8 min',
        slides: [
            { type: 'intro', title: 'The Illusion of Omniscience', content: 'Cold reading is the technique used by psychics and profilers to gather massive amounts of information from a stranger while appearing to already know it.' },
            { type: 'explain', title: 'The Barnum Statement', content: 'Make statements that seem highly personal but apply to almost everyone. "You project a confident exterior, but inside, you often worry if you are making the right choices."' },
            { type: 'explain', title: 'Shotgunning', content: 'Throw out a wide array of vague statements quickly. Watch their micro-expressions. When they react to one, drill down on it and discard the rest.' },
            { type: 'explain', title: 'The Rainbow Ruse', content: 'Assign two opposite traits simultaneously. "You can be very introverted and cautious, but when you are with the right people, you are the life of the party." It is impossible to be wrong.' },
            { type: 'explain', title: 'The Vanishing Negative', content: 'Make a negative statement that sounds like a question. "You aren\'t the type of person who holds a grudge, are you?" If they say yes, you were right. If they say no, you have just anchored them into being more forgiving toward you.' },
            { type: 'explain', title: 'Visual Profiling', content: 'A cold reader looks for "The Wear and Tear". Scuffed shoes on an expensive suit implies someone who is new to money or struggling. A ring indentation on a finger with no ring implies a recent divorce or separation. Every detail is a story.' },
            { type: 'realworld', title: 'Application', content: 'Use Barnum statements to instantly build deep rapport with strangers. They will feel that you "understand their soul" within minutes of meeting them.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is a Barnum statement?', options: [{text: 'A highly specific, factual observation.', isCorrect: false}, {text: 'A statement that seems highly personal but is vague enough to apply to almost anyone.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l16_cultural', domain: 'cultural', emoji: '🎭', title: 'The Horns Effect', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Reverse Halo', content: 'The dark mirror to the Halo Effect. If a person exhibits one negative trait, the brain automatically assigns them multiple other negative traits.' },
            { type: 'explain', title: 'Stigmatization', content: 'If someone is frequently late, people will subconsciously assume they are also dishonest, lazy, and less intelligent, even if those traits are unrelated.' },
            { type: 'explain', title: 'Weaponized Stigma', content: 'To destroy an opponent\'s reputation, do not attack their core competency. Highlight one highly visible, unrelated negative trait (e.g., they are messy). The Horns Effect will do the rest of the damage.' },
            { type: 'explain', title: 'The Saliency Bias', content: 'We tend to focus on the most "salient" (noticeable) trait of a person. If that trait is negative, it colors the entire perception. The Architect ensures their most salient trait is always one of extreme competence or refinement.' },
            { type: 'explain', title: 'De-stigmatization Strategy', content: 'To protect yourself from the Horns Effect, you must "Front-Load" your presentation with an overwhelmingly positive trait (the Halo) to prevent any minor negative traits from taking root in the observer\'s mind.' },
            { type: 'realworld', title: 'Application', content: 'Ensure your own "front stage" behavior is flawless. A single visible flaw (like a stained shirt) can trigger the Horns Effect and ruin a brilliant pitch.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does the Horns Effect work?', options: [{text: 'One negative trait causes people to assume other unrelated negative traits.', isCorrect: true}, {text: 'People become aggressive when angry.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l17_criminal', domain: 'criminal', emoji: '🔍', title: 'The False Confession', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Breaking the Will', content: 'How interrogators force innocent people to admit to crimes they did not commit.' },
            { type: 'explain', title: 'The Reid Technique', content: 'Isolate the target. Project absolute certainty of their guilt. Refuse all denials. Offer a sympathetic out ("I know you didn\'t mean to do it").' },
            { type: 'explain', title: 'Mental Exhaustion', content: 'When deprived of sleep and subjected to relentless cognitive load, the brain will agree to anything simply to escape the immediate stressor of the room.' },
            { type: 'explain', title: 'The False Promise of Release', content: 'The interrogator creates an environment where the *only* path to physical or emotional release is a confession. The truth becomes irrelevant; the goal of the brain shifts to "Immediate Stress Termination".' },
            { type: 'explain', title: 'Fabricated Evidence', content: 'Interrogators are legally allowed to lie about evidence. "We found your DNA." This shatters the target\'s confidence in their own reality, leading them to believe that even if they *think* they are innocent, the world "knows" they are guilty.' },
            { type: 'realworld', title: 'Application', content: 'Defense: If you are ever interrogated (even in an aggressive corporate setting), invoke silence. Do not engage in the psychological game. The moment you argue, they have control of the frame.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why do innocent people give false confessions?', options: [{text: 'Because they feel guilty about other things.', isCorrect: false}, {text: 'Because of extreme psychological pressure, isolation, and cognitive exhaustion.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l18_manipulation', domain: 'manipulation', emoji: '♟️', title: 'Strategic Incompetence', duration: '5 min',
        slides: [
            { type: 'intro', title: 'Weaponized Stupidity', content: 'Pretending to be incompetent at a specific task so that you are never asked to do it again.' },
            { type: 'explain', title: 'The Execution', content: 'Do not refuse the task. Accept it enthusiastically, but perform it so poorly, with so many questions, that it becomes easier for the other person to just do it themselves.' },
            { type: 'explain', title: 'The Burden of Management', content: 'By acting incompetent, you shift the "Cognitive Load" of the task back to the manager. If managing your failure takes more time than doing the work themselves, they will naturally stop assigning you the task.' },
            { type: 'explain', title: 'The Plausible Deniability', content: 'You must maintain a facade of "Trying your best but just not getting it." Never show frustration; show only a desire to learn that is so taxing on the other person\'s time that they give up on you.' },
            { type: 'explain', title: 'The Danger', content: 'You must only use this on low-value tasks. Never use it on tasks related to your core value or reputation.' },
            { type: 'realworld', title: 'Application', content: 'If assigned annoying administrative paperwork outside your scope, fill it out incorrectly three times in a row while acting incredibly apologetic. You will be removed from the rotation.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the goal of Strategic Incompetence?', options: [{text: 'To get out of low-value work by doing it so poorly that others do it for you.', isCorrect: true}, {text: 'To hide your true IQ from your enemies.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l19_iq', domain: 'iq', emoji: '🧠', title: 'Syllogistic Logic Puzzles', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Bones of Deduction', content: 'A syllogism is a logical argument that applies deductive reasoning to arrive at a conclusion based on two or more propositions.' },
            { type: 'explain', title: 'The Structure', content: 'Major premise: All A are B. Minor premise: C is A. Conclusion: Therefore, C is B.' },
            { type: 'explain', title: 'Spotting Fallacies', content: 'All dogs are animals. All cats are animals. Therefore, all dogs are cats. (Undistributed Middle Fallacy). Recognizing these structural errors is crucial to dismantling bad arguments.' },
            { type: 'explain', title: 'The Enthymeme', content: 'A syllogism where one of the premises is hidden. "He is a politician, so he must be a liar." (Hidden premise: All politicians are liars). The Architect forces the opponent to state their hidden premises, where their bias is usually most exposed.' },
            { type: 'explain', title: 'Valid vs Sound Arguments', content: 'An argument can be "Valid" (logical structure is correct) but "Unsound" (the premises are false). To defeat a master manipulator, you must first check the structure (Validity) and then ruthlessly attack the premises (Soundness).' },
            { type: 'realworld', title: 'Application', content: 'When a politician or rival makes an emotional argument, strip away the adjectives and format it as a strict A=B, B=C syllogism. The logical fallacy will immediately become glaringly obvious.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the primary benefit of converting an argument into a syllogism?', options: [{text: 'It makes you sound smarter.', isCorrect: false}, {text: 'It strips away emotion and exposes structural logical fallacies.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l20_mindset', domain: 'mindset', emoji: '🧊', title: 'The Law of Detachment', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Desire Without Need', content: 'To acquire anything in the physical universe, you must relinquish your attachment to it.' },
            { type: 'explain', title: 'The Paradox of Need', content: 'Desperation emits a psychological frequency of weakness. If you *need* the deal to close, the other party will sense it and withhold it or raise the price.' },
            { type: 'explain', title: 'True Power', content: 'True power in any negotiation goes to the person who is most willing to walk away. You must deeply internalize that you will be fine without the outcome.' },
            { type: 'explain', title: 'The Abundance Mindset', content: 'Attachment is rooted in a "Scarcity Mindset"—the belief that this is your *only* chance. The detached Architect knows that the world is a chaotic system of infinite opportunities. If this one fails, another is already forming.' },
            { type: 'explain', title: 'Emotional De-coupling', content: 'Separate your "Sense of Self" from your "Goals". If you fail to achieve a goal, it is a data point, not a personal tragedy. By de-coupling your worth from the result, you can make perfectly objective tactical decisions during a crisis.' },
            { type: 'realworld', title: 'Application', content: 'Before walking into a high-stakes interview, explicitly write down 3 reasons why it would actually be a *good* thing if you didn\'t get the job. Enter the room detached.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Who holds the most power in a negotiation?', options: [{text: 'The person with the most money.', isCorrect: false}, {text: 'The person who is most willing to walk away.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l21_eloquence', domain: 'eloquence', emoji: '✍️', title: 'Conversational Pacing', duration: '5 min',
        slides: [
            { type: 'intro', title: 'Rhythmic Control', content: 'Speech is music. The tempo dictates the emotional state of the listener.' },
            { type: 'explain', title: 'Fast Pacing', content: 'Speaking quickly elevates heart rate, creates urgency, and bypasses logical filters. It is used to generate excitement or force a rapid decision.' },
            { type: 'explain', title: 'Slow Pacing', content: 'Speaking very slowly commands absolute authority. It forces the listener to hang on your next word. It is used to deliver threats, profound truths, or commands.' },
            { type: 'explain', title: 'The Staccato Command', content: 'Short, sharp, rhythmic sentences create a sense of discipline and urgency. "Look at me. Sit down. Listen carefully." This rhythm overrides the target\'s ability to over-analyze, forcing them into a state of immediate compliance.' },
            { type: 'explain', title: 'Vocal Arc', content: 'persuasion often follows a vocal arc: start at a normal pace to build rapport, accelerate to create excitement or pressure, then end with a slow, deep, authoritative anchor. This "Arc" mirrors the emotional journey you want the listener to take.' },
            { type: 'realworld', title: 'Application', content: 'To establish dominance in a chaotic meeting, do not yell over the noise. Wait for a lull, then speak at 50% of your normal speed. The room will naturally quiet down to hear you.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the psychological effect of speaking very slowly?', options: [{text: 'It puts people to sleep.', isCorrect: false}, {text: 'It commands authority and forces listeners to hang on every word.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l22_cultural', domain: 'cultural', emoji: '🎭', title: 'The Door-in-the-Face Technique', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Rejection as a Setup', content: 'Using the human desire for compromise against them.' },
            { type: 'explain', title: 'The Mechanism', content: 'Make an extreme request that you know will be rejected. Immediately follow up with a much smaller, more reasonable request (the one you actually wanted).' },
            { type: 'explain', title: 'Guilt and Concession', content: 'When the target refuses the first request, they feel a slight pang of guilt. When you immediately "compromise" and ask for less, they feel socially obligated to match your compromise and say yes.' },
            { type: 'explain', title: 'The Perceptual Contrast', content: 'The second request is not just "small"; it is "small relative to the first one." By creating a massive contrast, you make a significant request look trivial. $500 seems like nothing after you just asked for $10,000.' },
            { type: 'explain', title: 'The Mutual Concession', content: 'Humans are hardwired for social harmony. When you "back down" from your first request, the target views it as a personal favor you just did for them. To maintain the relationship, they feel they *must* concede something in return.' },
            { type: 'realworld', title: 'Application', content: 'Ask your friend to help you move out of your apartment all weekend. When they say no, ask: "Okay, could you just help me move the couch on Saturday morning?" They will say yes.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why does the Door-in-the-Face technique work?', options: [{text: 'Because it relies on the target feeling a social obligation to reciprocate your "compromise".', isCorrect: true}, {text: 'Because people like saying no.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l23_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Foot-in-the-Door Technique', duration: '5 min',
        slides: [
            { type: 'intro', title: 'Incremental Compliance', content: 'The exact opposite of Door-in-the-Face. Used for long-term behavioral shifting.' },
            { type: 'explain', title: 'The Mechanism', content: 'Get the target to agree to a trivial, completely harmless request. Once they comply, wait, then ask for a slightly larger request. Continue escalating.' },
            { type: 'explain', title: 'Self-Perception Shift', content: 'Once someone says yes to you once, they unconsciously alter their self-image to view themselves as "the type of person who helps you." To remain consistent with that identity, they must keep saying yes.' },
            { type: 'explain', title: 'The Momentum of Compliance', content: 'Compliance is a habit. Each "Yes" lowers the neurological barrier to the next one. The Architect builds a long chain of tiny, meaningless "Yeses" to ensure that when the "Big Yes" is required, the target\'s resistance is already at zero.' },
            { type: 'explain', title: 'Identity Consolidation', content: 'After the initial compliance, reinforce it with a label. "I really appreciate how helpful you are." By labeling them, you "Consolidate" their new identity as a helper, making it even harder for them to say no to you in the future.' },
            { type: 'realworld', title: 'Application', content: 'Need a massive favor from a stranger? First ask them for the time. Then ask them for directions. Then ask to borrow their phone. Escalation builds rapid compliance.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What psychological drive makes the Foot-in-the-Door technique work?', options: [{text: 'The desire to maintain a consistent self-image after the initial compliance.', isCorrect: true}, {text: 'Fear of punishment.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l24_philosophy', domain: 'philosophy', emoji: '⚡', title: 'Machiavelli: The Lion and the Fox', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Dual Nature', content: 'A ruler must know how to fight by two methods: by law (human) and by force (beast).' },
            { type: 'explain', title: 'The Fox', content: 'The Fox is cunning. It can recognize traps, use deception, and maneuver politically. But the Fox cannot fight off wolves.' },
            { type: 'explain', title: 'The Lion', content: 'The Lion is raw, terrifying power. It can frighten off wolves and crush opposition. But the Lion cannot recognize traps.' },
            { type: 'explain', title: 'The Architect\'s Balance', content: 'A master must switch between these natures instantly. If you are too much Fox, you are seen as weak and manipulative. If you are too much Lion, you are seen as a brute to be avoided. You must be a "Cunning Warrior".' },
            { type: 'explain', title: 'Virtù', content: 'Machiavelli\'s concept of "Virtù" is not traditional virtue (moral goodness), but the ability, energy, and ruthlessness required to achieve one\'s goals regardless of the circumstances. It is the raw competence of the Architect.' },
            { type: 'realworld', title: 'Application', content: 'You must be both. Use the cunning of the Fox to navigate office politics and identify manipulation. But possess the raw aggression of the Lion to ruthlessly execute when trapped.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to Machiavelli, why must you be both the Lion and the Fox?', options: [{text: 'To appeal to different voter demographics.', isCorrect: false}, {text: 'Because the Lion cannot spot traps, and the Fox cannot fight wolves.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l25_criminal', domain: 'criminal', emoji: '🔍', title: 'The Dark Tetrad', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Evolution of Darkness', content: 'Beyond the Dark Triad lies the Dark Tetrad: the addition of Everyday Sadism.' },
            { type: 'explain', title: 'Sadism Defined', content: 'While Machiavellians manipulate for gain, and Psychopaths act purely on impulse, the Sadist derives direct, intrinsic pleasure from inflicting pain or humiliation on others.' },
            { type: 'explain', title: 'The Trolls', content: 'Everyday sadism is rampant on the internet. Cyberbullying and trolling are the modern playgrounds for sub-clinical sadists who seek the dopamine hit of causing distress.' },
            { type: 'explain', title: 'The Callous Mind', content: 'Sadists lack the "Empathy Circuit" that causes normal people to feel distress when seeing others in pain. Instead, their brain's reward centers (striatum) light up when they witness or cause humiliation. This is a biological malfunction that you must recognize as a threat.' },
            { type: 'explain', title: 'The Escalation Cycle', content: 'A sadist will push boundaries to see how much pain or humiliation you will tolerate. If you allow a small "joke" or "prank" that is actually a test of your boundaries, they will escalate to more severe psychological or professional harm.' },
            { type: 'realworld', title: 'Application', content: 'Never try to reason with or negotiate with a Sadist. They do not want a solution; they want your reaction. The only defense is absolute, unyielding indifference. Starve them.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What trait distinguishes the Dark Tetrad from the Dark Triad?', options: [{text: 'Sadism (deriving pleasure from inflicting pain).', isCorrect: true}, {text: 'High intelligence.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l26_mindset', domain: 'mindset', emoji: '🧊', title: 'The 40% Rule', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Beyond the Limit', content: 'David Goggins and SEAL training teach that when your mind tells you that you are finished, you are only at 40% of your actual capability.' },
            { type: 'explain', title: 'The Governor', content: 'The brain has a "governor" designed to keep you safe and comfortable. It triggers pain and exhaustion signals long before you are in actual danger to prevent you from overexerting.' },
            { type: 'explain', title: 'Overriding the System', content: 'To access the remaining 60%, you must recognize the signal for what it is: a lie. By continuing through the pain, you gradually push back the governor and expand your operational capacity.' },
            { type: 'explain', title: 'The Accountability Mirror', content: 'Every morning, look yourself in the eyes and tell yourself exactly where you are failing. Do not sugarcoat your laziness or your fear. This brutal honesty is the only way to dismantle the governor\'s excuses.' },
            { type: 'explain', title: 'Callousing the Mind', content: 'Goggins refers to "Callousing the Mind" through repeated exposure to discomfort. By systematically seeking out things that make you want to quit, you build a mental layer of toughness that the 40% rule can no longer penetrate.' },
            { type: 'realworld', title: 'Application', content: 'Next time you want to stop during a workout or a difficult mental task, do exactly 40% more of what you have already done. Prove to your brain that its limit is a suggestion.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to the 40% Rule, what is the purpose of physical/mental exhaustion signals?', options: [{text: 'To tell you that you are about to die.', isCorrect: false}, {text: 'A protective mechanism (the "governor") to keep you in your comfort zone.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l27_iq', domain: 'iq', emoji: '🧠', title: 'Bayesian Updating', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Probabilistic Thinking', content: 'Never be 100% sure of anything. Instead, assign probabilities to your beliefs and update them as new data arrives.' },
            { type: 'explain', title: 'The Mechanism', content: 'Start with a "prior" (your current belief). When you encounter new evidence, adjust your belief accordingly. If the evidence is strong, move the probability significantly. If weak, move it slightly.' },
            { type: 'explain', title: 'Avoiding Dogma', content: 'The Bayesian mind is immune to "being wrong" because it never claims to be "right"—only "likely." This allows for extreme flexibility in shifting strategy as environments change.' },
            { type: 'explain', title: 'The Base Rate Fallacy', content: 'Amateurs focus only on new evidence. Masters focus on the "Base Rate" (the overall probability of an event in a large population). If you hear a noise in the attic, the "Base Rate" for a ghost is zero, while the "Base Rate" for a raccoon is high. Update accordingly.' },
            { type: 'explain', title: 'The Confirmation Bias Shield', content: 'To update your beliefs correctly, you must actively seek out evidence that *disproves* your current probability. If you only look for confirming data, your Bayesian model will become a closed loop of delusion.' },
            { type: 'realworld', title: 'Application', content: 'Estimate the probability that your current main project will succeed. Now, search for one piece of negative data about it. Update your probability. Do this weekly.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is "Bayesian Updating"?', options: [{text: 'The process of adjusting the probability of a belief based on new evidence.', isCorrect: true}, {text: 'A software update for your computer.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l28_eloquence', domain: 'eloquence', emoji: '✍️', title: 'The Pause for Effect', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Weight of Silence', content: 'Silence is the most underutilized tool in persuasion. It creates tension that the other person will feel desperate to fill.' },
            { type: 'explain', title: 'The Tactical Silence', content: 'After asking a difficult question, or making a bold claim, stop talking. Do not explain. Do not justify. Simply look the person in the eyes.' },
            { type: 'explain', title: 'The Yield', content: 'The longer the silence lasts, the more the other person feels the need to speak. In their discomfort, they will often over-explain, reveal secrets, or make concessions just to break the tension.' },
            { type: 'explain', title: 'The 10-Second Rule', content: 'In an interrogation or a high-stakes meeting, wait a full 10 seconds after a target finishes speaking before you respond. The "Echo" of their own words in the silence will often cause them to panic and offer more information to clarify their position.' },
            { type: 'explain', title: 'Non-Verbal Dominance', content: 'During the pause, do not fidget, blink excessively, or look away. Maintain a "Still Frame". This communicates that the silence doesn\'t bother you, which in turn communicates that you are the higher-status individual in the interaction.' },
            { type: 'realworld', title: 'Application', content: 'In your next negotiation, after they make an offer, wait exactly 5 seconds before responding. Watch them start to doubt their own price.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why is silence effective in a negotiation?', options: [{text: 'It makes people uncomfortable, often causing them to speak prematurely and reveal more than they intended.', isCorrect: true}, {text: 'It shows you have nothing to say.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's2_l29_criminal', domain: 'criminal', emoji: '🔍', title: 'The Victimology Profile', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Why This Victim?', content: 'In profiling, understanding why a specific victim was chosen is the fastest way to understand the offender\'s needs and proximity.' },
            { type: 'explain', title: 'High-Risk vs Low-Risk', content: 'Victim risk is the probability of being targeted. A prostitute (high-risk) vs a wealthy recluse (low-risk). If a low-risk victim is killed, the offender likely had a personal relationship or spent massive resources to reach them.' },
            { type: 'explain', title: 'The Selection Process', content: 'Was the victim chosen for their accessibility, their vulnerability, or their symbolic value? The answer defines the offender\'s psychological "Signature".' },
            { type: 'explain', title: 'The Proximity Principle', content: 'Most offenders choose victims within their own "Activity Space" (where they live, work, or play). By mapping the victimology of a series of crimes, you can triangulate the offender\'s "Home Base" or "Hunting Ground".' },
            { type: 'explain', title: 'Lifestyle Risk', content: 'Victimology isn\'t just about who the person is, but how they live. A "Low-Risk" person who suddenly adopts "High-Risk" behaviors (e.g., meeting strangers from the internet) becomes a prime target for an organized offender who is looking for a specific opening.' },
            { type: 'realworld', title: 'Application', content: 'Assess your own "Target Profile". In what areas are you "high-risk" for social or professional manipulation? Close those vulnerabilities.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does it imply if a "low-risk" victim is targeted?', options: [{text: 'The offender is likely disorganized.', isCorrect: false}, {text: 'The offender likely has a personal connection to the victim or is highly motivated and organized.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's2_l30_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Scarcity Principle', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Value of Less', content: 'Humans assign significantly higher value to things they perceive as limited or becoming unavailable.' },
            { type: 'explain', title: 'Loss Aversion', content: 'The fear of losing out is a much stronger motivator than the desire for gain. We don\'t want the item because it is good; we want it because we might not be able to get it later.' },
            { type: 'explain', title: 'Artificial Scarcity', content: 'Limiting access, creating deadlines, or implying high demand from others. "I have two other people interested in this, but I wanted to check with you first."' },
            { type: 'explain', title: 'The Deadline Weapon', content: 'A deadline is a manufactured wall of scarcity. It forces the brain to switch from "Evaluating Quality" to "Avoiding Loss". By creating a sense of "Now or Never," you can force a target to skip their usual logical filters.' },
            { type: 'explain', title: 'The Exclusivity Frame', content: 'Scarcity can also be about status. "This information is only for those who have reached Stage 10." By making access exclusive, you increase the perceived value and the desire for the target to achieve that status.' },
            { type: 'realworld', title: 'Application', content: 'When offering your services, never be "available whenever". Give specific, limited windows of time. Your time is a scarce resource; treat it as such.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why does scarcity increase desire?', options: [{text: 'Because people are greedy.', isCorrect: false}, {text: 'Because it triggers "Loss Aversion"—the fear that an opportunity will vanish.', isCorrect: true}] }
            ]}
        ]
    }
];

window.STAGE2_LESSONS = STAGE2_LESSONS;
