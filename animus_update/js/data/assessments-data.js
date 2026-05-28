const ASSESSMENTS = [
    {
        id: 'iq',
        title: 'Cognitive Processing (IQ)',
        emoji: '🧠',
        questions: [
            {
                text: 'If the pattern 3, 4, 7, 12, 19 continues, what is the next number, and what is the underlying polynomial degree of the sequence?',
                options: [
                    { id: 'a', text: '28, Degree 1', score: 0 },
                    { id: 'b', text: '28, Degree 2', score: 10 },
                    { id: 'c', text: '31, Degree 3', score: 0 },
                    { id: 'd', text: '31, Degree 2', score: 0 }
                ],
                correctId: 'b' 
            },
            {
                text: 'A clock shows the time as exactly 3:15. What is the angle between the hour hand and the minute hand?',
                options: [
                    { id: 'a', text: '0 degrees', score: 0 },
                    { id: 'b', text: '7.5 degrees', score: 10 },
                    { id: 'c', text: '15 degrees', score: 0 },
                    { id: 'd', text: '22.5 degrees', score: 0 }
                ],
                correctId: 'b' 
            },
            {
                text: 'You have two ropes. Each rope takes exactly 60 minutes to burn completely, but they burn at uneven rates. How do you measure exactly 45 minutes using only these two ropes and a lighter?',
                options: [
                    { id: 'a', text: 'Light one rope at both ends. When it finishes, light the second rope at both ends.', score: 0 },
                    { id: 'b', text: 'Light both ropes at one end. When one finishes, light the other end of the remaining rope.', score: 0 },
                    { id: 'c', text: 'Light one rope at both ends and the second at one end. When the first finishes, light the other end of the second.', score: 10 },
                    { id: 'd', text: 'Cut both ropes in half. Light three halves simultaneously.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'In a certain language, "KODAK" is 11-15-4-1-11. What is the numerical representation of the word "ANIMUS" if the same logic applies?',
                options: [
                    { id: 'a', text: '1-14-9-13-21-19', score: 10 },
                    { id: 'b', text: '1-13-8-12-20-18', score: 0 },
                    { id: 'c', text: '2-15-10-14-22-20', score: 0 },
                    { id: 'd', text: '1-14-8-12-21-19', score: 5 }
                ],
                correctId: 'a'
            },
            {
                text: 'Which number logically follows this sequence: 2, 6, 12, 20, 30, ...?',
                options: [
                    { id: 'a', text: '40', score: 0 },
                    { id: 'b', text: '42', score: 10 },
                    { id: 'c', text: '44', score: 0 },
                    { id: 'd', text: '46', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'A set of 8 coins contains one counterfeit coin that is lighter than the others. Using a balance scale, what is the minimum number of weighings needed to guarantee finding the counterfeit?',
                options: [
                    { id: 'a', text: '2', score: 10 },
                    { id: 'b', text: '3', score: 5 },
                    { id: 'c', text: '4', score: 0 },
                    { id: 'd', text: '1', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'If "All Architects are Visionaries" and "Some Visionaries are Ruthless", which of the following MUST be true?',
                options: [
                    { id: 'a', text: 'Some Architects are Ruthless.', score: 0 },
                    { id: 'b', text: 'All Ruthless people are Visionaries.', score: 0 },
                    { id: 'c', text: 'No Architects are Ruthless.', score: 0 },
                    { id: 'd', text: 'None of the above.', score: 10 }
                ],
                correctId: 'd'
            },
            {
                text: 'A farmer has 17 sheep. All but 9 die. How many sheep are left?',
                options: [
                    { id: 'a', text: '8', score: 0 },
                    { id: 'b', text: '9', score: 10 },
                    { id: 'c', text: '0', score: 0 },
                    { id: 'd', text: '17', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'If it takes 5 machines 5 minutes to make 5 widgets, how long would it take 100 machines to make 100 widgets?',
                options: [
                    { id: 'a', text: '100 minutes', score: 0 },
                    { id: 'b', text: '5 minutes', score: 10 },
                    { id: 'c', text: '1 minute', score: 0 },
                    { id: 'd', text: '20 minutes', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'In a room of 30 people, what is the approximate probability that at least two people share the same birthday?',
                options: [
                    { id: 'a', text: 'Less than 10%', score: 0 },
                    { id: 'b', text: 'About 30%', score: 0 },
                    { id: 'c', text: 'Over 70%', score: 10 },
                    { id: 'd', text: 'Exactly 50%', score: 5 }
                ],
                correctId: 'c'
            }
        ]
    },
    {
        id: 'eq',
        title: 'Emotional Intelligence (EQ)',
        emoji: '👁',
        questions: [
            {
                text: 'A colleague constantly interrupts you during meetings. What is the most emotionally intelligent initial response?',
                options: [
                    { id: 'a', text: 'Interrupt them back to establish dominance and ensure your point is heard.', score: 0 },
                    { id: 'b', text: 'Privately express your frustration and demand they stop interrupting.', score: 3 },
                    { id: 'c', text: 'Say "I wasn\'t quite finished, please let me conclude my thought," calmly during the meeting.', score: 10 },
                    { id: 'd', text: 'Say nothing to avoid conflict, but note it in their peer review.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'You observe a microexpression of asymmetrical contempt (one-sided lip raise) from a negotiation partner just after you make an offer. What does this indicate?',
                options: [
                    { id: 'a', text: 'They find your offer amusing but acceptable.', score: 0 },
                    { id: 'b', text: 'They feel morally or intellectually superior to the offer.', score: 10 },
                    { id: 'c', text: 'They are suppressing anger.', score: 0 },
                    { id: 'd', text: 'They are experiencing sudden disgust or aversion.', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'A person you are speaking with consistently mirrors your body language. In a high-stakes psychological context, this is most likely:',
                options: [
                    { id: 'a', text: 'A subconscious sign of genuine rapport.', score: 5 },
                    { id: 'b', text: 'A conscious attempt to build artificial trust or manipulate your perception.', score: 10 },
                    { id: 'c', text: 'A sign that they are bored and distracted.', score: 0 },
                    { id: 'd', text: 'A nervous tic resulting from social anxiety.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'When delivering bad news, which "emotional layering" technique minimizes immediate blowback?',
                options: [
                    { id: 'a', text: 'The "Blunt Force" method: State the news immediately without preamble.', score: 0 },
                    { id: 'b', text: 'The "Sandwich" method: Positive - Negative - Positive.', score: 5 },
                    { id: 'c', text: 'The "Perspective Pivot": Frame the loss as a necessary sacrifice for a larger, shared victory.', score: 10 },
                    { id: 'd', text: 'The "Delayed Drop": Hints for days before actually saying it.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'In a group setting, you notice "The Outsider" (someone being ignored). Bringing them into the conversation is a move of:',
                options: [
                    { id: 'a', text: 'Weakness: You are showing that you care too much about others\' feelings.', score: 0 },
                    { id: 'b', text: 'Pure Altruism: You are simply being a good person.', score: 2 },
                    { id: 'c', text: 'Social Leadership: You are controlling the group dynamic and building a new, loyal ally.', score: 10 },
                    { id: 'd', text: 'Insecurity: You are looking for anyone to talk to.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'An opponent is using "Gaslighting" to make you doubt your own memory of a contract. What is the most effective counter-move?',
                options: [
                    { id: 'a', text: 'Aggressively argue that they are lying.', score: 0 },
                    { id: 'b', text: 'Immediately produce physical documentation without emotional commentary.', score: 10 },
                    { id: 'c', text: 'Ask them "Are you feeling okay? You seem confused."', score: 5 },
                    { id: 'd', text: 'Accept their version of events to keep the peace.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'You are feeling intense social anxiety before a presentation. Which cognitive reframing is most effective?',
                options: [
                    { id: 'a', text: '"I am not nervous; I am excited. My body is preparing for peak performance."', score: 10 },
                    { id: 'b', text: '"Nobody is really watching me anyway."', score: 3 },
                    { id: 'c', text: '"If I fail, it doesn\'t matter in the grand scheme of things."', score: 5 },
                    { id: 'd', text: '"I will just try to get it over with as fast as possible."', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'A person avoids eye contact while answering a specific question about their whereabouts. In the absence of a baseline, this means:',
                options: [
                    { id: 'a', text: 'They are definitely lying.', score: 0 },
                    { id: 'b', text: 'They are feeling social pressure or discomfort, which may or may not be due to a lie.', score: 10 },
                    { id: 'c', text: 'They are trying to remember a visual detail.', score: 2 },
                    { id: 'd', text: 'They are being submissive.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Which vocal trait is most associated with high status and perceived competence?',
                options: [
                    { id: 'a', text: 'Rapid speech and high pitch.', score: 0 },
                    { id: 'b', text: 'Frequent use of "filler" words to show you are thinking.', score: 0 },
                    { id: 'c', text: 'Slower tempo, lower pitch, and comfortable use of silence.', score: 10 },
                    { id: 'd', text: 'Loud volume to ensure everyone hears you.', score: 2 }
                ],
                correctId: 'c'
            },
            {
                text: 'When someone tries to "Guilt Trip" you, the most powerful Stoic response is:',
                options: [
                    { id: 'a', text: 'Explaining why their guilt is unjustified.', score: 0 },
                    { id: 'b', text: 'Apologizing profusely to end the tension.', score: 0 },
                    { id: 'c', text: 'Acknowledging their feeling without accepting the blame. "I understand you feel that way."', score: 10 },
                    { id: 'd', text: 'Guilt-tripping them back.', score: 0 }
                ],
                correctId: 'c'
            }
        ]
    },
    {
        id: 'cultural',
        title: 'Cultural Mastery',
        emoji: '🎨',
        questions: [
            {
                text: 'In Renaissance art, the technique of "Chiaroscuro" was primarily utilized to achieve what effect?',
                options: [
                    { id: 'a', text: 'The mathematical accurate depiction of perspective.', score: 0 },
                    { id: 'b', text: 'The strong contrasts between light and dark to create a sense of volume.', score: 10 },
                    { id: 'c', text: 'The blending of colors to eliminate harsh outlines (Sfumato).', score: 2 },
                    { id: 'd', text: 'The symbolic use of color to represent theological virtues.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Which piece of classical music is famous for its use of a continuous, driving snare drum ostinato beneath a slowly building crescendo?',
                options: [
                    { id: 'a', text: 'Vivaldi\'s Winter', score: 0 },
                    { id: 'b', text: 'Beethoven\'s Symphony No. 7', score: 0 },
                    { id: 'c', text: 'Ravel\'s Boléro', score: 10 },
                    { id: 'd', text: 'Wagner\'s Ride of the Valkyries', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'The concept of "The Uncanny Valley" in aesthetics refers to:',
                options: [
                    { id: 'a', text: 'The psychological discomfort felt when an artificial figure looks nearly, but not quite, human.', score: 10 },
                    { id: 'b', text: 'The sense of awe felt when viewing a massive, sublime landscape.', score: 0 },
                    { id: 'c', text: 'The preference for symmetrical faces in portraiture.', score: 0 },
                    { id: 'd', text: 'The use of distorted proportions in Surrealist art.', score: 2 }
                ],
                correctId: 'a'
            },
            {
                text: 'In the context of the "48 Laws of Power", which historical figure best exemplifies "Law 7: Get others to do the work for you, but always take the credit"?',
                options: [
                    { id: 'a', text: 'Thomas Edison (regarding Nikola Tesla).', score: 10 },
                    { id: 'b', text: 'Marcus Aurelius.', score: 0 },
                    { id: 'c', text: 'Mahatma Gandhi.', score: 0 },
                    { id: 'd', text: 'Leonardo da Vinci.', score: 2 }
                ],
                correctId: 'a'
            },
            {
                text: 'The architectural style characterized by pointed arches, ribbed vaults, and flying buttresses is:',
                options: [
                    { id: 'a', text: 'Romanesque', score: 0 },
                    { id: 'b', text: 'Gothic', score: 10 },
                    { id: 'c', text: 'Baroque', score: 0 },
                    { id: 'd', text: 'Neoclassical', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Who wrote "The Prince", a 16th-century political treatise advising that it is better for a ruler to be feared than loved?',
                options: [
                    { id: 'a', text: 'Dante Alighieri', score: 0 },
                    { id: 'b', text: 'Niccolò Machiavelli', score: 10 },
                    { id: 'c', text: 'Cesare Borgia', score: 5 },
                    { id: 'd', text: 'Erasmus', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The Japanese concept of "Kintsugi" involves repairing broken pottery with gold, representing:',
                options: [
                    { id: 'a', text: 'The rejection of the past.', score: 0 },
                    { id: 'b', text: 'The idea that flaws and repairs are part of the history of an object, not something to disguise.', score: 10 },
                    { id: 'c', text: 'Extreme wealth and wastefulness.', score: 0 },
                    { id: 'd', text: 'The pursuit of mathematical perfection.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'In psychology and art, "Pareidolia" is the tendency to:',
                options: [
                    { id: 'a', text: 'Forget names but remember faces.', score: 0 },
                    { id: 'b', text: 'Perceive a specific, often meaningful image in a random or ambiguous visual pattern.', score: 10 },
                    { id: 'c', text: 'Fear open spaces.', score: 0 },
                    { id: 'd', text: 'Repeat the same action obsessively.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Which philosopher is most associated with the "Allegory of the Cave"?',
                options: [
                    { id: 'a', text: 'Aristotle', score: 0 },
                    { id: 'b', text: 'Plato', score: 10 },
                    { id: 'c', text: 'Socrates', score: 5 },
                    { id: 'd', text: 'Epicurus', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Hero with a Thousand Faces" is a seminal work by Joseph Campbell exploring:',
                options: [
                    { id: 'a', text: 'The history of mask-making.', score: 0 },
                    { id: 'b', text: 'The monomyth—the common template of a broad category of tales involving a hero who goes on an adventure.', score: 10 },
                    { id: 'c', text: 'Advanced facial recognition techniques.', score: 0 },
                    { id: 'd', text: 'The multiple personality disorders of historical figures.', score: 0 }
                ],
                correctId: 'b'
            }
        ]
    },
    {
        id: 'criminal',
        title: 'Criminal Psychology',
        emoji: '🔍',
        questions: [
            {
                text: 'The Macdonald Triad is a set of three childhood behaviors historically theorized to be predictive of violent tendencies. Which of the following is NOT part of the triad?',
                options: [
                    { id: 'a', text: 'Enuresis (bed-wetting) past an appropriate age.', score: 0 },
                    { id: 'b', text: 'Cruelty to animals.', score: 0 },
                    { id: 'c', text: 'Pyromania (fire-setting).', score: 0 },
                    { id: 'd', text: 'Compulsive lying and theft.', score: 10 }
                ],
                correctId: 'd'
            },
            {
                text: 'In forensic profiling, an "organized" offender is most likely to:',
                options: [
                    { id: 'a', text: 'Leave a chaotic crime scene with the weapon present.', score: 0 },
                    { id: 'b', text: 'Commit crimes of opportunity near their own residence.', score: 0 },
                    { id: 'c', text: 'Target strangers, transport the body, and remove evidence.', score: 10 },
                    { id: 'd', text: 'Act under the influence of severe delusions or hallucinations.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'The "Dark Triad" of personality refers to three specific traits. Which of these is NOT part of the triad?',
                options: [
                    { id: 'a', text: 'Narcissism', score: 0 },
                    { id: 'b', text: 'Psychopathy', score: 0 },
                    { id: 'c', text: 'Machiavellianism', score: 0 },
                    { id: 'd', text: 'Sadism', score: 10 }
                ],
                correctId: 'd'
            },
            {
                text: 'In interrogation techniques, the "Reid Technique" focuses primarily on:',
                options: [
                    { id: 'a', text: 'Building rapport and empathy to encourage a voluntary confession.', score: 2 },
                    { id: 'b', text: 'A multi-stage process of breaking down a suspect\'s denials and offering "themes" of justification.', score: 10 },
                    { id: 'c', text: 'Using physical discomfort and sleep deprivation.', score: 0 },
                    { id: 'd', text: 'Analyzing microscopic changes in pupil dilation and heart rate.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Munchausen Syndrome by Proxy (MSBP) is classified as a form of:',
                options: [
                    { id: 'a', text: 'Factitious disorder imposed on another.', score: 10 },
                    { id: 'b', text: 'Paranoid schizophrenia.', score: 0 },
                    { id: 'c', text: 'Dissociative Identity Disorder.', score: 0 },
                    { id: 'd', text: 'Obsessive-Compulsive Disorder.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'What is the "D-Factor" in modern psychology?',
                options: [
                    { id: 'a', text: 'The "Dark Factor" of personality—the core tendency to maximize one\'s own utility at the expense of others.', score: 10 },
                    { id: 'b', text: 'A measure of cognitive decline.', score: 0 },
                    { id: 'c', text: 'The "Dopamine Factor" associated with addiction.', score: 0 },
                    { id: 'd', text: 'The "Deception Factor" used in polygraph tests.', score: 2 }
                ],
                correctId: 'a'
            },
            {
                text: 'A "Signature" in criminal profiling differs from M.O. because:',
                options: [
                    { id: 'a', text: 'It is functional and necessary for the crime.', score: 0 },
                    { id: 'b', text: 'It is a psychological compulsion that is NOT necessary to complete the crime.', score: 10 },
                    { id: 'c', text: 'It changes every time the offender commits a crime.', score: 0 },
                    { id: 'd', text: 'It is left intentionally to taunt the police.', score: 5 }
                ],
                correctId: 'b'
            },
            {
                text: 'Stockholm Syndrome is a psychological response where:',
                options: [
                    { id: 'a', text: 'Hostages develop an alliance and positive feelings toward their captors.', score: 10 },
                    { id: 'b', text: 'Captors begin to feel pity for their hostages.', score: 0 },
                    { id: 'c', text: 'Victims of theft become obsessed with the person who robbed them.', score: 0 },
                    { id: 'd', text: 'Witnesses to a crime develop false memories.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'Which term describes a serial killer who believes they are "cleansing" the world of "undesirables"?',
                options: [
                    { id: 'a', text: 'Hedonistic killer', score: 0 },
                    { id: 'b', text: 'Mission-oriented killer', score: 10 },
                    { id: 'c', text: 'Visionary killer', score: 5 },
                    { id: 'd', text: 'Power/Control killer', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Bystander Effect" suggests that the probability of help is inversely related to:',
                options: [
                    { id: 'a', text: 'The severity of the emergency.', score: 0 },
                    { id: 'b', text: 'The number of bystanders present.', score: 10 },
                    { id: 'c', text: 'The age of the victim.', score: 0 },
                    { id: 'd', text: 'The distance from the nearest hospital.', score: 0 }
                ],
                correctId: 'b'
            }
        ]
    },
    {
        id: 'philosophy',
        title: 'Philosophy',
        emoji: '⚡',
        questions: [
            {
                text: 'Nietzsche\'s concept of the "Übermensch" (Overman) fundamentally advocates for:',
                options: [
                    { id: 'a', text: 'The biological evolution of humans into a physically superior species.', score: 0 },
                    { id: 'b', text: 'The creation of one\'s own values in a meaningless, godless universe.', score: 10 },
                    { id: 'c', text: 'The dominance of the strong over the weak through physical violence.', score: 0 },
                    { id: 'd', text: 'A return to traditional, aristocratic moral values.', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'In Kantian ethics, the Categorical Imperative dictates that one must:',
                options: [
                    { id: 'a', text: 'Act only according to that maxim whereby you can, at the same time, will that it should become a universal law.', score: 10 },
                    { id: 'b', text: 'Act in a way that maximizes the greatest good for the greatest number of people.', score: 0 },
                    { id: 'c', text: 'Act based solely on the natural law dictated by divine reason.', score: 0 },
                    { id: 'd', text: 'Act in pursuit of personal happiness and flourishing.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'The "Ship of Theseus" thought experiment explores the problem of:',
                options: [
                    { id: 'a', text: 'Moral relativism.', score: 0 },
                    { id: 'b', text: 'Identity and persistence through change.', score: 10 },
                    { id: 'c', text: 'The existence of a divine creator.', score: 0 },
                    { id: 'd', text: 'The limitations of human perception.', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'Niccolò Machiavelli, in "The Prince", argues that it is better for a leader to be:',
                options: [
                    { id: 'a', text: 'Loved than feared, because love creates loyalty.', score: 0 },
                    { id: 'b', text: 'Feared than loved, if one cannot be both, because fear is maintained by a dread of punishment which never fails.', score: 10 },
                    { id: 'c', text: 'Both loved and feared equally at all times.', score: 5 },
                    { id: 'd', text: 'Neither loved nor feared, but strictly respected for their technical expertise.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The philosophical doctrine of Stoicism teaches that the path to eudaimonia (happiness/flourishing) is found in:',
                options: [
                    { id: 'a', text: 'Accepting the moment as it presents itself and not allowing oneself to be controlled by the desire for pleasure or fear of pain.', score: 10 },
                    { id: 'b', text: 'The total elimination of all emotions, both positive and negative.', score: 2 },
                    { id: 'c', text: 'The pursuit of physical excellence and military glory.', score: 0 },
                    { id: 'd', text: 'The accumulation of wealth to achieve complete independence.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'The "Trolley Problem" is a thought experiment in ethics that primarily pits:',
                options: [
                    { id: 'a', text: 'Stoicism against Hedonism.', score: 0 },
                    { id: 'b', text: 'Utilitarianism against Deontology (duty-based ethics).', score: 10 },
                    { id: 'c', text: 'Virtue ethics against Nihilism.', score: 0 },
                    { id: 'd', text: 'Capitalism against Socialism.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Solipsism is the philosophical idea that:',
                options: [
                    { id: 'a', text: 'Only one\'s own mind is sure to exist.', score: 10 },
                    { id: 'b', text: 'All truth is relative.', score: 0 },
                    { id: 'c', text: 'Nature is the only reality.', score: 0 },
                    { id: 'd', text: 'The soul is immortal.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'Jean-Paul Sartre\'s statement "Existence precedes essence" is a core tenet of:',
                options: [
                    { id: 'a', text: 'Essentialism', score: 0 },
                    { id: 'b', text: 'Existentialism', score: 10 },
                    { id: 'c', text: 'Phenomenology', score: 2 },
                    { id: 'd', text: 'Structuralism', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Socratic Method" is characterized by:',
                options: [
                    { id: 'a', text: 'Lengthy lectures on moral virtue.', score: 0 },
                    { id: 'b', text: 'A form of cooperative argumentative dialogue based on asking and answering questions to stimulate critical thinking.', score: 10 },
                    { id: 'c', text: 'The use of sophistry to win arguments at any cost.', score: 0 },
                    { id: 'd', text: 'Meditation in total silence.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Epicureanism, often misunderstood as mere hedonism, actually advocated for:',
                options: [
                    { id: 'a', text: 'Extreme physical indulgence.', score: 0 },
                    { id: 'b', text: 'The absence of pain (aponia) and the absence of mental disturbance (ataraxia) through simple living.', score: 10 },
                    { id: 'c', text: 'The pursuit of political power.', score: 0 },
                    { id: 'd', text: 'Religious martyrdom.', score: 0 }
                ],
                correctId: 'b'
            }
        ]
    },
    {
        id: 'mindset',
        title: 'Mindset & Endurance',
        emoji: '🧊',
        questions: [
            {
                text: 'You are experiencing intense physical discomfort during a mandatory endurance task. What cognitive strategy best exemplifies "Stoic detachment"?',
                options: [
                    { id: 'a', text: 'Distracting yourself by vividly imagining a pleasant memory or location.', score: 0 },
                    { id: 'b', text: 'Repeating a motivational mantra to force yourself to ignore the pain.', score: 2 },
                    { id: 'c', text: 'Objectively observing the physical sensation of pain without attaching the emotional label of "suffering" to it.', score: 10 },
                    { id: 'd', text: 'Channeling the pain into aggressive anger to fuel your physical output.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'The "Locus of Control" concept refers to:',
                options: [
                    { id: 'a', text: 'The specific region of the brain that controls fine motor skills.', score: 0 },
                    { id: 'b', text: 'The degree to which people believe that they, as opposed to external forces, have control over the outcome of events in their lives.', score: 10 },
                    { id: 'c', text: 'The physical location where a leader chooses to command their troops.', score: 0 },
                    { id: 'd', text: 'The center of gravity in a defensive military formation.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'When facing a massive, complex goal that feels overwhelming, the "Bird by Bird" strategy suggests:',
                options: [
                    { id: 'a', text: 'Delegating the entire task to a team immediately.', score: 0 },
                    { id: 'b', text: 'Focusing exclusively on the final result to maintain motivation.', score: 0 },
                    { id: 'c', text: 'Breaking the goal down into the smallest possible, manageable pieces and tackling them one by one.', score: 10 },
                    { id: 'd', text: 'Abandoning the goal if it cannot be achieved within a set timeframe.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'In high-pressure environments, "Tunnel Vision" is a biological response that:',
                options: [
                    { id: 'a', text: 'Should be avoided at all costs to maintain situational awareness.', score: 5 },
                    { id: 'b', text: 'Can be weaponized to achieve hyper-focus on a single, critical objective.', score: 10 },
                    { id: 'c', text: 'Is a sign of impending physical collapse.', score: 0 },
                    { id: 'd', text: 'Only happens to untrained civilians.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Flow State" (as described by Mihaly Csikszentmihalyi) occurs when:',
                options: [
                    { id: 'a', text: 'The challenge of a task perfectly matches the skill level of the individual.', score: 10 },
                    { id: 'b', text: 'An individual is resting after a period of intense exertion.', score: 0 },
                    { id: 'c', text: 'A task is so easy that it requires no conscious thought.', score: 0 },
                    { id: 'd', text: 'An individual is under the influence of stimulants.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'Antifragility (as defined by Nassim Taleb) is a property of systems that:',
                options: [
                    { id: 'a', text: 'Remain exactly the same after a shock.', score: 0 },
                    { id: 'b', text: 'Actually improve and grow stronger when exposed to stress, volatility, and disorder.', score: 10 },
                    { id: 'c', text: 'Are built with so much redundancy they never fail.', score: 5 },
                    { id: 'd', text: 'Are extremely delicate but valuable.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'In elite performance coaching, "Inner Game" refers to:',
                options: [
                    { id: 'a', text: 'The technical skills of the sport.', score: 0 },
                    { id: 'b', text: 'The mental obstacles like self-doubt and anxiety that prevent peak performance.', score: 10 },
                    { id: 'c', text: 'A secret training manual.', score: 0 },
                    { id: 'd', text: 'The physical conditioning of the internal organs.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Learned Helplessness occurs when an organism:',
                options: [
                    { id: 'a', text: 'Learns to ask for help more effectively.', score: 0 },
                    { id: 'b', text: 'Is exposed to repeated uncontrollable stressors and eventually stops trying to escape even when it becomes possible.', score: 10 },
                    { id: 'c', text: 'Becomes more aggressive after failure.', score: 0 },
                    { id: 'd', text: 'Gains sudden insight into a complex problem.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "20-Mile March" concept (by Jim Collins) advocates for:',
                options: [
                    { id: 'a', text: 'Sprinting as hard as possible during good times.', score: 0 },
                    { id: 'b', text: 'Consistent, disciplined progress every single day, regardless of external conditions.', score: 10 },
                    { id: 'c', text: 'Resting for 20 miles after every 1 mile of work.', score: 0 },
                    { id: 'd', text: 'Focusing on the destination rather than the journey.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Neuroplasticity is the brain\'s ability to:',
                options: [
                    { id: 'a', text: 'Remain fixed and unchanged throughout adulthood.', score: 0 },
                    { id: 'b', text: 'Reorganize itself by forming new neural connections throughout life in response to learning or experience.', score: 10 },
                    { id: 'c', text: 'Produce plastic-like substances to protect neurons.', score: 0 },
                    { id: 'd', text: 'Store infinite amounts of digital data.', score: 0 }
                ],
                correctId: 'b'
            }
        ]
    },
    {
        id: 'eloquence',
        title: 'Eloquence',
        emoji: '✍️',
        questions: [
            {
                text: 'Identify the rhetorical device used in the following sentence: "He is a man of honor, an honor that he bought with blood, a blood that now stains his legacy."',
                options: [
                    { id: 'a', text: 'Anaphora', score: 0 },
                    { id: 'b', text: 'Epizeuxis', score: 0 },
                    { id: 'c', text: 'Anadiplosis', score: 10 },
                    { id: 'd', text: 'Chiasmus', score: 0 }
                ],
                correctId: 'c' 
            },
            {
                text: 'The use of "Tricolon" in a speech refers to:',
                options: [
                    { id: 'a', text: 'A series of three parallel words, phrases, or clauses.', score: 10 },
                    { id: 'b', text: 'A long, complex sentence structure.', score: 0 },
                    { id: 'c', text: 'The use of three different metaphors in one paragraph.', score: 2 },
                    { id: 'd', text: 'Ending a speech with three rhetorical questions.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'Which rhetorical device involves the repetition of the same word or phrase at the beginning of successive clauses?',
                options: [
                    { id: 'a', text: 'Epistrophe', score: 0 },
                    { id: 'b', text: 'Anaphora', score: 10 },
                    { id: 'c', text: 'Polysyndeton', score: 0 },
                    { id: 'd', text: 'Asyndeton', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: '"To be, or not to be" is a classic example of:',
                options: [
                    { id: 'a', text: 'Paradox', score: 0 },
                    { id: 'b', text: 'Antithesis', score: 10 },
                    { id: 'c', text: 'Oxymoron', score: 0 },
                    { id: 'd', text: 'Hyperbole', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The device of "Litotes" uses:',
                options: [
                    { id: 'a', text: 'Extreme exaggeration for effect.', score: 0 },
                    { id: 'b', text: 'Understatement by using double negatives to express a positive.', score: 10 },
                    { id: 'c', text: 'Addressing an absent person or personified object.', score: 0 },
                    { id: 'd', text: 'The substitution of the name of an attribute for that of the thing meant.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'A "Zeugma" is a figure of speech in which a word applies to:',
                options: [
                    { id: 'a', text: 'Two others in different senses.', score: 10 },
                    { id: 'b', text: 'Only the word immediately following it.', score: 0 },
                    { id: 'c', text: 'A hidden, symbolic meaning.', score: 5 },
                    { id: 'd', text: 'The entire sentence in a literal way.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: '"The world is a stage" is an example of:',
                options: [
                    { id: 'a', text: 'Simile', score: 0 },
                    { id: 'b', text: 'Metaphor', score: 10 },
                    { id: 'c', text: 'Metonymy', score: 2 },
                    { id: 'd', text: 'Synecdoche', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'In "The Art of Rhetoric", Aristotle defines "Ethos" as:',
                options: [
                    { id: 'a', text: 'The logical validity of an argument.', score: 0 },
                    { id: 'b', text: 'The emotional appeal to the audience.', score: 0 },
                    { id: 'c', text: 'The credibility or character of the speaker.', score: 10 },
                    { id: 'd', text: 'The physical beauty of the speaker.', score: 0 }
                ],
                correctId: 'c'
            },
            {
                text: 'Which term describes the use of many conjunctions in close succession?',
                options: [
                    { id: 'a', text: 'Asyndeton', score: 0 },
                    { id: 'b', text: 'Polysyndeton', score: 10 },
                    { id: 'c', text: 'Anadiplosis', score: 2 },
                    { id: 'd', text: 'Hyperbaton', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'A "Syllogism" is a form of reasoning in which:',
                options: [
                    { id: 'a', text: 'A conclusion is drawn from two given or assumed premises.', score: 10 },
                    { id: 'b', text: 'A story is used to explain a moral lesson.', score: 0 },
                    { id: 'c', text: 'A word is repeated for emphasis.', score: 0 },
                    { id: 'd', text: 'An argument is won through pure emotion.', score: 0 }
                ],
                correctId: 'a'
            }
        ]
    },
    {
        id: 'manipulation',
        title: 'Manipulation',
        emoji: '♟️',
        questions: [
            {
                text: 'MINI-GAME: You need a reluctant colleague to work over the weekend on a project you are leading. Which approach utilizes the "Benjamin Franklin Effect"?',
                options: [
                    { id: 'a', text: '"If you do this for me, I owe you a massive favor. I\'ll take your next weekend shift."', score: 0 },
                    { id: 'b', text: '"I\'m really struggling with the data analysis part. Could you do me a small favor and just look over this one spreadsheet for 5 minutes?" (Then escalate later).', score: 10 },
                    { id: 'c', text: '"The boss mentioned that whoever steps up this weekend is getting considered for the promotion."', score: 0 },
                    { id: 'd', text: '"We are a team. If you don\'t do this, we all fail. Don\'t let us down."', score: 0 }
                ],
                correctId: 'b' 
            },
            {
                text: 'The "Scarcity Principle" in persuasion suggests that:',
                options: [
                    { id: 'a', text: 'People assign more value to opportunities that are less available.', score: 10 },
                    { id: 'b', text: 'The more expensive an item is, the more people want it.', score: 2 },
                    { id: 'c', text: 'Giving something away for free makes it more desirable.', score: 0 },
                    { id: 'd', text: 'Restricting access to information makes it less credible.', score: 0 }
                ],
                correctId: 'a'
            },
            {
                text: 'When using the "Anchor Effect" in a negotiation, you should:',
                options: [
                    { id: 'a', text: 'Wait for the other person to make the first offer.', score: 0 },
                    { id: 'b', text: 'Make a very high or very low initial offer to set the range of the negotiation.', score: 10 },
                    { id: 'c', text: 'Always meet the other person halfway.', score: 0 },
                    { id: 'd', text: 'Focus on the long-term relationship rather than the immediate deal.', score: 5 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Foot-in-the-door" technique is based on which psychological principle?',
                options: [
                    { id: 'a', text: 'Reciprocity', score: 0 },
                    { id: 'b', text: 'Commitment and Consistency', score: 10 },
                    { id: 'c', text: 'Social Proof', score: 0 },
                    { id: 'd', text: 'Authority', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'Which manipulative tactic involves bombarding a target with excessive affection and attention to gain control?',
                options: [
                    { id: 'a', text: 'Gaslighting', score: 0 },
                    { id: 'b', text: 'Love Bombing', score: 10 },
                    { id: 'c', text: 'Triangulation', score: 0 },
                    { id: 'd', text: 'Stonewalling', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Halo Effect" causes people to assume that someone who is physically attractive is also:',
                options: [
                    { id: 'a', text: 'Likely to be more dangerous.', score: 0 },
                    { id: 'b', text: 'Intelligent, kind, and trustworthy.', score: 10 },
                    { id: 'c', text: 'Poor with money.', score: 0 },
                    { id: 'd', text: 'Arrogant and cold.', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'What is "Intermittent Reinforcement" in the context of manipulation?',
                options: [
                    { id: 'a', text: 'Rewarding a behavior every single time it occurs.', score: 0 },
                    { id: 'b', text: 'Rewarding a behavior at random, unpredictable intervals, creating a powerful addiction to the source of reward.', score: 10 },
                    { id: 'c', text: 'Punishing a behavior only half the time.', score: 0 },
                    { id: 'd', text: 'Offering a one-time large reward.', score: 2 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Zeigarnik Effect" states that people remember:',
                options: [
                    { id: 'a', text: 'Completed tasks better than uncompleted ones.', score: 0 },
                    { id: 'b', text: 'Uncompleted or interrupted tasks better than completed ones.', score: 10 },
                    { id: 'c', text: 'Only tasks that were very easy.', score: 0 },
                    { id: 'd', text: 'None of the above.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'In "Triangulation," a third person is brought into a conflict to:',
                options: [
                    { id: 'a', text: 'Mediate and find a fair solution.', score: 0 },
                    { id: 'b', text: 'Create jealousy, insecurity, or a sense of competition between the original two people.', score: 10 },
                    { id: 'c', text: 'Witness the legal agreement.', score: 0 },
                    { id: 'd', text: 'Provide technical expertise.', score: 0 }
                ],
                correctId: 'b'
            },
            {
                text: 'The "Contrast Principle" works by:',
                options: [
                    { id: 'a', text: 'Making everything look the same.', score: 0 },
                    { id: 'b', text: 'Presenting a large request first, making the subsequent smaller request (the one you wanted) seem trivial.', score: 10 },
                    { id: 'c', text: 'Comparing yourself to historical figures.', score: 2 },
                    { id: 'd', text: 'Using bright colors in a presentation.', score: 0 }
                ],
                correctId: 'b'
            }
        ]
    }
];

window.ANIMUS_ASSESSMENTS = ASSESSMENTS;
