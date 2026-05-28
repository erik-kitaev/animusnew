const STAGE5_LESSONS = [
    {
        id: 's5_l1_systems', domain: 'systems', emoji: '⚙️', title: 'Feedback Loops', duration: '9 min',
        slides: [
            { type: 'intro', title: 'The Skeleton of Systems', content: 'Stage 5: The Architect. We begin by analyzing Feedback Loops—the mechanism through which a system regulates itself.' },
            { type: 'explain', title: 'Positive Feedback (Reinforcement)', content: 'A positive loop amplifies change. It creates exponential growth or a "Death Spiral". Examples: compound interest, viral videos, or a panic attack.' },
            { type: 'explain', title: 'Negative Feedback (Balancing)', content: 'A negative loop resists change. It maintains stability and equilibrium. Examples: a thermostat, biological homeostasis, or a market correction.' },
            { type: 'explain', title: 'The Lag Factor', content: 'In complex systems, there is a delay between an action and its feedback. This "Lag" is where most mistakes happen. If you turn up the heat because you feel cold, but the system takes 10 minutes to react, you will likely overshoot and end up too hot. The Architect accounts for lag by making small, incremental adjustments rather than drastic changes.' },
            { type: 'explain', title: 'Weaponized Loops', content: 'To destroy a rival system, identify its balancing negative loops and disable them. Forcing a system into a positive feedback loop (e.g., a "Bank Run" or a "Social Scandal") will cause it to grow out of control until it collapses under its own weight. Control the loop, control the fate.' },
            { type: 'realworld', title: 'Application', content: 'Analyze your habit of procrastination. Is it a positive feedback loop? (Stress > Procrastinate > More Stress > More Procrastination). Break the loop by introducing a balancing negative feedback, like a 5-minute timer.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Which type of feedback loop is responsible for maintaining stability?', options: [{text: 'Positive Feedback Loop', isCorrect: false}, {text: 'Negative Feedback Loop', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l2_power', domain: 'power', emoji: '👑', title: 'The Iron Law of Oligarchy', duration: '8 min',
        slides: [
            { type: 'intro', title: 'The Drift to Power', content: 'Robert Michels observed that all complex organizations, regardless of how democratic they start, eventually become oligarchies.' },
            { type: 'explain', title: 'The Inevitability', content: 'As an organization grows, it requires specialized leaders. These leaders gain access to information and resources that the masses don\'t. Over time, their primary goal shifts from the group\'s mission to maintaining their own power.' },
            { type: 'explain', title: 'The Architect\'s View', content: 'The Architect does not complain about "corrupt systems". They understand that hierarchy is a natural law of complexity. You either control the oligarchy or you are controlled by it.' },
            { type: 'explain', title: 'The Resource Monopoly', content: 'The elite maintain power by monopolizing "Bottleneck Resources"—information, capital, or legal authority. By identifying the bottleneck in your own organization, you can position yourself as the "Gatekeeper". Even without a formal title, the Gatekeeper holds the true power in an oligarchy.' },
            { type: 'explain', title: 'Circulation of Elites', content: 'Oligarchies don\'t die; they just swap leaders. The "Circulation of Elites" theory suggests that when an old elite becomes soft or incompetent, a "Lion" (a bold new leader) or a "Fox" (a cunning manipulator) from the lower ranks will rise to replace them. Position yourself to be the replacement, not the revolutionary.' },
            { type: 'realworld', title: 'Application', content: 'Look at any club or company you belong to. Identify the "Inner Circle". How do they control information? That is the Iron Law in action.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does the Iron Law of Oligarchy suggest about organizations?', options: [{text: 'They always become more democratic over time.', isCorrect: false}, {text: 'They inevitably trend toward being ruled by a small elite group.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l3_game_theory', domain: 'game_theory', emoji: '🎲', title: 'The Prisoner\'s Dilemma', duration: '10 min',
        slides: [
            { type: 'intro', title: 'Strategic Interdependence', content: 'Game theory is the study of mathematical models of strategic interaction between rational agents.' },
            { type: 'explain', title: 'The Dilemma', content: 'Two partners in crime are interrogated. If both stay silent, they get 1 year. If one betrays the other, the betrayer goes free and the silent one gets 10 years. If both betray, both get 5 years.' },
            { type: 'explain', title: 'The Rational Choice', content: 'Individually, it is always rational to betray. But collectively, it is better to cooperate. This explains why trust is rare but highly valuable in systems.' },
            { type: 'explain', title: 'The Iterated Game', content: 'The Prisoner\'s Dilemma changes when you play it multiple times with the same person. Reputation becomes a "Currency". If you betray once, no one will cooperate with you again. The Architect plays the "Infinite Game," where long-term cooperation yields 100x more utility than a single short-term betrayal.' },
            { type: 'explain', title: 'The Sucker\'s Payoff', content: 'If you cooperate while your opponent defects, you receive the "Sucker\'s Payoff"—the worst possible outcome. To prevent this, you must signal "Toughness". Show that you *can* and *will* defect if they do. This "Credible Threat" is the only thing that makes cooperation safe in a predatory environment.' },
            { type: 'realworld', title: 'Application', content: 'In a competitive office, you face this every day. Do you help a colleague or take the credit? Tit-for-Tat (cooperate first, then mirror their last move) is the most effective long-term strategy.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'In a one-time Prisoner\'s Dilemma, what is the "rational" move for an individual?', options: [{text: 'Cooperate', isCorrect: false}, {text: 'Betray (Defect)', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l4_manipulation', domain: 'manipulation', emoji: '🕯️', title: 'The False Consensus Effect', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Mirror Illusion', content: 'We tend to overestimate how much other people agree with us and share our values.' },
            { type: 'explain', title: 'The Manipulation', content: 'To manipulate a group, create the *illusion* that everyone is already in agreement. People are social animals; if they believe "everyone else" thinks X, they will suppress their own doubts to fit in.' },
            { type: 'explain', title: 'Social Proof', content: 'Use phrases like "As we all know..." or "It is widely agreed that...". By assuming the consensus exists, you force the other person to either agree or become the "weird" outlier.' },
            { type: 'explain', title: 'The Pluralistic Ignorance', content: 'This occurs when most members of a group privately reject an idea but publicly support it because they believe (falsely) that everyone else accepts it. The Architect exploits this by being the loudest voice in the room. By manufacturing a "Loud Consensus," you can lead a group of 100 people into a decision that not a single one of them actually likes.' },
            { type: 'explain', title: 'The Echo Chamber Effect', content: 'Manipulate the information flow so the target only hears the "Consensus" from multiple, seemingly independent sources. When three different people tell a target the same lie, the brain stops checking for truth and starts accepting it as "Common Knowledge". This is "Triangulated Consensus".' },
            { type: 'realworld', title: 'Application', content: 'Next time you propose an idea, state it as if it\'s already the majority opinion. "I think we\'re all leaning toward Option A." Watch how few people dare to challenge it.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the "False Consensus Effect"?', options: [{text: 'The tendency to assume others share our beliefs more than they actually do.', isCorrect: true}, {text: 'A law passed by a corrupt government.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l5_systems', domain: 'systems', emoji: '📉', title: 'The Pareto Principle (80/20)', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Law of the Vital Few', content: 'In almost any system, 80% of the results come from 20% of the causes.' },
            { type: 'explain', title: 'Identifying Leverage', content: '80% of your progress comes from 20% of your habits. 80% of a company\'s profit comes from 20% of its customers. The Architect ruthlessly identifies and protects that 20%.' },
            { type: 'explain', title: 'Fractal Pareto', content: 'The principle is fractal. Within the 20% of causes that produce 80% of results, there is a further 20% (4% of the total) that produce 64% of the results. By focusing on this "Vital 4%," the Architect achieves a level of productivity that appears supernatural to the 80% of people who focus on the trivial many.' },
            { type: 'explain', title: 'The Elimination Strategy', content: 'The Pareto Principle isn\'t just about doing more of the 20%; it\'s about ruthlessly eliminating the 80% of effort that only yields 20% of results. This "Negative Productivity"—removing the low-yield friction—is the fastest way to scale any system. Stop doing the things that don\'t matter.' },
            { type: 'explain', title: 'Power Law Distributions', content: 'The 80/20 rule is a specific case of a Power Law. In these distributions, the "Tail" is long but the "Head" is massive. The Architect understands that winners in a power-law system don\'t just win by a little; they win by orders of magnitude. By positioning yourself in the "Head" of the 20%, you capture almost all the value in the entire ecosystem.' },
            { type: 'realworld', title: 'Application', content: 'List your daily tasks. Identify the 2 tasks that actually move the needle. Delegate or delete the rest. Do not spend "Architect" energy on "Laborer" tasks.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the core message of the Pareto Principle?', options: [{text: 'Every effort contributes equally to the outcome.', isCorrect: false}, {text: 'A small portion of causes is responsible for the majority of effects.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l6_power', domain: 'power', emoji: '🎭', title: 'The Spectacle', duration: '9 min',
        slides: [
            { type: 'intro', title: 'Guy Debord\'s Reality', content: 'In the modern world, the image of reality has replaced reality itself. We live in a "Society of the Spectacle".' },
            { type: 'explain', title: 'Appearance is Power', content: 'It doesn\'t matter if you are competent; it matters if you *look* competent. The spectacle is the curated version of yourself you present to the world.' },
            { type: 'explain', title: 'The Architect\'s Masquerade', content: 'The Architect uses the spectacle as a shield. Let them focus on the image while you work in the shadows. Control the narrative, control the room.' },
            { type: 'explain', title: 'The Commodity of Attention', content: 'In the spectacle, attention is the only real currency. If you aren\'t being watched, you don\'t exist. But the Architect realizes that being "Watched" is a vulnerability. We choose when to enter the spectacle to achieve a goal, and when to vanish to maintain our sovereignty.' },
            { type: 'explain', title: 'Manufacturing the Image', content: 'The "Image" is a constructed reality designed to trigger a specific response in the observer. Whether it is the image of a "Genius," a "Victim," or a "Strongman," the Architect builds these images with clinical precision to manipulate the social landscape. You are the director; the world is your audience.' },
            { type: 'realworld', title: 'Application', content: 'Analyze your social media or LinkedIn profile. Is it a reflection of reality, or a carefully constructed spectacle? Make sure it serves your long-term goals.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is "The Spectacle" according to Debord?', options: [{text: 'A giant circus performance.', isCorrect: false}, {text: 'A social relationship mediated by images, where appearances override substance.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l7_game_theory', domain: 'game_theory', emoji: '⚔️', title: 'Zero-Sum vs Win-Win', duration: '8 min',
        slides: [
            { type: 'intro', title: 'The Calculus of Conflict', content: 'A Zero-Sum game is one where one person\'s gain is exactly equal to another person\'s loss.' },
            { type: 'explain', title: 'The Scarcity Trap', content: 'Most people view the world as a Zero-Sum game (money, status, love). This leads to envy and hostility. The Architect looks for "Non-Zero-Sum" opportunities where cooperation grows the total pool.' },
            { type: 'explain', title: 'Strategic Framing', content: 'If you want someone to cooperate, frame the situation as a Win-Win. If you want them to fail, force them into a Zero-Sum competition they cannot win.' },
            { type: 'explain', title: 'The Illusion of Scarcity', content: 'Zero-Sum games are powered by the "Illusion of Scarcity". If people believe there is only one slice of pie, they will fight to the death for it. If the Architect can convince them the pie is infinite (Win-Win), they will cooperate. We use this to manufacture peace when it serves us, and war when it doesn\'t.' },
            { type: 'explain', title: 'Expanding the Game', content: 'When trapped in a Zero-Sum game, the Architect "Expands the Board". We introduce new variables (status, future favors, secondary markets) that turn a competitive interaction into a cooperative one. By changing the dimensions of the game, we ensure we are the only ones playing with the full rulebook.' },
            { type: 'realworld', title: 'Application', content: 'In your next negotiation, find the one thing the other party values that costs you nothing. That is the bridge to a Win-Win outcome.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What defines a Zero-Sum game?', options: [{text: 'One person\'s gain is balanced by another\'s loss.', isCorrect: true}, {text: 'Both parties can win simultaneously.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l8_iq', domain: 'iq', emoji: '🧩', title: 'Inversion Thinking', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Flip the Problem', content: 'Charlie Munger famously said: "Invert, always invert." To solve a hard problem, look at it backward.' },
            { type: 'explain', title: 'Avoidance of Stupidity', content: 'Instead of asking "How do I become successful?", ask "What would make me a total failure?". Then, avoid those things. It is easier to avoid stupidity than to seek brilliance.' },
            { type: 'explain', title: 'The Pre-Mortem', content: 'Before launching a project, assume it has already failed. Ask: "What killed it?". By identifying the causes of future death today, you can build a more robust architecture. Inversion is the ultimate "Immunization" for your strategies.' },
            { type: 'explain', title: 'Dismantling assumptions', content: 'Inversion forces you to dismantle your "Success Assumptions". We often assume a plan will work because of X. Inversion asks: "If X is false, how do we survive?". This "Negative Stress-Testing" ensures that your architecture is not dependent on luck or favorable conditions.' },
            { type: 'explain', title: 'Backward Mapping', content: 'Start at the end—the successful completion of your mission—and work backward step-by-step to the present moment. Each step must be a necessary and sufficient condition for the next. If you find a step that relies on "Hope," the architecture is flawed. Inversion reveals the missing links.' },
            { type: 'realworld', title: 'Application', content: 'Goal: Have a great relationship. Inversion: What would definitely ruin my relationship? (Lying, neglect, anger). Avoid those, and the relationship will flourish by default.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is Inversion Thinking?', options: [{text: 'Thinking of the opposite of your goal to identify things to avoid.', isCorrect: true}, {text: 'Thinking about the same thing twice.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l9_manipulation', domain: 'manipulation', emoji: '🔭', title: 'The Spotlight Effect', duration: '6 min',
        slides: [
            { type: 'intro', title: 'The Ego Illusion', content: 'We believe people are noticing us much more than they actually are.' },
            { type: 'explain', title: 'The Architect\'s Invisibility', content: 'Use the Spotlight Effect to your advantage. Because everyone is focused on themselves, you can move, observe, and influence without being detected.' },
            { type: 'explain', title: 'Reducing Social Anxiety', content: 'Realize that your mistakes are rarely remembered. This freedom allows you to take bolder risks and perform "social experiments" with zero consequence.' },
            { type: 'explain', title: 'The Ego-Centric Bias', content: 'We are the center of our own universe, so we assume we are the center of everyone else\'s. The Architect realizes this is a biological bug. By systematically de-prioritizing our own "Visibility," we gain the ability to watch others without being watched back. We become the "Immune System" of the organization—present but unnoticed.' },
            { type: 'explain', title: 'Weaponized spotlight', content: 'To distract a rival, shine a spotlight on their smallest mistake. Because of the Spotlight Effect, they will become hyper-fixated on that one error, spending all their energy trying to fix the "Image" while you dismantle their "Base". Manipulation is often just the redirection of a target\'s own ego.' },
            { type: 'realworld', title: 'Application', content: 'Next time you feel embarrassed, remember: 99% of the people in the room are thinking about their own hair, their own debt, or their own lunch. You are invisible.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the "Spotlight Effect"?', options: [{text: 'The tendency to overestimate how much others notice our appearance or actions.', isCorrect: true}, {text: 'A lighting technique in theater.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l10_power', domain: 'power', emoji: '🏗️', title: 'Base vs Superstructure', duration: '9 min',
        slides: [
            { type: 'intro', title: 'Marxist Systems', content: 'The "Base" (economy, resources) determines the "Superstructure" (culture, laws, religion, art).' },
            { type: 'explain', title: 'The Root of Influence', content: 'If you want to change someone\'s mind (Superstructure), you must first change their material incentives (Base). Don\'t argue about morals; argue about their paycheck.' },
            { type: 'explain', title: 'Systemic Control', content: 'The Architect focuses on controlling the "Base". If you control the resources, you don\'t need to win arguments; reality will win them for you.' },
            { type: 'explain', title: 'The Determinism of Incentives', content: '"Show me the incentive, and I will show you the outcome." The Base is the engine of incentive. If the Superstructure (laws) says "Be honest" but the Base (paycheck) says "Lie to survive," people will lie every time. The Architect does not try to change hearts; they change the incentive structure.' },
            { type: 'explain', title: 'The Illusion of Ideology', content: 'Ideology is the "Mist" created by the Base. Most people think they act based on values (Superstructure), but their values are usually just justifications for their material interests (Base). By identifying a person\'s material base, you can predict their "Moral" stance with 99% accuracy.' },
            { type: 'realworld', title: 'Application', content: 'In an office conflict, look for the underlying "Base" issue. Is it really about a rude email, or is it about who gets the corner office? Fix the resource, fix the person.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'In this model, what determines the culture and laws of a society?', options: [{text: 'The material/economic base.', isCorrect: true}, {text: 'The strength of the military.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l11_game_theory', domain: 'game_theory', emoji: '📶', title: 'Signaling Theory', duration: '8 min',
        slides: [
            { type: 'intro', title: 'Communication of Quality', content: 'How do you prove you are high-quality without saying it? You "Signal".' },
            { type: 'explain', title: 'Costly Signaling', content: 'A signal is only credible if it is expensive to fake. A college degree is a signal of conscientiousness. A luxury watch is a signal of wealth. The cost proves the truth.' },
            { type: 'explain', title: 'The Architect\'s Wardrobe', content: 'Identify the signals that carry weight in your target environment. Dress, speak, and act in ways that are difficult to mimic by those below your level.' },
            { type: 'explain', title: 'The Handicapping Principle', content: 'In nature, a peacock\'s tail is a "Handicap"—it makes the bird more vulnerable to predators. But it signals to mates that the bird is so strong it can survive *despite* the handicap. In the corporate world, "The CEO who wears a T-shirt" is a costly signal of extreme power—they are so indispensable they don\'t need to follow the dress code.' },
            { type: 'explain', title: 'Signal Noise Ratio', content: 'If everyone is signaling the same thing, the signal becomes "Noise". To stand out, the Architect uses "Counter-Signaling"—the intentional avoidance of common status symbols. By appearing humble or simple in a room full of flash, you signal a level of wealth and power that doesn\'t need to be proven. You become the enigma.' },
            { type: 'realworld', title: 'Application', content: 'In an interview, don\'t say "I work hard." Instead, mention a specific, complex project you finished over a weekend. That is a costly signal of work ethic.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What makes a signal credible in signaling theory?', options: [{text: 'If it is expensive or difficult to fake.', isCorrect: true}, {text: 'If it is loud and frequent.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l12_systems', domain: 'systems', emoji: '⚖️', title: 'Tragedy of the Commons', duration: '9 min',
        slides: [
            { type: 'intro', title: 'The Collective Failure', content: 'When individuals act in their own self-interest, they can deplete a shared resource, hurting everyone in the long run.' },
            { type: 'explain', title: 'The Mechanism', content: 'If every farmer puts one extra cow on the shared pasture, the pasture dies. Everyone thought: "One more cow won\'t hurt." This is the tragedy.' },
            { type: 'explain', title: 'Systemic Solutions', content: 'The Architect prevents this by introducing "Private Property" (boundaries) or "Regulation" (enforcement). Systems without boundaries always collapse.' },
            { type: 'explain', title: 'The Logic of the Extra Cow', content: 'The benefit of adding one extra cow goes 100% to the individual farmer, while the cost (the dying pasture) is shared by 100% of the group. This "Asymmetry of Benefit" makes the tragedy inevitable in any system without strong policing. The Architect never trusts in "Good Will"; we trust only in "Incentive Alignment".' },
            { type: 'explain', title: 'Social Loafing', content: 'In a group project, "Effort" is the common resource. If no one is individually accountable, everyone will put in slightly less effort, assuming others will pick up the slack. The result is a mediocre outcome. To fix this, the Architect "Segments the Commons"—making every individual\'s contribution visible and measurable.' },
            { type: 'realworld', title: 'Application', content: 'A "messy kitchen" in a shared office is a tragedy of the commons. Fix it by assigning specific responsibility or closing the resource until it is respected.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What causes the "Tragedy of the Commons"?', options: [{text: 'A lack of shared resources.', isCorrect: false}, {text: 'Individuals overusing a shared resource for short-term gain.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l13_power', domain: 'power', emoji: '🧱', title: 'Institutional Inertia', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Ghost in the Machine', content: 'Large organizations have a natural resistance to change. They move like glaciers.' },
            { type: 'explain', title: 'The Preservation Instinct', content: 'An institution\'s primary goal is to exist tomorrow. Change is seen as a threat to that existence. This is why "common sense" ideas often die in committees.' },
            { type: 'explain', title: 'Bypassing Inertia', content: 'Don\'t try to turn the glacier. Build a smaller, faster system next to it. Or, use a crisis to "melt" the resistance. The Architect knows that logic rarely beats inertia; only heat does.' },
            { type: 'explain', title: 'The Sunk Cost of Processes', content: 'Institutions keep bad processes because they have already invested millions in them. This is "Process Inertia". The Architect ruthlessly audits these processes and identifies the "Zombie Systems" that are consuming resources without providing utility. Killing a zombie system requires a "Clean Break"—a sudden, total replacement that prevents the old system from dragging the new one down.' },
            { type: 'explain', title: 'Regulatory Capture', content: 'Inertia is often enforced by "Gatekeepers" who benefit from the status quo. By capturing the regulatory or administrative heart of an institution, these individuals ensure that change is impossible. To move the institution, you must first displace the gatekeepers or align your change with their personal interests. Power is the only lubricant for inertia.' },
            { type: 'realworld', title: 'Application', content: 'In a slow company, start a "Pilot Program" instead of asking for a company-wide change. Prove success in the small scale first.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is Institutional Inertia?', options: [{text: 'The tendency of organizations to resist change and maintain the status quo.', isCorrect: true}, {text: 'A physics term for gravity.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l14_iq', domain: 'iq', emoji: '🕯️', title: 'The Hanlon\'s Razor', duration: '6 min',
        slides: [
            { type: 'intro', title: 'Stupidity vs Malice', content: '"Never attribute to malice that which is adequately explained by stupidity."' },
            { type: 'explain', title: 'Emotional Efficiency', content: 'If you assume people are plotting against you, you become paranoid and defensive. If you assume they are just incompetent, you remain calm and can easily outmaneuver them.' },
            { type: 'explain', title: 'The Egocentric Anchor', content: 'We assume people care enough about us to hate us. Hanlon\'s Razor forces us to realize that most people are too busy with their own chaos to plot yours. Their "Betrayal" is usually just them being overwhelmed, disorganized, or stupid. By accepting this, you remove the emotional hook they have in your mind.' },
            { type: 'explain', title: 'Strategic Underestimation', content: 'Letting people think their failure is due to stupidity rather than malice is a tactical choice. It lowers their guard. If they think you see them as "Harmlessly Incompetent," they won\'t realize you are building a counter-architecture that relies on their predictable errors. Stupidity is a resource to be harvested.' },
            { type: 'explain', title: 'The Feedback Buffer', content: 'Hanlon\'s Razor acts as a psychological buffer. When a system fails, the Architect doesn\'t look for a "Villain" to punish; they look for a "Bug" to fix. By removing the ego-driven need for retribution, you can focus 100% of your energy on systemic optimization. Malice is personal; stupidity is structural.' },
            { type: 'realworld', title: 'Application', content: 'A friend didn\'t text you back. Malice: "They hate me." Hanlon\'s Razor: "They are disorganized and forgot." The second explanation is more likely and keeps your ego intact.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does Hanlon\'s Razor suggest?', options: [{text: 'Assume people have bad intentions.', isCorrect: false}, {text: 'Assume incompetence before assuming bad intentions.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l15_manipulation', domain: 'manipulation', emoji: '🏹', title: 'The Door-in-the-Face', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Contrast Principle', content: 'A technique where you ask for a massive, ridiculous favor first, then "settle" for what you actually wanted.' },
            { type: 'explain', title: 'Reciprocal Concession', content: 'When you "back down" from your first request, the other person feels a psychological need to concede as well. They feel they have "won" the negotiation, but you got exactly what you planned.' },
            { type: 'explain', title: 'The Guilt Trigger', content: 'By making a large request that the target *must* refuse, you trigger a micro-state of guilt. The second, smaller request acts as a "Social Exit"—a way for the target to resolve that guilt and feel like a "Good Person" again. You are manipulating their need for social consistency.' },
            { type: 'explain', title: 'The Perception of Compromise', content: 'People love to feel they have negotiated a "Win". The massive first request defines the geography of the deal. The second request feels like a massive concession on your part. In reality, you haven\'t conceded anything; you have simply moved from your "Anchor" to your "Target". The target feels powerful while being controlled.' },
            { type: 'explain', title: 'The Concession Anchor', content: 'The first request must be large enough to be rejected, but not so insane that it breaks the relationship. It sets the "Upper Bound" of possibility. By "Compromising" down to your true goal, you make the true goal seem like a generous gift. Manipulation is the management of expectations.' },
            { type: 'realworld', title: 'Application', content: 'Ask for a $10,000 budget. When they say no, say: "Okay, I understand. Could we at least do $2,000 for the essentials?" They are much more likely to say yes than if you had asked for $2,000 first.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does the Door-in-the-Face technique work?', options: [{text: 'By asking for a small favor first.', isCorrect: false}, {text: 'By asking for a large, likely-to-be-rejected favor first, followed by a smaller one.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l16_criminal', domain: 'criminal', emoji: '🔪', title: 'The Code of Harry', duration: '10 min',
        slides: [
            { type: 'intro', title: 'The Architect\'s Guardrails', content: 'Stage 5: The Dexter Level. We arrive at The Code—a set of rules designed to channel the predator\'s utility while ensuring survival.' },
            { type: 'explain', title: 'Rule #1: Don\'t Get Caught', content: 'Survival is the primary objective. If you are caught, your utility ends. This requires absolute discipline, meticulous planning, and zero ego.' },
            { type: 'explain', title: 'Rule #2: Never Target the Innocent', content: 'The Code is a selective filter. By targeting only those who deserve it, the predator maintains a sense of "Justice" that prevents them from devolving into a chaotic monster.' },
            { type: 'explain', title: 'The Clinical Detachment', content: 'The Code requires the predator to view their actions as "Surgery," not "Violence". You are removing a malignant element from the system. This detachment prevents emotional "Heat" (anger, pleasure, or guilt) from clouding your judgment. A hot predator gets caught; a cold Architect survives.' },
            { type: 'explain', title: 'The Vetting Process', content: 'Before any action, the target must be "Vetted" against the Code. Is there absolute proof of their "Deserving"? If there is a 1% doubt, the hunt is aborted. This meticulous vetting is the only thing that separates the Architect from the common criminal. Reliability is the highest virtue of the predator.' },
            { type: 'realworld', title: 'Application', content: 'Define your own "Work Code". What are your non-negotiables? What lines will you NEVER cross, even if it leads to an easier win? A predator without a code is just a liability.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the primary purpose of "The Code"?', options: [{text: 'To make the predator feel good about themselves.', isCorrect: false}, {text: 'To ensure survival and maintain a structured utility.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l17_criminal', domain: 'criminal', emoji: '🔍', title: 'Bloodstain Pattern Analysis (BPA)', duration: '12 min',
        slides: [
            { type: 'intro', title: 'The Geometry of Death', content: 'Blood does not lie. BPA is the study of the size, shape, and distribution of bloodstains to reconstruct the mechanics of an event.' },
            { type: 'explain', title: 'Impact Spatter', content: 'The size of the droplets indicates the velocity of the impact. Low velocity (drops falling) vs High velocity (gunshot or machinery).' },
            { type: 'explain', title: 'The Stringing Technique', content: 'By tracing the path of multiple droplets back to their source, investigators find the "Area of Convergence"—the exact 3D point where the impact occurred.' },
            { type: 'explain', title: 'Surface Tension and Viscosity', content: 'Blood is more viscous than water and has high surface tension. This causes it to form perfect spheres in the air and maintain its shape on a surface. By analyzing the "Scalloping" or "Spines" around a drop, investigators can determine the exact angle and direction of travel. Physics is the ultimate witness.' },
            { type: 'explain', title: 'Void Patterns', content: 'A "Void" is an absence of blood in an otherwise continuous spatter. It indicates that an object (or person) was between the source and the surface during the event. By analyzing the shape of the void, the Architect can identify the "Shadow" of the missing piece of the puzzle. What *isn\'t* there tells you what *was*.' },
            { type: 'realworld', title: 'Application', content: 'In any conflict, look for the "Splatter". What was the initial point of impact? Don\'t focus on the current mess; focus on where the first "drop" hit the floor.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What can investigators determine using the "Stringing Technique"?', options: [{text: 'The exact 3D point of origin of a blood spatter event.', isCorrect: true}, {text: 'The identity of the offender.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l18_systems', domain: 'systems', emoji: '🕸️', title: 'The Lindy Effect (Advanced)', duration: '8 min',
        slides: [
            { type: 'intro', title: 'Antifragile Systems', content: 'Nassim Taleb expanded the Lindy Effect: The longer a system has survived, the more robust it is against unexpected "Black Swan" events.' },
            { type: 'explain', title: 'Via Negativa', content: 'The Architect improves a system not by adding features, but by removing vulnerabilities. Strip away everything that isn\'t "Lindy" (time-tested).' },
            { type: 'explain', title: 'The Test of Time', content: 'Lindy systems have survived because they have been "Stress-Tested" by thousands of years of human chaos. A 2,000-year-old idea (like the Golden Rule) has survived the collapse of empires, religious wars, and technological revolutions. Its survival is the proof of its utility. The Architect never trades a Lindy principle for a modern trend.' },
            { type: 'explain', title: 'Skin in the Game', content: 'Lindy systems only survive if the decision-makers have "Skin in the Game"—they suffer the consequences of their mistakes. Modern, fragile systems are often run by bureaucrats who are insulated from the results of their actions. To build a Lindy system, ensure that the "Feedback Loop" between action and consequence is direct and inescapable.' },
            { type: 'explain', title: 'The Convexity of Time', content: 'Lindy systems have "Convex" responses to time—they gain more from staying alive than they lose from random shocks. The Architect seeks "Convexity" by building systems that have limited downside but unlimited upside over long durations. We don\'t predict the future; we build for it.' },
            { type: 'realworld', title: 'Application', content: 'Look at your tech stack or your lifestyle. How much of it is "Lindy"? If 90% is less than 5 years old, you are fragile. Incorporate 2,000-year-old habits to build an unbreakable base.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does "Via Negativa" improve a system?', options: [{text: 'By adding more security layers.', isCorrect: false}, {text: 'By removing unnecessary complexity and fragile parts.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l19_manipulation', domain: 'manipulation', emoji: '🎭', title: 'The "Gray Man" Theory', duration: '9 min',
        slides: [
            { type: 'intro', title: 'Absolute Invisibility', content: 'To be a Gray Man is to have a presence that is so mundane that it is literally filtered out by the human brain.' },
            { type: 'explain', title: 'The Baseline of Average', content: 'Do not be too handsome, too ugly, too tall, or too well-dressed. Wear "Urban Camouflage"—generic, non-branded clothing that fits the local environment perfectly.' },
            { type: 'explain', title: 'Filtering Attention', content: 'The goal is to be a 5/10 in every category. When someone is asked to describe you, they should struggle to remember a single distinguishing feature.' },
            { type: 'explain', title: 'The Contextual Chameleon', content: 'A Gray Man in a financial district wears a generic suit; a Gray Man in a construction zone wears a high-vis vest and carries a clipboard. The goal is to match the "Local Baseline" so perfectly that you become part of the background. Any deviation—too much style or too much sloppiness—is a "Signal" that draws the eye. The Architect is the absence of signal.' },
            { type: 'explain', title: 'Managing Non-Verbal Noise', content: 'Your walk, your posture, and your eye contact must be "Baseline Neutral". Avoid the "Power Walk" of the executive or the "Hunched Gait" of the victim. Move with the average speed and purpose of the crowd. Look at everything but focus on nothing. By reducing your "Visual Noise," you bypass the brain\'s movement-detection algorithms.' },
            { type: 'realworld', title: 'Application', content: 'Practice being a Gray Man in a coffee shop. Sit for an hour. Can you leave without a single person making eye contact or remembering you were there? Master the art of the "Ghost".' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the core objective of a "Gray Man"?', options: [{text: 'To be completely unremarkable and invisible in a crowd.', isCorrect: true}, {text: 'To be the most stylish person in the room.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l20_iq', domain: 'iq', emoji: '🧠', title: 'The Giffen Good', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Paradoxical Demand', content: 'Normally, as price goes up, demand goes down. A Giffen Good is a rare exception where as price goes up, demand also goes up.' },
            { type: 'explain', title: 'The Psychology of Scarcity', content: 'When a staple food (like bread) becomes expensive, poor people spend less on meat and buy MORE bread to survive. This creates a trap.' },
            { type: 'explain', title: 'Veblen Goods vs. Giffen Goods', content: 'A Veblen Good is a luxury item (like a Ferrari) where high price increases demand due to "Status Signaling". A Giffen Good is a necessity where high price increases demand due to "Budget Desperation". The Architect identifies which "Goods" in a market are Veblen and which are Giffen, and adjusts their strategy to exploit the specific psychological driver.' },
            { type: 'explain', title: 'Weaponized Giffen Logic', content: 'If you can control a necessary resource and slowly increase its price, you can force your rivals into a "Giffen Trap"—they will spend more and more of their limited resources on your product just to survive, leaving them with zero capital to innovate or fight back. You aren\'t just selling; you are draining their capability.' },
            { type: 'explain', title: 'The Substitution Failure', content: 'A Giffen Good occurs when there are no close substitutes available. The Architect creates "Monopoly Traps" by eliminating or acquiring all substitutes for a vital resource. Once the target has no other choice, their behavior becomes mathematically predictable and completely exploitable. Invisibility is having no alternatives.' },
            { type: 'realworld', title: 'Application', content: 'In your career, become a "Giffen Good". When the "price" of hiring you goes up, the demand for you should increase because your rarity and value are signaled by your cost.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What happens to the demand for a Giffen Good when its price increases?', options: [{text: 'The demand increases.', isCorrect: true}, {text: 'The demand decreases.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l21_power', domain: 'power', emoji: '🏗️', title: 'Machiavellian Virtue (Virtù)', duration: '10 min',
        slides: [
            { type: 'intro', title: 'The Quality of a Prince', content: 'For Machiavelli, "Virtù" was not moral goodness; it was the ability, energy, and ruthlessness needed to achieve a goal.' },
            { type: 'explain', title: 'Flexibility of Soul', content: 'A leader must be "ready to shift as the winds of fortune and the varying circumstances of life may dictate". You must be able to be "good" when possible, but "evil" when necessary.' },
            { type: 'explain', title: 'The Lion and the Fox', content: 'Machiavelli taught that a Prince must imitate the Lion (to frighten the wolves) and the Fox (to recognize the traps). Power without cunning is blunt and fragile; cunning without power is ineffective. The Architect balances both, knowing when to use the "Raw Force" of the Lion and the "Subtle Manipulation" of the Fox.' },
            { type: 'explain', title: 'Cruelty Well-Used', content: 'Machiavelli argued that "Cruelty Well-Used" is done all at once to secure power, while "Benefits" should be conferred little by little so they are tasted better. By delivering the "Hard Blow" early and then providing a "Slow Stream of Rewards," you establish a state of stability and gratitude. This is the "Virtù" of systemic management.' },
            { type: 'explain', title: 'Managing Fortune (Fortuna)', content: 'Virtù is the only defense against "Fortuna"—the unpredictable chaos of life. Machiavelli famously compared Fortuna to a violent river that can be contained by dikes and dams built during times of peace. The Architect uses Virtù to build the "Dams" of resource and power so that when the storm comes, the system remains unshaken.' },
            { type: 'realworld', title: 'Application', content: 'Are you too "nice" to be effective? The Architect knows that "Niceness" is a social tool, not a character trait. Use it when it serves the mission, discard it when it becomes a liability.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What did Machiavelli mean by "Virtù"?', options: [{text: 'Being a kind and gentle person.', isCorrect: false}, {text: 'The skill, strength, and ruthlessness required to maintain power.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l22_criminal', domain: 'criminal', emoji: '🕵️', title: 'Covering the Trail', duration: '11 min',
        slides: [
            { type: 'intro', title: 'Post-Event Cleanliness', content: 'The hunt is only half the work. The other half is ensuring the hunt never existed.' },
            { type: 'explain', title: 'The Digital Ghost', content: 'Wipe all metadata. Use ephemeral communication. The Architect never leaves a "Breadcrumb" that can be traced back through time.' },
            { type: 'explain', title: 'Biological Erasure', content: 'Bleach, extreme heat, and specialized enzymes. We study the chemistry of destruction to ensure the "M.O." leaves zero "Signature".' },
            { type: 'explain', title: 'The Clean Exit', content: 'A clean exit is one where the system never even realizes an event occurred. This requires the Architect to "Reset the Baseline" after the hunt. If a file was accessed, the "Last Modified" date must be restored. If a room was entered, every object must be returned to its exact millimeter of origin. Perfection is not an aspiration; it is a survival requirement.' },
            { type: 'explain', title: 'Metadata Poisoning', content: 'Don\'t just delete data; replace it with "Poisoned Metadata"—fake trails that lead to a dead end or a false suspect. By providing a plausible but incorrect explanation for a "Glitch," you satisfy the system\'s need for an answer, preventing a deeper investigation. The Architect controls the search by defining the wrong map.' },
            { type: 'realworld', title: 'Application', content: 'Check your own digital trail. How much data is "leaking" about you right now? Close the leaks. Be a ghost.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why is covering the trail as important as the event itself?', options: [{text: 'Because it prevents the "Chain of Evidence" from ever forming.', isCorrect: true}, {text: 'To save space on your hard drive.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l23_game_theory', domain: 'game_theory', emoji: '📡', title: 'The Nash Equilibrium', duration: '9 min',
        slides: [
            { type: 'intro', title: 'The Stable State', content: 'A Nash Equilibrium is a situation where no player can gain anything by changing only their own strategy.' },
            { type: 'explain', title: 'The Cold War Example', content: 'Both sides have nukes. If one side disarms, they lose. If both stay armed, they have a "Tense Peace". No one moves because moving first is suicide.' },
            { type: 'explain', title: 'The Status Quo Trap', content: 'Systems often stay in a "Sub-Optimal Nash Equilibrium" where everyone is miserable, but no one can change their behavior without individual ruin. This is the "Status Quo Trap". The Architect identifies these traps and either exploits them for stability or uses a "Shock to the System" (external crisis) to force the players into a new, more favorable equilibrium.' },
            { type: 'explain', title: 'Multi-Player Equilibrium', content: 'In complex systems with many players, multiple Nash Equilibria can exist. The Architect\'s goal is to lead the system toward the equilibrium that serves their grand strategy. This is done by "Pre-committing" to a strategy that forces the other players to adapt to your move. You don\'t wait for the equilibrium; you define it.' },
            { type: 'explain', title: 'The Threat of Disruption', content: 'To break an unfavorable Nash Equilibrium, you must introduce a "Credible Disruption"—a move that makes the current stable state more painful than the transition to a new one. This often requires the Architect to take a temporary loss to signal that the old game is over. Once the players realize the rules have changed, they will scramble for the new Equilibrium.' },
            { type: 'realworld', title: 'Application', content: 'Identify the Nash Equilibrium in your office. Why does no one speak up about the bad boss? Because the first one to speak up gets fired. You must break the equilibrium by coordinating a group move.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is a Nash Equilibrium?', options: [{text: 'A state where no player can improve their outcome by changing their strategy unilaterally.', isCorrect: true}, {text: 'A perfectly fair and equal distribution of wealth.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l24_manipulation', domain: 'manipulation', emoji: '⚓', title: 'The "Low-Ball" Technique', duration: '7 min',
        slides: [
            { type: 'intro', title: 'Commitment and Consistency', content: 'Get someone to agree to a very attractive low price/offer, then change the terms once they are psychologically committed.' },
            { type: 'explain', title: 'The Sunk Psychology', content: 'Once a person says "Yes", they build a "Mental Home" for that decision. Even when the price goes up (hidden fees, "manager didn\'t approve"), they will often proceed just to avoid the pain of backing out.' },
            { type: 'explain', title: 'The Momentum of Agreement', content: 'Low-balling exploits the "Momentum of Agreement". Once the target has mentally "Owned" the product or result, their brain stops evaluating the cost and starts justifying the purchase. They will overlook massive red flags just to maintain the internal narrative that they made a "Good Deal". You are selling the narrative, not the product.' },
            { type: 'explain', title: 'Closing the Trap', content: 'The Low-Ball must be followed by a "Social High-Pressure" move. "I already told my boss you were on board," or "We already started the paperwork." This makes the target feel that backing out is not just a financial choice, but a social betrayal. They would rather pay more than be "The Person who flaked".' },
            { type: 'explain', title: 'The Illusion of Personal Choice', content: 'Throughout the Low-Ball process, the Architect ensures the target feels they are in control. "It\'s your decision, but we already have the team waiting." By framing the trap as a choice, you prevent the "Resistance" that comes with being forced. A target who "Chooses" to be exploited is 10x more loyal than one who is coerced.' },
            { type: 'realworld', title: 'Application', content: 'Watch for "Low-Ball" offers in retail or subscriptions. The "First Month Free" is an anchor designed to make you say "Yes" once, so you stay forever.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'How does the Low-Ball technique exploit human psychology?', options: [{text: 'By confusing the person with complex math.', isCorrect: false}, {text: 'By using the principle of Commitment—once they say yes, they are likely to stick to the decision even if the terms worsen.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l25_iq', domain: 'iq', emoji: '🧩', title: 'Bayesian Updating', duration: '10 min',
        slides: [
            { type: 'intro', title: 'The Probability Mind', content: 'The Architect does not deal in "Certainty"; we deal in "Probabilities" that are constantly updated with new data.' },
            { type: 'explain', title: 'The Formula', content: 'Prior Belief + New Evidence = Updated Belief. If you think a colleague is loyal (Prior), and they leak a secret (Evidence), your Updated Belief must drop immediately.' },
            { type: 'explain', title: 'Base Rate Integration', content: 'Bayesian updating requires you to start with the "Base Rate" (Stage 4). If the base rate of success for a startup is 10%, your "Prior" belief in your own startup should be 10%. Every win (new funding, good hire) should only increase that probability slightly. The Architect never jumps to "100% Certainty" because 100% is a mathematical impossibility in a chaotic world.' },
            { type: 'explain', title: 'Filtering Signal from Noise', content: 'Not all "Evidence" is created equal. The Architect uses "Likelihood Ratios" to determine how much a piece of data should move their belief. Is this evidence more likely to happen if my theory is TRUE, or if it is FALSE? If it\'s equally likely (e.g., a rival being "Nice"), the evidence is noise and should be ignored. Only update for the Signal.' },
            { type: 'explain', title: 'The Confidence Interval', content: 'Every Bayesian belief has a "Confidence Interval"—a measure of how sure we are of our probability. If we have 1,000 data points, our interval is tight. If we have 2, our interval is wide. The Architect never acts on a 90% probability with a wide interval. We wait for the "Weight of Evidence" before committing the Base.' },
            { type: 'realworld', title: 'Application', content: 'Don\'t be stubborn. When new data arrives that contradicts your "Prior", update your model. The weak hold on to dead beliefs; the Architect evolves.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is Bayesian Updating?', options: [{text: 'The process of revising a probability estimate as new evidence becomes available.', isCorrect: true}, {text: 'A method for calculating taxes.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l26_power', domain: 'power', emoji: '🛡️', title: 'The "Scorched Earth" Policy', duration: '8 min',
        slides: [
            { type: 'intro', title: 'Total Denial of Resources', content: 'A strategy of destroying everything that might be of use to the enemy while withdrawing.' },
            { type: 'explain', title: 'The Nuclear Option', content: 'If you are being forced out of a position, destroy the "Base" (data, relationships, processes) so that your successor cannot succeed. It is a signal: "If I don\'t have it, no one does."' },
            { type: 'explain', title: 'Strategic Obsolescence', content: 'In a scorched earth retreat, the Architect removes the "Connective Tissue" of the system. You don\'t need to burn the building; you just need to remove the keys and the passwords. The system becomes a "Ghost Ship"—functional in appearance, but impossible to steer. This ensures that the only way for the system to survive is to bring *you* back to fix what you "lost".' },
            { type: 'explain', title: 'The Psychological Burn', content: 'Scorched Earth is as much about the mind as the material. By destroying the morale and the relationships within a team before you leave, you ensure that the successor inherits a toxic environment that will inevitably reject them. You leave behind a "Poisoned Chalice" that looks like a promotion but functions as a career-ending trap.' },
            { type: 'explain', title: 'Denial of Intelligence', content: 'The final act of Scorched Earth is the destruction of "Institutional Memory". Wipe the notes, the contacts, and the context. Leave only the "Superstructure" intact while removing the "Base" of knowledge. The enemy inherits a machine with no instructions and no soul. They are paralyzed by their own victory.' },
            { type: 'realworld', title: 'Application', content: 'Use the *threat* of Scorched Earth to prevent people from trying to replace you. If the system only works with you in it, you are indispensable.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the goal of a Scorched Earth policy?', options: [{text: 'To ensure the enemy gains zero utility from the territory or system they are taking over.', isCorrect: true}, {text: 'To plant new crops for the future.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l27_systems', domain: 'systems', emoji: '⏳', title: 'Time Preference', duration: '7 min',
        slides: [
            { type: 'intro', title: 'The Archer\'s Pull', content: 'High Time Preference = Need it now (low IQ/low power). Low Time Preference = Can wait years for the win (High IQ/Architect level).' },
            { type: 'explain', title: 'Delayed Gratification', content: 'The Architect is willing to suffer today to own the future. We plant trees whose shade we will never sit in, just to control the forest.' },
            { type: 'explain', title: 'Hyperbolic Discounting', content: 'Most humans suffer from "Hyperbolic Discounting"—they value a $10 reward today more than a $100 reward next month. The closer the reward is in time, the more "irrationally" they want it. The Architect exploits this by offering small, immediate rewards to targets to distract them from the massive, long-term value the Architect is extracting from the system. You win the year by losing the day.' },
            { type: 'explain', title: 'The Generational Frame', content: 'Low time preference allows the Architect to think in generations rather than quarters. While your rivals are fighting for this month\'s bonus, you are building the infrastructure for a decade-long monopoly. By the time they realize you are a threat, your "Lead" is so great that no amount of short-term effort can catch you. You haven\'t just won; you have achieved "Temporal Dominance".' },
            { type: 'explain', title: 'The Power of Compounding', content: 'Time is the multiplier of power. A 1% edge compounded over 10 years is an unassailable fortress. High time preference thinkers "Consume" their edge every month. The Architect "Reinvests" it. We are not interested in the "Score" of the game today; we are interested in owning the League tomorrow. Patience is a weapon of mass destruction.' },
            { type: 'realworld', title: 'Application', content: 'Analyze your spending. If you spend every dollar you make, you have High Time Preference. You are a slave to the present. Save and invest to build Low Time Preference power.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What does "Low Time Preference" indicate?', options: [{text: 'A lack of ambition.', isCorrect: false}, {text: 'The ability to delay gratification and plan for long-term strategic dominance.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l28_criminal', domain: 'criminal', emoji: '☠️', title: 'Disposal Mechanics', duration: '12 min',
        slides: [
            { type: 'intro', title: 'The Final Vanishing', content: 'We study the physics of remains. If there is no "Body", there is no "Crime" in the eyes of many systems.' },
            { type: 'explain', title: 'Chemical Degradation', content: 'The use of strong bases (Lye) vs Acids. We analyze the time required for total bone dissolution. This is the ultimate "Covering of the Trail".' },
            { type: 'explain', title: 'The Deep Water Logic', content: 'Weighted anchors, gas release, and current analysis. The Architect ensures that what is lost stays lost.' },
            { type: 'explain', title: 'Thermal Destruction', content: 'Fire is the ultimate cleaner, but "Incomplete Combustion" leaves a trail. The Architect uses specialized thermite or high-oxygen furnaces to achieve total "Molecular Erasure". If the atoms are rearranged, the object no longer exists. This is the "Heat of the Architect"—a clean, absolute end to a problematic variable.' },
            { type: 'explain', title: 'Biological Compromise', content: 'In disposal, the greatest threat is the "Microbiome". DNA is resilient. We study the use of specific predatory bacteria and extreme pH shifts to break down biological markers. If the code is unreadable, the origin is untraceable. You aren\'t just disposing; you are "Un-Writing" history.' },
            { type: 'realworld', title: 'Application', content: 'What "Dead Weight" is sitting in your life? "Dispose" of it with the same clinical precision. If a relationship or project is dead, don\'t leave it lying around. Dissolve it.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'Why is "Disposal" a critical part of the predator\'s architecture?', options: [{text: 'It eliminates the physical evidence of an event, preventing the legal or social system from reacting.', isCorrect: true}, {text: 'It is a form of artistic expression.', isCorrect: false}] }
            ]}
        ]
    },
    {
        id: 's5_l29_manipulation', domain: 'manipulation', emoji: '🤐', title: 'The "Gaslight" Baseline', duration: '9 min',
        slides: [
            { type: 'intro', title: 'Eroding Reality', content: 'Gaslighting is the systematic erosion of a target\'s confidence in their own perception of reality.' },
            { type: 'explain', title: 'The "Small Shift"', content: 'Start by moving small objects or denying small, unimportant facts. "I never said that." "You must have misheard." This builds a "Baseline of Doubt" in the target\'s mind.' },
            { type: 'explain', title: 'The Dependency', content: 'Once they stop trusting their own eyes, they will start looking to YOU for the truth. You are now the Architect of their reality.' },
            { type: 'explain', title: 'Isolation as a Catalyst', content: 'Gaslighting is 10x more effective when the target is isolated from "Reality Checks" (friends, family, neutral data). The manipulator creates a "Closed Loop" where they are the only source of information. The target becomes a "Psychological Astronaut"—drifting in a void where the only tether to the world is the manipulator\'s voice. Control the environment, control the mind.' },
            { type: 'explain', title: 'The False Empathy Loop', content: 'After the gaslight "Attack" (denying a fact), the manipulator provides "Comfort". "I know you\'ve been stressed lately, that\'s why you\'re misremembering things." This binds the target to the manipulator through a traumatic bond. They start to love their captor because the captor is the only one who "understands" their "condition". This is the ultimate "Mind-Cage".' },
            { type: 'realworld', title: 'Application', content: 'Identify if someone is doing this to you. Do they constantly make you feel "crazy" or "forgetful"? That is a manipulation. Trust your own data. Maintain your own log.' },
            { type: 'quiz', title: 'Check', questions: [
                { text: 'What is the ultimate goal of gaslighting?', options: [{text: 'To make someone laugh.', isCorrect: false}, {text: 'To make the target dependent on the manipulator for their sense of truth and reality.', isCorrect: true}] }
            ]}
        ]
    },
    {
        id: 's5_l30_mindset', domain: 'mindset', emoji: '🏆', title: 'The Final Exam: Stage 5', duration: '15 min',
        slides: [
            { type: 'intro', title: 'The Apex Predator', content: 'You have completed Stage 5: The Dexter Level. You understand the hunt, the code, and the mechanics of invisibility.' },
            { type: 'explain', title: 'The Synthesis', content: 'An Architect who can also be a Predator is truly dangerous. You have the mind to build and the skills to ensure those who stand in your way simply... disappear from the board.' },
            { type: 'explain', title: 'The Path Forward', content: 'Stage 6: The Artisan. We move from the raw utility of the hunt to the refinement of taste and cultural dominance. A monster is nothing without style.' },
            { type: 'explain', title: 'The Grand Synthesis', content: 'By completing Stage 5, you have integrated the "Predatory" into the "Architectural". You are now capable of navigating the darkest systems with absolute safety and lethal efficiency. You are no longer just building a world; you are pruning it. You are the "Gardener" of human systems, and you have just learned how to use the shears.' },
            { type: 'explain', title: 'The Architect\'s Final Vow (Stage 5)', content: '"I will remain invisible. I will act without ego. I will follow the Code. I will eliminate the threat before it manifests." This is the vow of the Apex. Your evolution continues in Stage 6.' },
            { type: 'realworld', title: 'Application', content: 'Take a 24-hour "Silence Fast". Observe your world with the eyes of a predator. Who is the target? What is their M.O.? What is your Code? Welcome to the elite.' },
            { type: 'quiz', title: 'Knowledge Check', questions: [
                { text: 'What does Stage 5 mastery represent?', options: [{text: 'The ability to apply high-level systems thinking and predatory mechanics to ensure survival and dominance.', isCorrect: true}, {text: 'Becoming a better person.', isCorrect: false}] }
            ]}
        ]
    }
];

window.STAGE5_LESSONS = STAGE5_LESSONS;
