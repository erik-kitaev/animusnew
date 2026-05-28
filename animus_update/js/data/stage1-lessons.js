const STAGE1_LESSONS = [
    {
        id: 's1_l1_iq', domain: 'iq', emoji: '🧠', title: 'Deductive vs Inductive Logic', duration: '15 min',
        slides: [
            { type: 'intro', title: 'The Architecture of Thought', content: 'Before you can outthink an opponent, you must understand the machinery of your own mind. This is the foundation of cognitive superiority. We will explore the absolute difference between deductive and inductive processing, and how to weaponize both.' },
            { type: 'term', title: 'Deductive Reasoning', content: 'Top-Down Logic. The process of reasoning from one or more general statements (premises) to reach a logically certain conclusion. If the premises are true, the conclusion MUST be true.' },
            { type: 'explain', title: 'The Vulnerability of Deduction', content: 'Deduction is mathematically flawless, but it relies entirely on the premises being 100% accurate. Manipulators will feed you false premises, forcing you to logically deduce a lie.' },
            { type: 'explain', title: 'The Hannibal Application', content: 'Hannibal uses Induction to rapidly profile victims from visual clues (clothing, scent). He observes patterns to guess their insecurities. He then switches to Deduction to set psychological traps based on absolute facts.' },
            { type: 'explain', title: 'The Black Swan Anomaly', content: 'Induction is vulnerable to the "Black Swan" — a sudden, unpredictable event that shatters established patterns. A master never relies on induction alone; they always have a deductive fallback to handle the unexpected.' },
            { type: 'explain', title: 'Logical Synthesis', content: 'Superior intelligence is the ability to run both processes in parallel. You use Induction to map the terrain of a target\'s mind, and Deduction to navigate the safest path through it. One provides the "Why", the other provides the "How".' },
            { type: 'quote', quote: '"When you have eliminated the impossible, whatever remains, however improbable, must be the truth."', content: 'Sherlock Holmes utilized deduction. By systematically proving what cannot be true, you are forced into the only remaining reality.' },
            { type: 'term', title: 'Inductive Reasoning', content: 'Bottom-Up Logic. Reasoning in which the premises seek to supply strong evidence for the truth of the conclusion. It is based on patterns. "I have seen 100 white swans, therefore all swans are white."' },
            { type: 'quote', quote: '"The problem with inductive profiling is that human beings are capable of profound anomalies." - FBI Behavioral Science Unit' },
            { type: 'realworld', title: 'Application: The Boardroom', content: 'In a meeting, inductively profile your boss (they look stressed, checked their watch twice). Deductively restrict their options (they must leave by 5 PM, so if I pitch at 4:55, they will say yes to avoid a long discussion).' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which reasoning is vulnerable to the "Black Swan" anomaly (a sudden break in a pattern)?', options: [{text: 'Deductive', isCorrect: false}, {text: 'Inductive', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l2_eq', domain: 'eq', emoji: '👁', title: 'The Baseline Technique', duration: '12 min',
        slides: [
            { type: 'intro', title: 'Establishing the Baseline', content: 'You cannot detect deception if you do not know what the truth looks like on their face. You must map their physiological default state.' },
            { type: 'term', title: 'The Baseline', content: 'A person\'s default, un-stressed physiological and behavioral state. This includes blink rate, vocal pitch, posture, and resting tension in the jaw.' },
            { type: 'explain', title: 'Calibration', content: 'To find the baseline, ask questions you already know the honest answer to. "Did you take the train today?" Watch their eye movements and blink rate as they access a truthful memory. This is your zero-point.' },
            { type: 'explain', title: 'The Cluster Rule', content: 'Never judge deception on a single tic. You need a cluster of at least 3 deviations (e.g., eye dart, throat swallow, shoulder twitch) occurring simultaneously with the stressor to confirm a lie.' },
            { type: 'explain', title: 'The Micro-Stutter', content: 'When a baseline is interrupted, watch for the "Micro-Stutter" — a tiny, half-second hesitation in speech or movement. It signals the brain switching from "Memory" (truth) to "Construction" (lie).' },
            { type: 'explain', title: 'Physiological Leakage', content: 'Even the best liars suffer from "Leakage". As they focus on controlling their face, they often forget to control their hands or feet. A foot bouncing rapidly under a table while the face remains calm is a classic baseline break.' },
            { type: 'quote', quote: '"There is no such thing as a universal sign of deception. There is only a deviation from the individual\'s baseline."' },
            { type: 'term', title: 'The Stressor', content: 'A high-impact, unexpected question designed to force a sudden cognitive load. "Where were you at 9 PM on Tuesday?"' },
            { type: 'realworld', title: 'Application: The Negotiation', content: 'Calibrate your target for 2 minutes before negotiating. Ask about their weekend. When you state your final price, watch the baseline shatter. If their blink rate drops to zero, they are calculating.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why must you ask questions you already know the answer to?', options: [{text: 'To build rapport and make them like you.', isCorrect: false}, {text: 'To calibrate their physiological truthful baseline.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l3_manipulation', domain: 'manipulation', emoji: '♟️', title: 'Advanced Mirroring', duration: '14 min',
        slides: [
            { type: 'intro', title: 'The Biology of Trust', content: 'We inherently trust our reflections. Mirroring hijacks the brain\'s mirror neurons, creating a subconscious feeling of intense rapport and safety.' },
            { type: 'term', title: 'Isopraxim', content: 'The biological phenomenon where members of the same species adopt the same posture and behaviors to signal alignment.' },
            { type: 'explain', title: 'The 3-Second Delay', content: 'Amateurs mirror instantly, which is creepy and obvious. Masters wait exactly 3 seconds after the target shifts posture before they adopt the same stance. It must bypass the conscious mind.' },
            { type: 'explain', title: 'Vocal Entrainment', content: 'In any conversation, the person with the stronger physiological frame will force the other to entrain to their vocal rhythm. By slowing your cadence by 10%, you force the other person\'s brain to work harder to keep up, giving you the high ground.' },
            { type: 'explain', title: 'The Low-Frequency Command', content: 'High-pitch speech is associated with submission and nervousness. Low-pitch speech is associated with authority. When giving a command, drop your vocal register to the lowest comfortable point. It triggers a primal submissive response in the listener.' },
            { type: 'explain', title: 'Strategic Silence', content: 'Silence is a vocal weapon. After making a statement, wait exactly 2 seconds. The silence forces the listener to process your words and creates a psychological pressure for them to fill the gap, often revealing more than they intended.' },
            { type: 'explain', title: 'Acoustic Dominance', content: 'Speak from the chest, not the throat. Chest resonance creates a "full" sound that carries authority. By filling the room with your voice without yelling, you establish physical presence and dominance.' },
            { type: 'explain', title: 'The Lead', content: 'Once you are perfectly synced, you must test the connection. Shift your posture deliberately (e.g., cross your legs). If they subconsciously follow you within 10 seconds, you own the interaction.' },
            { type: 'explain', title: 'Subtle Asymmetry', content: 'Perfect mirroring is too mechanical. Use "Subtle Asymmetry" — mirror the general angle of their body, but not the exact position of their hands. This creates a feeling of "Sameness" without alerting the target\'s pattern-recognition software.' },
            { type: 'explain', title: 'The Bio-Sync', content: 'Advanced mirroring involves matching the breathing rate of the target. When you breathe in sync with another person, your heart rates begin to entrain. You are no longer just mirroring their body; you are mirroring their biology.' },
            { type: 'term', title: 'Vocal Mirroring', content: 'Matching the tempo, volume, and rhythm of the target\'s speech. If they speak in a slow, hushed whisper, you must drop your volume and speed to match.' },
            { type: 'quote', quote: '"To become the master of the interaction, you must first become the mirror."' },
            { type: 'realworld', title: 'Application: De-escalation', content: 'Mirror the rapid breathing rate of a furious person. Once synced, slowly decelerate your own breathing. Their biology will follow yours, calming them down against their will.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How do you test if your psychological mirroring has successfully hijacked their subconscious?', options: [{text: 'By asking for a large favor.', isCorrect: false}, {text: 'By leading: changing your own posture and seeing if they blindly follow.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l4_mindset', domain: 'mindset', emoji: '🧊', title: 'Pain Detachment', duration: '18 min',
        slides: [
            { type: 'intro', title: 'Severing the Nerve', content: 'Pain is a necessary biological signal. Suffering is an optional cognitive choice. The elite mind learns to separate the physical sensation from the emotional panic.' },
            { type: 'term', title: 'Nociception', content: 'The sensory nervous system\'s response to certain harmful or potentially harmful stimuli. This is pure data processing. It is not an emotion.' },
            { type: 'explain', title: 'The Dual-Processing Theory', content: 'When you touch a hot stove, the nerve sends a damage signal (nociception). Your amygdala then floods your brain with panic (suffering). You must build a firewall between these two processes.' },
            { type: 'explain', title: 'Clinical Observation', content: 'When experiencing pain, strip away the emotional language. Do not say "It hurts." Say "There is an intense thermal sensation in my left hand." Objectify the data.' },
            { type: 'explain', title: 'The Dissociative Gaze', content: 'Focus your vision on a neutral point in the distance. Imagine you are observing your own body from 10 feet away. The pain is happening to that body, not to your "Mind". This dissociation severs the emotional connection to the physical stimulus.' },
            { type: 'explain', title: 'Neurological Saturation', content: 'The brain can only process a finite amount of information. By flooding your mind with complex mental tasks (e.g., reciting prime numbers backward) during pain, you "occupy the bandwidth" that the pain signal would normally use to trigger suffering.' },
            { type: 'explain', title: 'The 1% Adjustment', content: 'Do not attempt to change your worldview in a day. Identify the one habit that makes you most reactive (e.g., checking social media when bored). Systematically replace it with a controlled choice (e.g., one minute of meditation). Small, controlled shifts are permanent.' },
            { type: 'explain', title: 'The Stoic Anchor', content: 'Select a physical object you carry every day. Assign it a meaning: "This object represents my unflappable mind." Whenever you feel your mindset fracturing, touch the object. It serves as a neurological anchor, dragging you back to a state of absolute control.' },
            { type: 'quote', quote: '"Choose not to be harmed, and you won\'t feel harmed. Don\'t feel harmed, and you haven\'t been." — Marcus Aurelius' },
            { type: 'term', title: 'The Titanium Box Technique', content: 'Visualize a mental titanium box. Put the emotional panic inside the box and lock it. Leave the physical sensation outside. Observe it clinically.' },
            { type: 'realworld', title: 'Application: Cold Exposure', content: 'Next time you take a freezing cold shower, do not gasp, shiver, or flinch. Objectively observe the temperature without attaching the emotion of discomfort. Control your heart rate.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to this cognitive framework, what is the fundamental difference between pain and suffering?', options: [{text: 'Pain is biological data; suffering is the emotional reaction to that data.', isCorrect: true}, {text: 'They are identical processes that cannot be separated.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l5_criminal', domain: 'criminal', emoji: '🔍', title: 'The Organized Offender', duration: '15 min',
        slides: [
            { type: 'intro', title: 'Pathological Taxonomy', content: 'To predict a predator, you must classify them. We begin with understanding the difference between a crime of blind passion and a crime of cold, calculated design.' },
            { type: 'term', title: 'The Organized Offender', content: 'A psychopathic profile characterized by high intelligence, social competence, and meticulous planning. They do not act on impulse; they act on architecture.' },
            { type: 'explain', title: 'The Organized Mind', content: 'They stalk their target, often a specific stranger who fits a fantasy profile. They bring their own tools to the event and take them away. They leave a pristine scene.' },
            { type: 'explain', title: 'Predictive Profiling', content: 'Organized offenders operate on a logical schedule. By identifying the triggers and the ritualized steps of their previous offenses, you can often predict the location or time of their next move.' },
            { type: 'explain', title: 'The Social Camouflage', content: 'Because they are highly functional, they often hold jobs and participate in community activities. Recognizing them requires looking for the "lack of internal friction" — they execute plans too efficiently to be acting purely on impulse.' },
            { type: 'quote', quote: '"The organized offender is terrifying because they look exactly like you and me. They have a wife, a car, and a mortgage." — FBI BAU' },
            { type: 'explain', title: 'Post-Offense Behavior', content: 'They follow the media coverage obsessively. They may even insert themselves into the investigation to monitor police progress. They exhibit absolutely no remorse, only pride in their execution.' },
            { type: 'realworld', title: 'Application: Corporate Pathology', content: 'When dealing with a highly organized, toxic executive, do not expect them to make sloppy, emotional mistakes. You cannot provoke them into anger. You must find the flaw in their grand design.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Does an organized offender usually know their victim personally?', options: [{text: 'Yes, crimes are usually committed against close friends or spouses.', isCorrect: false}, {text: 'No, they meticulously select specific strangers who fit their criteria.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l6_philosophy', domain: 'philosophy', emoji: '⚡', title: 'The Stoic Dichotomy', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Illusion of Control', content: 'Emotional turbulence is the result of trying to control the uncontrollable. The Stoic Dichotomy is the scalpel that severs this anxiety.' },
            { type: 'explain', title: 'Internal vs External', content: 'You control exactly two things: your thoughts and your actions. Everything else—other people\'s opinions, the weather, the economy—is external and fundamentally beyond your control.' },
            { type: 'explain', title: 'Radical Acceptance', content: 'When an external factor works against you, the amateur complains. The master accepts it instantly as an objective fact of reality and immediately recalculates.' },
            { type: 'explain', title: 'The Agency Shift', content: 'Focusing on what you cannot control is a drain on your cognitive energy. By ruthlessly categorizing every situation into "Controllable" vs "Uncontrollable," you free up maximum mental bandwidth to optimize your own actions.' },
            { type: 'explain', title: 'Equanimity in Chaos', content: 'True equanimity is not the absence of emotion, but the ability to remain unmoved by external events. You observe the chaos, accept it as a condition of the world, and proceed according to your own plan.' },
            { type: 'realworld', title: 'Application', content: 'When someone insults you, recognize that their words are an external variable. You cannot control their mouth. You only control your reaction. Choose indifference.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to the Stoic Dichotomy, which of the following is within your control?', options: [{text: 'Your reputation among peers.', isCorrect: false}, {text: 'Your reaction to an insult.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l7_eloquence', domain: 'eloquence', emoji: '✍️', title: 'The Art of the Pause', duration: '5 min',
        slides: [
            { type: 'intro', title: 'Silence as a Weapon', content: 'Amateurs fill silence with words because silence makes them uncomfortable. Masters use silence to make others uncomfortable.' },
            { type: 'explain', title: 'The Emotional Pivot', content: 'When you detect a target is experiencing a strong emotion, do not match it. Pivot. If they are angry, respond with extreme, clinical calm. Your refusal to enter their emotional state causes them to feel a psychological "vacuum," which you can then fill with your own influence.' },
            { type: 'explain', title: 'The Pattern Interrupt', content: 'When someone is in an emotional loop (e.g., complaining), interrupt them with a completely unrelated, high-IQ question. "That sounds difficult. By the way, what was the exact interest rate on that loan?" This forced logic shift breaks the emotional cycle and gives you control of the frame.' },
            { type: 'explain', title: 'The Power Vacuum', content: 'In conversation, a long pause creates a psychological vacuum. The socially weaker person will always rush to fill that vacuum with nervous chatter.' },
            { type: 'explain', title: 'The Interrogation Pause', content: 'When someone gives you an excuse, do not respond. Maintain unbroken eye contact and remain completely silent. 90% of the time, they will immediately contradict themselves or offer a better deal just to end the silence.' },
            { type: 'realworld', title: 'Application', content: 'In your next negotiation, state your terms and then stop talking completely. Let the silence stretch for 5 full seconds. Watch the other person fold.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why do socially dominant individuals use silence?', options: [{text: 'To avoid saying the wrong thing.', isCorrect: false}, {text: 'To force the weaker party to fill the vacuum and reveal information.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l8_cultural', domain: 'cultural', emoji: '🎨', title: 'The Halo Effect', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Aesthetic Trap', content: 'The human brain is lazy. It uses shortcuts. The most dangerous shortcut is assuming that "beautiful" equals "good".' },
            { type: 'explain', title: 'Cognitive Spillover', content: 'If you perceive a person as highly attractive or exceptionally well-dressed, your brain will unconsciously assume they are also intelligent, moral, and trustworthy.' },
            { type: 'explain', title: 'The Hannibal Aesthetic', content: 'Hannibal Lecter dresses impeccably, listens to Bach, and serves gourmet meals. He weaponizes the Halo Effect to ensure his peers associate him with high society and culture, never with savagery.' },
            { type: 'explain', title: 'Status Signaling', content: 'Items that imply exclusivity or refinement act as catalysts for the Halo Effect. A luxury watch or a bespoke suit creates a baseline expectation of quality that frames every other interaction you have.' },
            { type: 'explain', title: 'The Halo Defense', content: 'To avoid falling for the Halo Effect yourself, intentionally force a separation between aesthetics and data. Ask yourself: "If this person were poorly dressed, would I still find their argument persuasive?"' },
            { type: 'realworld', title: 'Application', content: 'Never underestimate the psychological impact of a tailored suit and perfect grooming. It provides a protective camouflage against suspicion.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the Halo Effect?', options: [{text: 'Assuming one positive trait (like attractiveness) implies other positive traits.', isCorrect: true}, {text: 'A spiritual awakening.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l9_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Anchoring Heuristic', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Setting the Boundaries of Reality', content: 'The first piece of information offered in a negotiation sets the invisible boundary for the entire interaction. This is the Anchor.' },
            { type: 'explain', title: 'How it Works', content: 'If you ask for a $100,000 salary, the employer\'s counter-offer will orbit that number. If you ask for $150,000, even a "low" counter-offer will be much higher than it would have been.' },
            { type: 'explain', title: 'Extreme Anchoring', content: 'Set an anchor so extreme that it shatters their expectations, making your actual demand seem incredibly reasonable by comparison.' },
            { type: 'explain', title: 'The Anchor Reset', content: 'If the other party attempts to anchor first, do not accept it. Immediately pivot to a different frame. "That number ignores the complexity of this situation entirely. Let\'s evaluate this based on X industry standards instead."' },
            { type: 'explain', title: 'Psychological Padding', content: 'When anchoring, always provide a logical (but potentially false) justification. People are more willing to accept an arbitrary anchor if it is wrapped in the illusion of objective, factual, or logical reasoning.' },
            { type: 'realworld', title: 'Application', content: 'If you need a 2-day extension on a project, tell your boss you need a 2-week extension. When they panic, "compromise" down to 2 days. They will feel relieved instead of angry.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What happens when you set an extreme anchor?', options: [{text: 'It makes your actual demand look far more reasonable.', isCorrect: true}, {text: 'It instantly destroys trust.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l10_mindset', domain: 'mindset', emoji: '🧊', title: 'The Zeigarnik Effect', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Psychology of Unfinished Business', content: 'The human brain remembers uncompleted or interrupted tasks vastly better than completed ones.' },
            { type: 'explain', title: 'The Open Loop', content: 'When a task is incomplete, the brain holds it in working memory, creating a sense of tension and anxiety until the loop is closed.' },
            { type: 'explain', title: 'Conversational Weaponization', content: 'If you want someone to obsess over you, leave interactions abruptly at the highest point of emotional intensity. Do not give them closure.' },
            { type: 'explain', title: 'Tension Management', content: 'By deliberately leaving small tasks unfinished in a conversation or a project, you force the other party to keep thinking about you. The "open loop" keeps their mind occupied with your presence.' },
            { type: 'explain', title: 'The Closure Trap', content: 'Avoid giving people easy closure. When someone asks for an explanation or a final answer, provide only enough to keep the dynamic active, but never enough to resolve the tension entirely.' },
            { type: 'realworld', title: 'Application', content: 'End a text conversation by dropping a highly intriguing statement ("I just realized something crazy about you..."), then go offline for 4 hours. They will not be able to stop thinking about it.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which type of tasks does the brain remember best?', options: [{text: 'Completed tasks', isCorrect: false}, {text: 'Incomplete or interrupted tasks', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l11_cultural', domain: 'cultural', emoji: '🎭', title: 'The Pygmalion Effect', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Power of Expectation', content: 'People will instinctively rise or fall to meet the expectations you project onto them.' },
            { type: 'explain', title: 'Self-Fulfilling Prophecy', content: 'If you treat someone like a genius, they will gain confidence and perform better. If you treat someone like a failure, they will subconsciously self-sabotage.' },
            { type: 'explain', title: 'The Illusion of Power', content: 'Many people act confident because they are insecure. They over-compensate with loud voices and aggressive body language. True power is often quiet, still, and observant. It doesn\'t need to prove its existence.' },
            { type: 'explain', title: 'The Art of Not Caring', content: 'Social anxiety is driven by the fear of negative evaluation. The superior mind recognizes that the opinions of others are merely variables in a system, not reflections of your worth. When you truly stop seeking approval, you become unpredictable and dangerous to your rivals.' },
            { type: 'explain', title: 'The Spotlight Fallacy', content: 'Most people believe everyone is watching and judging them. In reality, everyone is too preoccupied with their own insecurities to notice yours. Use this "Invisibility" to operate in plain sight.' },
            { type: 'explain', title: 'High-Status Non-Verbals', content: 'Maintain a wide, open posture. Keep your head level. Make slow, deliberate movements. These signals communicate to the lizard brain of others that you are the alpha in the room, regardless of your actual job title.' },
            { type: 'explain', title: 'The Architect\'s Control', content: 'You can program the behavior of those around you simply by changing how you treat them. Speak to them as if they are already the person you need them to be.' },
            { type: 'realworld', title: 'Application', content: 'Instead of criticizing a colleague for being lazy, start thanking them preemptively for their "outstanding work ethic." Watch them scramble to justify your praise.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does the Pygmalion Effect prove?', options: [{text: 'High expectations lead to improved performance.', isCorrect: true}, {text: 'People always rebel against expectations.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l12_iq', domain: 'iq', emoji: '🧠', title: 'The Sunk Cost Fallacy', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Trap of Investment', content: 'The tendency to continue an endeavor once an investment in money, effort, or time has been made, even if it is doomed to fail.' },
            { type: 'explain', title: 'Emotional Mathematics', content: 'The human ego hates admitting defeat. It will throw good money after bad simply to avoid the emotional pain of acknowledging a loss.' },
            { type: 'explain', title: 'Weaponizing the Fallacy', content: 'To control someone, make them invest heavily in you. Make them spend time, money, and emotional energy. The more they invest, the harder it will be for them to walk away.' },
            { type: 'explain', title: 'The "Incremental Buy-In"', content: 'Do not ask for a large commitment up front. Ask for a 5-minute meeting, then a 15-minute follow-up, then a small task. By the time you ask for the major investment, the target has already spent so much "Cognitive Capital" on you that their brain will justify the final "Yes" simply to protect the value of their previous effort. You are building a psychological prison out of their own time.' },
            { type: 'explain', title: 'Forced Labor Reciprocity', content: 'When you force a target to work *for* you, they subconsciously convince themselves they must *like* you. This is an inversion of the Sunk Cost Fallacy. The brain thinks: "I wouldn\'t be spending all this energy helping this person unless they were important or I liked them." By increasing their "Labor Investment," you are manufacturing their loyalty through cognitive dissonance.' },
            { type: 'realworld', title: 'Application', content: 'In a negotiation, force the other party to spend hours working out minor details with you before you discuss the price. They will agree to a worse price just because they invested so much time.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why do people fall for the Sunk Cost Fallacy?', options: [{text: 'They don\'t understand basic math.', isCorrect: false}, {text: 'They want to avoid the psychological pain of admitting their initial investment was wasted.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l13_philosophy', domain: 'philosophy', emoji: '⚔️', title: 'Machiavellian Fear vs Love', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Prince\'s Dilemma', content: 'Machiavelli asked: Is it better to be loved or feared? He concluded it is best to be both, but if you must choose one, choose fear.' },
            { type: 'explain', title: 'The Instability of Love', content: 'Love is a bond of obligation. Because men are fundamentally self-interested, they will break this bond whenever it benefits them.' },
            { type: 'explain', title: 'The Durability of Fear', content: 'Fear is supported by the dread of pain, which never leaves a person. A foundation built on fear is mathematically more stable than one built on affection.' },
            { type: 'explain', title: 'The Boundary of Hatred', content: 'Machiavelli warned: "It is better to be feared than loved, but one must avoid being hated." Hatred is an active force that leads to rebellion. Fear is a passive force that leads to compliance. The Architect maintains fear through consistent, logical consequences, never through arbitrary or cruel whims. Cruelty is an emotional weakness; Fear is a strategic asset.' },
            { type: 'explain', title: 'The "Grand Gestures" of Love', content: 'While fear is the baseline, the Master uses "Occasional, High-Impact Love" to reset the target\'s emotional thermometer. A sudden, unexpected reward or a moment of genuine-seeming praise after a period of cold distance creates an "Intermittent Reinforcement" schedule. This makes the target obsess over you, constantly seeking that next "Hit" of approval to escape the background state of fear. You are the source of both their stress and their relief.' },
            { type: 'realworld', title: 'Application', content: 'In leadership, do not strive to be everyone\'s best friend. Strive to be respected and slightly feared. Maintain boundaries.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why did Machiavelli prefer fear over love?', options: [{text: 'Fear is sustained by the dread of punishment, which is reliable.', isCorrect: true}, {text: 'Love is a biological weakness.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l14_eq', domain: 'eq', emoji: '👁', title: 'The Law of State Transfer', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Emotional Contagion', content: 'Emotions are highly contagious viruses. The person with the strongest emotional state in a room will infect everyone else.' },
            { type: 'explain', title: 'The Anchor State', content: 'If you walk into a chaotic, panicking room with absolute, unbreakable calmness, the room will eventually sync to your frequency.' },
            { type: 'explain', title: 'State Control', content: 'Never let the environment dictate your state. You dictate the environment\'s state by becoming an unmovable psychological anchor.' },
            { type: 'explain', title: 'The Dominant Frequency', content: 'In any interaction, there is a "Dominant Frequency". The person who is the most certain—whether they are right or wrong—will eventually pull the others into their reality. If you maintain a state of absolute, quiet certainty, the other person\'s brain will subconsciously begin to doubt its own perception and adopt yours. This is "Reality Calibration". You don\'t convince them; you out-resonate them.' },
            { type: 'explain', title: 'The Biological Mirror', content: 'State transfer is achieved through "Limbic Resonance". Your internal state is broadcast through your pupil dilation, your scent (pheromones), and your micro-rhythms. To transfer a state of "Calm Power," you must truly *feel* it in your own biology. If you are faking it, the target\'s lizard brain will detect the "Frequency Incoherence" and respond with suspicion. Authenticity is the ultimate hack.' },
            { type: 'realworld', title: 'Application', content: 'The next time someone yells at you, do not raise your voice. Lower your voice. Speak slower and deeper. Watch their hysteria hit an invisible wall and dissipate.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'According to the Law of State Transfer, who controls the emotional tone of an interaction?', options: [{text: 'The person who speaks the loudest.', isCorrect: false}, {text: 'The person with the strongest, most stable emotional state.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l15_mindset', domain: 'mindset', emoji: '🧊', title: 'The Scarcity Principle', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Value of Rarity', content: 'Human beings are wired to desire that which is rare, fleeing, or difficult to attain.' },
            { type: 'explain', title: 'Manufactured Demand', content: 'Diamonds are inherently worthless, but their supply is strictly controlled by cartels to create the illusion of extreme scarcity, driving prices up.' },
            { type: 'explain', title: 'Personal Scarcity', content: 'If you are always available, always replying instantly, and always agreeable, your psychological market value drops to zero. You must manufacture your own scarcity.' },
            { type: 'explain', title: 'The "Withdrawing" Move', content: 'Just as a target begins to feel comfortable or reliant on you, withdraw. Become slightly less available, slightly more mysterious. This "Withdrawal" triggers a spike in the target\'s "Fear of Loss". They will work 10x harder to regain your attention than they would have worked to keep it. You are using the biology of addiction to manage your social value. Absence is the Architect\'s most powerful presence.' },
            { type: 'explain', title: 'Access as a Tiered System', content: 'Treat your time and attention as a "Limited Resource" with clear tiers. "Public Access" is free but low-value. "Private Access" is earned through loyalty. "Secret Access" is reserved for your elite partners. By making people "level up" to earn your time, you ensure they value every second they spend with you. You are the Architect of your own exclusivity.' },
            { type: 'realworld', title: 'Application', content: 'Stop replying to messages immediately. Make yourself less available. When you do grant someone your time, they will value it ten times as much.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How do you increase your perceived psychological value?', options: [{text: 'By being universally liked and available to everyone.', isCorrect: false}, {text: 'By restricting access to your time and attention.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l16_criminal', domain: 'criminal', emoji: '🔍', title: 'The Triad of Psychopathy', duration: '8 min',
        slides: [
            { type: 'intro', title: 'The Dark Triad', content: 'The dark triad refers to three distinct but related personality traits: Narcissism, Machiavellianism, and Psychopathy.' },
            { type: 'explain', title: 'Narcissism', content: 'Grandiose self-view, entitlement, and a desperate need for admiration.' },
            { type: 'explain', title: 'Machiavellianism', content: 'Strategic manipulation, deceit, and a cynical view of human nature. The end always justifies the means.' },
            { type: 'explain', title: 'Psychopathy', content: 'High impulsivity, thrill-seeking, and a complete lack of empathy or remorse.' },
            { type: 'explain', title: 'The Dark Core (D-Factor)', content: 'Beneath the three traits of the Triad lies the "D-Factor"—the general tendency to maximize one\'s individual utility at the expense of others, accompanied by beliefs that justify this behavior. The Master realizes that while the traits may manifest differently, the core "Will to Dominate" is the same. You must identify this core in others to know if they are a "Player" or a "Participant".' },
            { type: 'explain', title: 'Calculated Empathy (The Artisan\'s Tool)', content: 'A high-IQ individual with Dark Triad traits does not "feel" empathy, but they can "simulate" it perfectly. This is "Cognitive Empathy". By logically deducing what a normal person *should* feel in a situation, the Master can perform the appropriate emotional response to build trust and gather data. Your empathy is a choice, not a reflex. You are the Architect of the connection.' },
            { type: 'realworld', title: 'Application', content: 'When profiling an opponent, identify which triad trait is dominant. A narcissist is easily defeated by attacking their ego. A Machiavellian requires out-planning.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which dark triad trait is defined by a complete lack of empathy?', options: [{text: 'Narcissism', isCorrect: false}, {text: 'Psychopathy', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l17_eloquence', domain: 'eloquence', emoji: '✍️', title: 'The Authority Bias', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Milgram Illusion', content: 'Humans are biologically programmed to obey authority figures, even when the orders conflict with their personal conscience.' },
            { type: 'explain', title: 'Symbols of Authority', content: 'Authority is not always real. It is often perceived through symbols: titles (Dr., Officer), clothing (uniforms, expensive suits), and confident posture.' },
            { type: 'explain', title: 'Manufactured Authority', content: 'If you speak with absolute, unwavering certainty and dress impeccably, people will naturally assume you are in charge and defer to you.' },
            { type: 'explain', title: 'The "Expert" Frame', content: 'Authority is often granted to anyone who can explain a complex system using simple, authoritative language. By mastering the "Vocabulary of Power" in any field (finance, law, technology), you can walk into a room of professionals and be treated as a peer or superior. The target\'s brain is lazy; it would rather follow an "Expert" than think for itself. You are the Architect of the answer.' },
            { type: 'explain', title: 'The Paradox of the Uniform', content: 'The most powerful authority is the one that is "Under-Dressed" in a room of uniforms. If you walk into a formal gala in high-quality casual wear and act with absolute confidence, the room will assume you are *so* powerful that the rules don\'t apply to you. This "Status Subversion" triggers an intense Authority Bias because it signals that you own the board. You aren\'t following the dress code; you are the one who ignores it.' },
            { type: 'realworld', title: 'Application', content: 'When entering a room where you have no actual power, assume the physical posture of the highest-ranking person. Speak with 10% more volume. Watch people defer.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the most effective way to trigger the Authority Bias?', options: [{text: 'Presenting a logical argument.', isCorrect: false}, {text: 'Displaying symbols of power and speaking with absolute certainty.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l18_manipulation', domain: 'manipulation', emoji: '♟️', title: 'The Contrast Principle', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Relative Perception', content: 'The human brain does not measure things in absolute terms. It measures them in comparison to what it just saw.' },
            { type: 'explain', title: 'The Sales Strategy', content: 'If a salesperson shows you a $4,000 suit first, the $500 shoes they show you next seem inexpensive. If they showed the shoes first, they would seem expensive.' },
            { type: 'explain', title: 'Behavioral Contrast', content: 'If you need to deliver bad news, precede it with hypothetically much worse news. "I totaled the car... just kidding, but I did scratch the bumper."' },
            { type: 'explain', title: 'The "Relief" Compliance', content: 'The Contrast Principle is most effective when it triggers a sudden shift from "High Stress" to "Low Stress". When a target experiences a sudden wave of relief (e.g., they thought they were fired, but they are only being reassigned), their critical mind temporarily shuts down. In that window of relief, they will agree to almost any condition you set. You are the Architect of the emotional roller coaster.' },
            { type: 'explain', title: 'Moral Contrast', content: 'Frame your request as the "Ethical Middle Ground" between two extremes. By presenting a "Cold, Ruthless" option and a "Weak, Ineffective" option, your desired path (the "Architect\'s Move") looks like the only sane and balanced choice. The brain will choose the middle path simply because it feels safer by comparison. You define the spectrum; they choose the center.' },
            { type: 'realworld', title: 'Application', content: 'Ask someone for an outrageously large favor (which they will refuse). Immediately follow up with the smaller favor you actually wanted. They will comply due to the contrast.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does the Contrast Principle work?', options: [{text: 'By making things look exactly the same.', isCorrect: false}, {text: 'By altering perception based on the preceding information.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l19_iq', domain: 'iq', emoji: '🧠', title: 'Confirmation Bias', duration: '5 min',
        slides: [
            { type: 'intro', title: 'The Echo Chamber', content: 'People only search for, interpret, and remember information that confirms their pre-existing beliefs.' },
            { type: 'explain', title: 'The Logic Blindspot', content: 'If someone believes you are a bad person, they will interpret your kindness as manipulation and your mistakes as proof of your evil.' },
            { type: 'explain', title: 'Exploiting the Bias', content: 'Do not try to change someone\'s mind with facts. Find out what they already believe, and frame your argument so that it aligns with their pre-existing worldview.' },
            { type: 'explain', title: 'The "Search Engine" Mind', content: 'When a target holds a belief, their brain acts like a biased search engine, only looking for data that supports it. To influence them, feed them "Data Nuggets" that confirm their bias but contain your "Hidden Agenda". They will swallow the agenda along with the data because it makes them feel right. You aren\'t arguing; you are providing "Evidence" for their own genius.' },
            { type: 'explain', title: 'Confirmation of Identity', content: 'People are most biased toward beliefs that define their identity ("I am a hard worker," "I am a rebel"). If you anchor your request to their self-identity, they will ignore any logical reason to refuse you. To say "No" to you would be to say "No" to themselves. You are the Architect of their self-consistency.' },
            { type: 'realworld', title: 'Application', content: 'If your boss believes they are a visionary, frame your new project not as your idea, but as the natural evolution of their original vision. They will approve it instantly.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the best way to bypass confirmation bias?', options: [{text: 'Present irrefutable logical facts.', isCorrect: false}, {text: 'Frame your argument to align with their existing beliefs.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l20_eq', domain: 'eq', emoji: '👁', title: 'Vocal Kinesics', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Hidden Audio Tape', content: 'It is not what you say, it is how the acoustic waves hit the listener\'s ear.' },
            { type: 'explain', title: 'Upward Inflection (The Seeker)', content: 'Ending a sentence on a higher pitch implies uncertainty and seeks approval. It destroys authority.' },
            { type: 'explain', title: 'Downward Inflection (The Commander)', content: 'Ending a sentence on a lower pitch implies absolute certainty. It is not a question, it is a statement of fact.' },
            { type: 'explain', title: 'The "Vocal Fry" of Boredom', content: 'A subtle use of vocal fry (a gravelly, low-energy tone) signals that you are unimpressed and have higher-status options. It communicates that the current interaction is a "favor" you are granting. By sounding slightly bored, you force the target to work harder to gain your interest. You are the Architect of the value of the conversation.' },
            { type: 'explain', title: 'The Resonant Hum', content: 'Before a high-stakes interaction, hum at a low frequency to "open" your vocal cords. This ensures your first word is deep, resonant, and occupies the "Power Frequency" of the room. A squeaky first word destroys an hour of prep. The Master prepares the instrument before the performance. You own the air.' },
            { type: 'realworld', title: 'Application', content: 'Record yourself speaking. Notice how often you use upward inflections when stating facts. Practice forcing a downward inflection on the last word of every sentence.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does an upward vocal inflection signal to the listener?', options: [{text: 'Uncertainty and a need for approval.', isCorrect: true}, {text: 'Dominance and certainty.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l21_philosophy', domain: 'philosophy', emoji: '⚡', title: 'The Concept of Amor Fati', duration: '5 min',
        slides: [
            { type: 'intro', title: 'Loving Your Fate', content: 'Do not merely tolerate adversity. Learn to love it.' },
            { type: 'explain', title: 'The Nietzschean Shift', content: 'Amor Fati translates to "Love of one\'s fate." It is the attitude in which you see everything that happens—including suffering and loss—as good or necessary.' },
            { type: 'explain', title: 'The Ultimate Armor', content: 'If you love the obstacles thrown in your path because they make you stronger, your opponent has no weapons left. You cannot traumatize someone who uses trauma as fuel.' },
            { type: 'explain', title: 'The Alchemy of "Bad" Luck', content: 'The Master realizes that "Bad Luck" is just raw material for a new strategy. If a deal fails, it is an opportunity to find a better partner. If a secret is leaked, it is an opportunity to spread a better lie. Amor Fati is the "Sovereign Smile" in the face of disaster. You don\'t just survive the storm; you use the wind to go faster.' },
            { type: 'explain', title: 'The "Amor Fati" Pivot', content: 'When a target tries to hurt you, respond with genuine interest in how the event will improve you. "Thank you for the feedback; this is exactly the friction I needed to refine my M.O." This reaction is so alien to normal human psychology that it will leave your opponent confused and terrified. You are the Architect of your own invulnerability.' },
            { type: 'realworld', title: 'Application', content: 'When disaster strikes today, do not say "Why is this happening to me?" Say "This is exactly what I needed to test my resilience."' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the core principle of Amor Fati?', options: [{text: 'Avoiding pain at all costs.', isCorrect: false}, {text: 'Embracing and loving everything that happens to you, including suffering.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l22_criminal', domain: 'criminal', emoji: '🔍', title: 'The Signature vs The M.O.', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Behavioral Evidence Analysis', content: 'Understanding the difference between what a predator needs to do, and what they want to do.' },
            { type: 'explain', title: 'Modus Operandi (M.O.)', content: 'The M.O. is the method of operation. It is strictly functional. How did they break in? How did they tie the knot? The M.O. evolves and improves over time.' },
            { type: 'explain', title: 'The Signature', content: 'The signature is psychological. It is unnecessary for the completion of the task, but emotionally required for the offender. Posing the body, leaving a specific playing card.' },
            { type: 'explain', title: 'The "Trophy" Impulse', content: 'In high-level profiling, the "Trophy" is a piece of the event that the offender takes with them to relive the experience. This could be a physical object (a souvenir) or a "Mental Trophy" (a specific secret shared). By identifying what your opponent "values" most from their victories, you can map their deepest insecurities. They aren\'t just winning; they are feeding a hunger. You are the Architect of the bait.' },
            { type: 'explain', title: 'M.O. Evolution', content: 'A master\'s M.O. is never static. It is a "Learning Loop". Each interaction provides data on what worked and what failed. The Signature, however, remains static because it is tied to the fixed architecture of the personality. If you see the M.O. changing but the Signature remaining the same, you are dealing with a seasoned professional who is refining their craft. You must out-evolve them. You are the debugger of their method.' },
            { type: 'realworld', title: 'Application', content: 'In business, distinguish between a competitor\'s M.O. (their functional business strategy) and their Signature (their ego-driven need to have their name on the building). Exploit the Signature.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which aspect of an offender\'s behavior evolves and changes over time?', options: [{text: 'The Signature', isCorrect: false}, {text: 'The Modus Operandi (M.O.)', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l23_manipulation', domain: 'manipulation', emoji: '♟️', title: 'Triangulation', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Three-Body Problem', content: 'Triangulation is a manipulation tactic where one person controls the communication between two other people to create conflict or dependency.' },
            { type: 'explain', title: 'The Setup', content: 'Person A tells Person B that Person C said something bad about them. Person B now hates Person C and relies entirely on Person A for "the truth".' },
            { type: 'explain', title: 'Divide and Conquer', content: 'By preventing direct communication between the targets, the manipulator becomes the sole arbiter of reality, breaking alliances that could threaten them.' },
            { type: 'explain', title: 'The "Hero" Role', content: 'In a triangulation, the manipulator often casts themselves as the "Hero" or the "Protector". "C is being very difficult right now, but don\'t worry, I\'m handling it for you." This makes Person B feel grateful and dependent, while simultaneously isolating them from a potential ally. You are creating a "False Dependency" through manufactured conflict. You are the Architect of their isolation.' },
            { type: 'explain', title: 'The Social Proxy', content: 'Triangulation can also be used to deliver "Hard Truths" without taking the blame. "I heard that the board is unhappy with your performance..." (when it\'s actually just you who is unhappy). By attributing the sentiment to an anonymous or powerful third party, you avoid the direct conflict while achieving the same psychological impact. You are the ghost in the machine.' },
            { type: 'realworld', title: 'Application', content: 'If you suspect you are being triangulated, the defense is simple: break the triangle. Go directly to Person C and verify the information. Watch the manipulator panic.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the ultimate goal of triangulation?', options: [{text: 'To foster direct, honest communication.', isCorrect: false}, {text: 'To isolate targets and control the flow of information.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l24_mindset', domain: 'mindset', emoji: '🧊', title: 'Negative Visualization', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Premeditatio Malorum', content: 'The Stoic practice of premeditating the evils that may occur.' },
            { type: 'explain', title: 'Inoculation against Panic', content: 'If you vividly imagine the worst-case scenario happening (losing your job, a relationship ending), you neurologically inoculate yourself against the shock if it actually occurs.' },
            { type: 'explain', title: 'Eradicating Anxiety', content: 'Anxiety thrives in the unknown. By defining the absolute worst outcome and realizing you would still survive it, the anxiety loses its power.' },
            { type: 'explain', title: 'The "Friction" Audit', content: 'Negative Visualization allows you to identify "Friction Points" before they happen. If you imagine your pitch failing, you will realize exactly *why* it might fail (e.g., lack of data on ROI). You can then fix that flaw in the real world before the event occurs. It is "Tactical Pessimism". You are the Architect of the contingency.' },
            { type: 'explain', title: 'Hedonic Adaptation Inversion', content: 'Humans quickly get used to good things (Hedonic Adaptation). Negative Visualization forces you to realize that everything you have could be gone in an instant. This "Artificial Scarcity" increases your gratitude and your "Utility of the Present". You aren\'t just preparing for the bad; you are maximizing the good. You own the moment.' },
            { type: 'realworld', title: 'Application', content: 'Before a high-stakes presentation, spend 5 minutes visualizing it going completely wrong. The projector breaks, people laugh. Realize you would survive. Walk in fearless.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does Negative Visualization help reduce anxiety?', options: [{text: 'By making you depressed.', isCorrect: false}, {text: 'By defining the worst-case scenario and proving to your brain that it is survivable.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l25_iq', domain: 'iq', emoji: '🧠', title: 'First Principles Thinking', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Deconstructing Reality', content: 'Amateurs reason by analogy (doing what has been done before). Masters reason from first principles.' },
            { type: 'explain', title: 'The Breakdown', content: 'Boil a problem down to its absolute, irrefutable fundamental truths. Discard all assumptions, traditions, and "common sense".' },
            { type: 'explain', title: 'The Reconstruction', content: 'Once you have the raw materials (the first principles), build a new solution from scratch. This is how paradigm-shifting innovations are made.' },
            { type: 'explain', title: 'The "Axiom" Filter', content: 'A First Principle is an "Axiom"—a truth that cannot be deduced from any other truth. Most "Experts" reason by analogy, which leads to "Average" results. By identifying the axioms of a system (e.g., the laws of physics, the cost of raw materials), you can spot inefficiencies that others accept as "Common Sense". You are the Architect of the "Unfair Advantage".' },
            { type: 'explain', title: 'Deconstructing the "Unbreakable" Rule', content: 'Most social and business "Rules" are just analogies that have been repeated so often they are mistaken for first principles. "You must have a degree to do X" or "You must wait your turn." The Master deconstructs these rules to see if they are supported by a First Principle. If not, the rule is merely a "Social Convention" for the masses, which you are free to ignore or bypass. You are the Architect of the new logic.' },
            { type: 'realworld', title: 'Application', content: 'Instead of assuming a task must take 5 days because "that is how we\'ve always done it", ask: "What are the physics/absolute requirements of this task?" You will often find a 1-day solution.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does reasoning from First Principles involve?', options: [{text: 'Copying the best practices of your competitors.', isCorrect: false}, {text: 'Breaking a problem down to its fundamental truths and building up from there.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l26_eloquence', domain: 'eloquence', emoji: '✍️', title: 'The Rhetorical Triangle', duration: '12 min',
        slides: [
            { type: 'intro', title: 'The Architecture of Persuasion', content: 'Aristotle identified three pillars of persuasion over 2,300 years ago. Every speech that ever moved a nation, closed a deal, or started a war used this exact structure. It is timeless because it is biological.' },
            { type: 'term', title: 'Ethos (Credibility)', content: 'The audience\'s perception of the speaker\'s character and competence. Without Ethos, nothing you say will be believed. You must establish authority before your argument begins.' },
            { type: 'explain', title: 'Building Ethos', content: 'Ethos is established through: demonstrated knowledge, credentials, shared values with the audience, and vocal certainty. Never begin an argument without first establishing why you are qualified to have this opinion.' },
            { type: 'term', title: 'Pathos (Emotion)', content: 'The emotional resonance of the argument. The single most powerful persuasion tool. Logic informs, but emotion decides. The best logical argument in the world loses to a mediocre emotional story.' },
            { type: 'term', title: 'Logos (Logic)', content: 'The logical structure of the argument. Facts, statistics, and deductive reasoning. Logos alone is almost never enough — but paired with Pathos, it makes the emotional decision feel justified.' },
            { type: 'explain', title: 'The Correct Order', content: 'The correct deployment sequence is: Ethos first (why should they listen to me?), then Pathos (make them feel the problem), then Logos (give them the intellectual justification for the emotional decision they already made).' },
            { type: 'explain', title: 'Ethos: The Mirror of Integrity', content: 'Ethos isn\'t just about you; it\'s about how you "Reflect" the target\'s values. If they value frugality, your Ethos must be built on "Efficiency" and "Resourcefulness". If they value status, your Ethos must be built on "Exclusivity" and "Legacy". You are not just a credible speaker; you are a credible "Version" of them. You are the Architect of the resonance.' },
            { type: 'explain', title: 'The Pathos/Logos Pivot', content: 'A common error is over-relying on Logos (Data). Data is a "Passive" force; it doesn\'t move people. Pathos (Emotion) is an "Active" force. The Master uses Pathos to "Tension" the target\'s desire, and then uses Logos to "Release" that tension toward the desired goal. You are using the target\'s own emotional gravity to pull them toward your logical conclusion. You are the Architect of the slide.' },
            { type: 'quote', quote: '"The fool persuades me with his reasons; the wise man persuades me with my own." — Aristotle' },
            { type: 'realworld', title: 'Application: The Pitch', content: 'Before pitching your next idea, structure it: [Ethos] "I have studied this market for 3 years..." [Pathos] "Imagine if your team never missed a deadline again..." [Logos] "Our system reduces project time by 40% on average."' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'Why must Pathos always come before Logos in a persuasive argument?', options: [{text: 'Because people make decisions emotionally and justify them logically afterwards.', isCorrect: true}, {text: 'Because logic is boring.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's1_l27_philosophy', domain: 'philosophy', emoji: '⚡', title: 'Nietzsche\'s Will to Power', duration: '14 min',
        slides: [
            { type: 'intro', title: 'The Fundamental Drive', content: 'Nietzsche proposed that the primary motivational force in humans is not survival, nor pleasure, nor love — it is the will to power. The relentless drive to grow, dominate, and overcome.' },
            { type: 'term', title: 'Will to Power', content: 'Not merely the desire for political dominance. The deep, biological drive to master one\'s environment, expand one\'s capabilities, and impose one\'s values on the world.' },
            { type: 'explain', title: 'The Slave Morality', content: 'Nietzsche identified two moral systems. Slave Morality was created by the weak to suppress the strong. It rebrands weakness as virtue (humility, meekness) and strength as evil (pride, dominance).' },
            { type: 'explain', title: 'The Master Morality', content: 'Master Morality is the morality of the strong. Good = powerful, noble, beautiful. Bad = weak, cowardly, self-pitying. This is not cruelty — it is honesty about the fundamental drives of superior beings.' },
            { type: 'quote', quote: '"Man must be surpassed. What is great in man is that he is a bridge and not an end." — Friedrich Nietzsche' },
            { type: 'term', title: 'The Übermensch', content: 'The "Overman" — the goal that Nietzsche set for humanity. A being who has created their own values, transcended conventional morality, and continually overcomes themselves.' },
            { type: 'explain', title: 'The ANIMUS Application', content: 'This program is fundamentally Nietzschean. You are not here to be accepted. You are here to become something that ordinary human psychology cannot comprehend or contain.' },
            { type: 'explain', title: 'The "Beyond Good and Evil" Framework', content: 'The Overman does not seek to be "Good" in the eyes of society; they seek to be "Great" in the eyes of history. This requires a ruthless prioritization of one\'s own growth and the courage to discard moral systems that limit that growth. You are not a "Bad" person; you are a "Post-Moral" entity. You are the Architect of your own destiny.' },
            { type: 'realworld', title: 'Application: Self-Surpassing', content: 'Identify one area where you are operating from Slave Morality — where you have convinced yourself your limitation is actually a virtue. Destroy that excuse today.' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'What did Nietzsche identify as the primary drive of human beings?', options: [{text: 'The desire for safety and comfort.', isCorrect: false}, {text: 'The will to power — the drive to grow, overcome, and master.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l28_cultural', domain: 'cultural', emoji: '🎨', title: 'Art as Psychological Intelligence', duration: '13 min',
        slides: [
            { type: 'intro', title: 'Why Hannibal Knows Art', content: 'Hannibal Lecter does not study art because it is pleasant. He studies it because art is a direct transmission of human psychological states across centuries. Art is a data source.' },
            { type: 'explain', title: 'Reading Emotional Architecture', content: 'A painting is a frozen emotional state of the painter. When you develop the ability to read what emotional and psychological pressures produced a work, you gain a template for understanding all human expression.' },
            { type: 'term', title: 'Chiaroscuro', content: 'The technique of using strong contrasts between light and dark to model three-dimensional forms. Used by Caravaggio and Rembrandt. Psychologically, it mirrors the dual nature of the human condition: light and shadow coexist in every person.' },
            { type: 'explain', title: 'Caravaggio\'s Violence', content: 'Caravaggio painted violent biblical scenes with unprecedented realism. His characters look like common criminals because they were — he used street people as models. He understood that the sacred and the profane are one. So did Hannibal.' },
            { type: 'quote', quote: '"Beauty will save the world." — Fyodor Dostoevsky' },
            { type: 'explain', title: 'Cultural Weaponization', content: 'When you walk into any social environment armed with genuine knowledge of art, literature, and music, you can speak the private language of the elite. Doors that remain closed to the uninformed open instantly.' },
            { type: 'explain', title: 'The Aesthetic Shield', content: 'High culture acts as a "Class Shield". People find it difficult to believe that someone who appreciates the nuance of a Bach fugue or the brushwork of a Velázquez could be capable of predatory behavior. Your cultural sophistication creates a "Cognitive Barrier" that prevents others from looking too closely at your M.O. You are the Architect of the elegant mask.' },
            { type: 'realworld', title: 'Application: The Museum Protocol', content: 'Visit one museum per month. Do not read the labels first. Stand in front of a painting for 5 minutes and write down what emotional state you believe produced it. Then read about the artist. Track your accuracy.' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'Why does Hannibal Lecter invest so heavily in cultural knowledge?', options: [{text: 'Because art is beautiful and life should be enjoyed.', isCorrect: false}, {text: 'Because cultural mastery opens elite social circles and signals intelligence and control.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l29_eq', domain: 'eq', emoji: '👁', title: 'Reading Microexpressions', duration: '15 min',
        slides: [
            { type: 'intro', title: 'The Face Betrays Everything', content: 'Paul Ekman\'s landmark research proved that across all cultures, the human face produces 7 universal emotional microexpressions that last between 1/15th and 1/25th of a second. They cannot be suppressed.' },
            { type: 'term', title: 'Microexpression', content: 'An involuntary facial expression that occurs when a person either deliberately or unconsciously conceals a felt emotion. They flash across the face in under 1/5th of a second before being suppressed.' },
            { type: 'explain', title: 'The 7 Universal Expressions', content: 'Happiness, Sadness, Contempt, Disgust, Anger, Fear, Surprise. These are hard-coded into human biology. They appear identically on the face of a Wall Street banker and a tribesman in Papua New Guinea.' },
            { type: 'term', title: 'Contempt', content: 'The single most dangerous microexpression in a relationship or negotiation. It is unilateral — it occurs in only ONE side of the face (a slight one-sided lip pull). It signals a fundamental belief that the other person is beneath you. It predicts relationship failure with 93% accuracy according to Gottman\'s research.' },
            { type: 'explain', title: 'How to See Them', content: 'Microexpressions are too fast to catch consciously in real-time without training. The key is to watch videos of people being interviewed on high-stakes topics (e.g., politicians being asked about scandals) and practice pausing at the exact moments of response.' },
            { type: 'quote', quote: '"The face is a picture of the mind with the eyes as its interpreter." — Marcus Tullius Cicero' },
            { type: 'explain', title: 'The Steepled Question Technique', content: 'To deliberately trigger a microexpression: ask a question that directly threatens their status, finances, or relationships while watching their face at the precise millisecond you finish speaking. The truth flashes before the controlled response can load.' },
            { type: 'explain', title: 'The "Blank Slate" Observation', content: 'To see microexpressions, you must first clear your own face. If you are showing intense emotion, the target will subconsciously "Mirror" you, masking their true state. By maintaining a "Blank Slate" (neutral face), you force the target to generate their own emotional frequency, making their micro-deviations 10x easier to spot. You are the mirror that doesn\'t reflect. You are the Architect of the observation.' },
            { type: 'realworld', title: 'Application: The Practice Protocol', content: 'Watch one political press conference this week with the sound off. Focus only on the face. Write down every time you see a microexpression that contradicts the verbal narrative being performed.' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'Which microexpression predicts relationship failure with 93% accuracy?', options: [{text: 'Sadness', isCorrect: false}, {text: 'Contempt', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's1_l30_iq', domain: 'iq', emoji: '🧠', title: 'Second-Order Thinking', duration: '14 min',
        slides: [
            { type: 'intro', title: 'The Chess Player\'s Mind', content: 'First-order thinking asks: "What will happen?" Second-order thinking asks: "What will happen AFTER what will happen?" Amateurs play the board in front of them. Masters play the board 5 moves ahead.' },
            { type: 'term', title: 'First-Order Thinking', content: 'Asking "And then what?" only once. Seeing the immediate, obvious consequence of an action. This is the cognitive level of 90% of the population.' },
            { type: 'term', title: 'Second-Order Thinking', content: 'Asking "And then what?" repeatedly until you reach the terminal consequence. Tracing the full chain of causality. This is the cognitive level of elite strategists, investors, and psychological architects.' },
            { type: 'explain', title: 'The Cobra Effect', content: 'The British government in colonial India offered a bounty for every dead cobra to reduce the cobra population. The result? Entrepreneurs began breeding cobras to collect the bounty, massively INCREASING the cobra population. First-order thinking created the opposite of the intended outcome.' },
            { type: 'quote', quote: '"It is not enough to think about difficult problems one way. You need to think about them forwards and backwards." — Charlie Munger' },
            { type: 'explain', title: 'The Hannibal Standard', content: 'Hannibal Lecter never acts impulsively. Every interaction is a move in a game that unfolds over months or years. He has already traced every possible chain of consequence before the opening move is made.' },
            { type: 'explain', title: 'Building the Habit', content: 'Take any decision you are currently facing. Write out the first-order outcome. Then ask "And then what?" at least 3 more times, mapping out the cascade. Examine which downstream consequences you had not previously considered.' },
            { type: 'realworld', title: 'Application: The Decision Audit', content: 'Before any significant decision today, spend 10 minutes mapping the second and third-order consequences. Ask: "If this works, what does that make possible? If it fails, what does that make inevitable?"' },
            { type: 'explain', title: 'The Terminal Consequence', content: 'Most people stop thinking at the first hurdle. The Master traces the chain until they reach the "Terminal Consequence"— the point where the effects of the decision finally stabilize or become irreversible. By understanding the terminal state, you can work backward to the present and identify the exact "Pivot Points" where you can most easily influence the outcome. You are the Architect of the timeline.' },
            { type: 'explain', title: 'Strategic Buffer Inversion', content: 'Second-order thinkers realize that "Safety Buffers" often encourage "Risky Behavior" (The Peltzman Effect). For example, adding more safety features to a car can make people drive faster. The Master uses this knowledge to "Invert" buffers—removing safety nets to force extreme focus and performance in their team or their rivals. You are the Architect of the pressure.' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'What is the key question that differentiates second-order thinking from first-order thinking?', options: [{text: '"What should I do?"', isCorrect: false}, {text: '"And then what?" — asked repeatedly until the terminal consequence is reached.', isCorrect: true}] }
            ]}
        ]
    }
];

window.STAGE1_LESSONS = STAGE1_LESSONS;
