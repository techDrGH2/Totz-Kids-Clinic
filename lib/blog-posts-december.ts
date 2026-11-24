import { addressInline, clinic } from "@/lib/clinic";

/**
 * December 2026 parent-education posts.
 * Deliberately does not import types from "@/lib/blog" to avoid a circular
 * import. blog.ts spreads this array into its typed `posts` list.
 */
export const decemberPosts = [
  {
    slug: "childhood-fever-when-to-see-paediatrician-hyderabad",
    title: "Childhood fever: when to see a paediatrician in Hyderabad",
    description:
      "A calm guide for Hyderabad parents on childhood fever: what it means, home observation, warning signs, and when to book an evening paediatric visit near Manikonda.",
    category: "Common Childhood Illnesses",
    author: "Tiny Totz Kids Clinic",
    medicalReview: null,
    publishedOn: "2026-12-05",
    updatedOn: "2026-12-05",
    image: {
      src: "/images/services/common-illness-management.webp",
      alt: "Child fever and common illness consultation at Tiny Totz Kids Clinic in Hyderabad",
    },
    relatedServices: [
      "common-childhood-illnesses",
      "well-child-visits",
      "newborn-care",
    ],
    blocks: [
      {
        type: "p",
        text: "Fever in a child means the body temperature has risen above its usual range, most often because the immune system is responding to an infection. Fever is a sign, not a disease. It tells you the body is reacting to something, and the more useful question is usually how the child looks and behaves rather than how high the number on the thermometer is.",
      },
      {
        type: "p",
        text: "Many parents in Hyderabad feel anxious when a child runs hot at night, especially with the changing weather and the number of viral illnesses in schools and apartment complexes. This article is general parent education from Tiny Totz Kids Clinic. It does not diagnose your child, and it does not replace an examination by Dr. Shilpa Reddy T or another doctor who can see your child in person.",
      },
      {
        type: "h2",
        text: "What counts as a fever in a child?",
      },
      {
        type: "p",
        text: "Body temperature naturally moves through the day. It is usually lower in the early morning and higher in the late afternoon and evening. Because of this, one slightly raised reading after a hot bus ride or a heavy blanket does not always mean illness. A reading is more meaningful when it is repeated after the child has rested for a while in light clothing in a comfortably cool room.",
      },
      {
        type: "p",
        text: "Different thermometers and different body sites can give different numbers. Digital thermometers used under the arm or in the ear are common at home. Whichever you use, stay consistent, follow the maker’s instructions, and write down the reading with the time. Mention the type of thermometer when you speak to the clinic so the number can be understood properly.",
      },
      {
        type: "h2",
        text: "Why do children get fevers so often?",
      },
      {
        type: "p",
        text: "Young children meet many germs for the first time when they start playgroup, nursery, or school. Their immune systems are still learning, so repeated fevers with colds, sore throats, and stomach bugs are common in the early years. Most of these illnesses are caused by viruses and settle with rest, fluids, and time, although some need a doctor to decide on further steps.",
      },
      {
        type: "p",
        text: "Fever can also follow vaccination, teething discomfort in some babies, or heat exposure. It is not always infection, and it is not always harmless. That is why the pattern matters: how long it has lasted, whether it comes with other symptoms, and whether the child is drinking, passing urine, and responding normally.",
      },
      {
        type: "h2",
        text: "How can you observe a child with fever at home?",
      },
      {
        type: "p",
        text: "Watch the child more than the thermometer. A feverish child who is playful when the temperature settles, drinking well, and passing urine regularly is giving you reassuring information. A child who is limp, hard to wake, or refusing all fluids is giving you a different message, whatever the number says.",
      },
      {
        type: "ul",
        items: [
          "Offer small, frequent sips of fluids rather than large amounts at once",
          "Dress the child in light, breathable clothing instead of wrapping them in blankets",
          "Keep the room comfortably ventilated and not too cold",
          "Let the child rest, but do not force sleep or forbid play when they feel better",
          "Write down temperatures, times, fluids taken, and urine passed",
          "Note any rash, cough, ear pulling, vomiting, loose stools, or complaints of pain",
        ],
      },
      {
        type: "p",
        text: "Cold baths, alcohol rubs, and ice packs are not recommended and can make a child shiver and feel worse. If you are thinking of giving any fever medicine, speak to your paediatrician first about the right product and amount for your child’s age and weight. Do not guess a dose or copy a neighbour’s routine.",
      },
      {
        type: "h2",
        text: "Which fever warning signs mean you should not wait?",
      },
      {
        type: "p",
        text: "Some features need urgent attention whatever the time on the clock. If you see any of the signs below, seek emergency care at the nearest hospital instead of waiting for an evening clinic slot.",
      },
      {
        type: "ul",
        items: [
          "Fast, laboured breathing, chest indrawing, or a blue or grey colour",
          "A baby who is very sleepy, floppy, or difficult to wake",
          "A fit or seizure, or unusual jerking movements",
          "A stiff neck, severe headache, or discomfort looking at light",
          "A rash that does not fade when pressed with a clear glass",
          "Very few wet nappies, no urine for many hours, or a dry mouth with no tears",
          "Repeated vomiting that stops the child keeping any fluids down",
          "Continuous crying that cannot be soothed, or cold hands and feet with a hot body",
        ],
      },
      {
        type: "h2",
        text: "Why do young babies with fever need faster attention?",
      },
      {
        type: "p",
        text: "In very young infants, the immune system is immature and signs of serious infection can be subtle. A baby in the first few months of life who feels hot, or unusually cold, should be assessed promptly by a doctor instead of being watched at home for days. Call the clinic or go to an emergency department the same day if the baby also feeds poorly or seems unusually quiet.",
      },
      {
        type: "p",
        text: "Fever in a newborn is an important reason for early contact, so please do not wait for a weekend or for the next planned review. If you are unsure about your baby’s age group and what applies, call and describe what you see. It is better to be guided early than to travel late with a baby who is getting worse.",
      },
      {
        type: "h2",
        text: "When is a paediatric visit sensible for an older child with fever?",
      },
      {
        type: "p",
        text: "Many children can be reviewed at a planned visit when they are otherwise alert and drinking. A visit is sensible if the fever has lasted more than a couple of days, keeps returning, or comes with symptoms such as ear pain, painful urination, a persistent cough, or a sore throat that makes swallowing hard.",
      },
      {
        type: "ul",
        items: [
          "Fever that lasts beyond two to three days without a clear reason",
          "Fever that goes away for a day and then comes back",
          "Fever with pain on passing urine, back pain, or new bedwetting",
          "Fever with ear pain, a discharging ear, or tugging at the ear",
          "Fever with a rash, joint pain, or swelling",
          "A child with a long-term condition, such as asthma or a heart problem, who develops fever",
          "A child who has recently travelled or been in contact with someone who is unwell",
        ],
      },
      {
        type: "h2",
        text: "What happens during a paediatric visit for fever?",
      },
      {
        type: "p",
        text: "The doctor will start with history: when the fever began, how high it has been, what the child has been eating and drinking, and who else at home or school is unwell. Then comes an examination of the throat, ears, chest, tummy, skin, hydration, and general alertness. Sometimes the doctor will advise tests, and sometimes the right decision is careful observation with clear instructions on when to return.",
      },
      {
        type: "p",
        text: "Please do not expect or request antibiotics on every visit. Most childhood fevers are caused by viruses, which antibiotics do not treat. Whether any medicine is needed is a decision the paediatrician makes after examining the child, not something that can be decided from a message or a photograph.",
      },
      {
        type: "h2",
        text: "What should you bring for a fever consultation?",
      },
      {
        type: "ul",
        items: [
          "A written list of temperatures with times and the type of thermometer used",
          "The names and times of any medicines already given by anyone at home",
          "A note of fluids taken and wet nappies or toilet visits in the last day",
          "The vaccination card or a clear photo of it",
          "Any recent test reports, prescriptions, or previous discharge papers",
          "A short list of symptoms and when each began",
          "Questions about school return, travel, or sibling contact",
        ],
      },
      {
        type: "h2",
        text: "How can Hyderabad families plan an evening fever visit?",
      },
      {
        type: "p",
        text: `Tiny Totz Kids Clinic is at ${addressInline()}. Evening consultations run ${clinic.hours.summary}, and the clinic is closed on Sunday. Families from Manikonda, Narsingi, Kokapet, Khajaguda, Lanco Hills, and the Financial District often travel after work, so allow extra time for evening traffic and call ${clinic.phoneDisplay} before you leave to confirm availability.`,
      },
      {
        type: "p",
        text: "For a sick child, bring a water bottle or small drink, a light change of clothes, and a second adult if possible so one person can hold the child while the other speaks to the doctor. If your child’s condition changes on the way, especially with the warning signs listed above, go to the nearest emergency department instead of continuing to the clinic.",
      },
      {
        type: "h2",
        text: "How can you reduce fever stress for the whole family?",
      },
      {
        type: "p",
        text: "Agree one person who keeps the notes so the story stays consistent across parents and grandparents. Decide in advance what would make you call the clinic or seek emergency care, and write it on the fridge. Having a plan makes a 2 a.m. decision calmer than relying on messages from relatives or social media groups.",
      },
      {
        type: "faq",
        items: [
          {
            question: "Should I give medicine as soon as my child feels warm?",
            answer:
              "Not always. Comfort and how the child looks matter more than the number. Speak to your paediatrician about whether any medicine is needed and what product and amount suit your child’s age and weight before giving anything.",
          },
          {
            question: "How long can a child’s fever last before seeing a doctor?",
            answer:
              "There is no single answer for every child. A fever that lasts more than two to three days, keeps returning, or comes with other worrying signs should be reviewed. A baby, or any child who looks unwell, should be seen sooner.",
          },
          {
            question: "Does a high temperature always mean a serious infection?",
            answer:
              "No. Some very high readings occur with simple viral illness, and some serious illnesses cause only modest fever. Behaviour, breathing, hydration, and alertness are better guides than the number alone.",
          },
          {
            question: "Can I send my child to school with a fever?",
            answer:
              "It is usually best to keep a child at home while feverish and until they are comfortable and eating and drinking again. Follow your school’s own policy and ask the paediatrician if you are unsure about return timing.",
          },
          {
            question: "What if my child gets a fever after vaccination?",
            answer:
              "Mild fever and fussiness can follow some vaccines. Contact the clinic for guidance, and seek urgent care if the child is very drowsy, has difficulty breathing, a seizure, or fever that is high or lasts longer than expected.",
          },
        ],
      },
    ],
  },
  {
    slug: "child-asthma-allergies-winter-care-hyderabad",
    title: "Child asthma and allergies: winter care tips for Hyderabad families",
    description:
      "Practical winter care for children with asthma or allergies in Hyderabad: triggers, symptom tracking, warning signs, and when to see a paediatrician in the evening.",
    category: "Allergies & Asthma",
    author: "Tiny Totz Kids Clinic",
    medicalReview: null,
    publishedOn: "2026-12-10",
    updatedOn: "2026-12-10",
    image: {
      src: "/images/services/allergies-asthma.webp",
      alt: "Child asthma and allergy care at Tiny Totz Kids Clinic in Hyderabad",
    },
    relatedServices: [
      "child-allergy-asthma",
      "common-childhood-illnesses",
      "well-child-visits",
    ],
    blocks: [
      {
        type: "p",
        text: "Childhood asthma is a long-term condition in which the airways in the lungs become sensitive and narrow when triggered, causing cough, wheeze, or breathing difficulty. Allergies, such as allergic rhinitis or reactions to certain foods, happen when the immune system reacts strongly to something that is usually harmless. Both conditions can flare when the weather changes, and winter is a common time for parents to notice more symptoms.",
      },
      {
        type: "p",
        text: "Hyderabad winters are mild compared with northern India, but cooler mornings, dust, indoor closed windows, and a rise in viral infections can still unsettle sensitive children. This article is general parent education from Tiny Totz Kids Clinic. It does not diagnose asthma or allergy, and it does not replace an examination and personal plan from Dr. Shilpa Reddy T.",
      },
      {
        type: "h2",
        text: "Why do asthma and allergy symptoms often increase in winter?",
      },
      {
        type: "p",
        text: "Cool, dry air can irritate the airways, and early morning temperature drops are a familiar trigger for coughing. Viral colds are more common when children gather indoors, and a cold is one of the most frequent reasons for an asthma flare. Dust mites in bedding, curtains, and soft toys also stay in the room more when windows remain shut.",
      },
      {
        type: "p",
        text: "Pollution, smoke from burning rubbish, and construction dust around growing parts of the city can add to the load. Not every child reacts in the same way. One child may cough at night after a cold, another may sneeze through every morning, and a third may have no change at all. Your own observations over several weeks are the most useful guide.",
      },
      {
        type: "h2",
        text: "What are the common signs of childhood asthma?",
      },
      {
        type: "p",
        text: "Asthma does not always look like dramatic wheezing. Some children mainly cough, especially at night or after running around. Watch for patterns rather than single events, and tell your paediatrician what you see.",
      },
      {
        type: "ul",
        items: [
          "A cough that is worse at night or in the early morning",
          "A whistling or wheezing sound when the child breathes out",
          "Cough or breathlessness with play, laughing, or crying",
          "Colds that regularly “go to the chest” and take weeks to clear",
          "Tiredness, or stopping activity earlier than other children",
          "Chest tightness described as “pain” or “heaviness” by older children",
        ],
      },
      {
        type: "p",
        text: "These signs can have other causes, so please do not label your child as asthmatic based on a list. A paediatrician looks at the history, listens to the chest, and decides whether further assessment or a longer period of observation is needed.",
      },
      {
        type: "h2",
        text: "How do allergies show up in children?",
      },
      {
        type: "p",
        text: "Allergic rhinitis often looks like a constantly blocked or runny nose, repeated sneezing, itchy eyes, and an itchy nose that a child rubs upward. Skin allergies and eczema may flare with dry winter air. Food allergies are different and can cause hives, swelling, vomiting, or breathing symptoms soon after eating a particular food.",
      },
      {
        type: "p",
        text: "If you suspect a food reaction, note exactly what was eaten, when symptoms began, and how long they lasted. Do not stop whole food groups on your own or run repeated home tests, because this can cause nutrition gaps and confusion. Bring your notes and photographs of skin changes to the visit so your paediatrician can assess the pattern.",
      },
      {
        type: "h2",
        text: "What common winter triggers can you reduce at home?",
      },
      {
        type: "p",
        text: "You cannot remove every trigger, but a few practical steps lower the load without turning the home into a laboratory. Pick the changes that fit your household and give them a few weeks before judging whether they help.",
      },
      {
        type: "ul",
        items: [
          "Wash bedsheets and pillow covers regularly in hot water and dry them fully in sunlight",
          "Dust with a damp cloth instead of a dry broom or duster that lifts particles into the air",
          "Limit soft toys on the bed and wash them often",
          "Avoid incense, mosquito coils, strong sprays, and smoke indoors",
          "Keep the child away from cigarette or beedi smoke at all times",
          "Open windows when outdoor air is clean, and close them during heavy dust or traffic hours",
          "Keep pets out of the child’s bedroom if pet dander seems to trigger symptoms",
        ],
      },
      {
        type: "h2",
        text: "How can you track symptoms in a way that helps the doctor?",
      },
      {
        type: "p",
        text: "A simple diary for two to four weeks can reveal patterns that memory misses. Use a notebook or a phone note and keep it short enough that you will actually continue. Record the date, the time of any cough, wheeze, or sneezing spell, what the child was doing, the weather, any cold symptoms, and any medicines that were already prescribed and given.",
      },
      {
        type: "p",
        text: "Also record nights disturbed, school days missed, and whether the child could keep up with play. These simple points tell the paediatrician how much the condition affects daily life, which matters as much as the exact sounds in the chest. Share the diary at the visit and ask what you should keep recording afterward.",
      },
      {
        type: "h2",
        text: "Which breathing warning signs need urgent care?",
      },
      {
        type: "p",
        text: "If your child already has a doctor’s asthma plan, follow it first. If not, or if the plan is not working, treat breathing difficulty as urgent. Do not wait for an evening appointment if you see any of the following.",
      },
      {
        type: "ul",
        items: [
          "Fast breathing with the skin pulling in between or under the ribs",
          "Difficulty speaking in full sentences, or being unable to feed or drink",
          "Blue or grey lips or face",
          "A child who is unusually drowsy, confused, or exhausted from breathing effort",
          "Wheeze or cough that is not easing despite the medicines the doctor has already prescribed",
          "Swelling of the lips, tongue, or face, or widespread hives after eating something",
          "Repeated vomiting with breathing symptoms after a suspected allergic trigger",
        ],
      },
      {
        type: "h2",
        text: "When should you book a paediatric visit for asthma or allergy concerns?",
      },
      {
        type: "p",
        text: "Book a visit if cough or wheeze keeps returning, wakes the child at night, limits play, or follows colds for weeks. Also book if sneezing and blocked nose last through the season, if skin flares are frequent, or if you suspect a food reaction. Early discussion helps your paediatrician work out whether the pattern needs a closer look or simply observation and trigger advice.",
      },
      {
        type: "p",
        text: "Children who already use prescribed inhalers or other medicines should still have regular reviews. Technique, spacer use, and the plan itself may need updating as the child grows. Please do not stop or change prescribed medicines on your own, and do not use a neighbour’s inhaler for your child.",
      },
      {
        type: "h2",
        text: "How should school and daycare be involved?",
      },
      {
        type: "p",
        text: "Teachers and carers should know what triggers your child’s symptoms and what to do if breathing becomes difficult. Share the doctor’s written plan, emergency contact numbers, and details of any medicine to be kept at school. Ask the school to let your child rest if symptoms appear instead of pushing on through sports.",
      },
      {
        type: "p",
        text: "Children with a known allergy should have clear instructions for canteen food, birthday treats, and school trips. Younger children cannot reliably protect themselves, so the adults around them need to understand the plan.",
      },
      {
        type: "h2",
        text: "What should a written winter plan include?",
      },
      {
        type: "p",
        text: "If your paediatrician has diagnosed asthma or a significant allergy, ask for a written plan that every caregiver can follow. It should list the child’s known triggers, the early signs that symptoms are starting, which prescribed medicines to use and when, and the exact signs that mean calling the clinic or going to emergency care. Keep a copy on the phone and another at school, and review it at each visit because it will change as your child grows.",
      },
      {
        type: "p",
        text: "Share the plan with grandparents and anyone who looks after your child during working hours. A plan only helps if everyone knows where it is.",
      },
      {
        type: "h2",
        text: "What helps Hyderabad families plan evening visits?",
      },
      {
        type: "p",
        text: `Tiny Totz Kids Clinic is at ${addressInline()}. Evening consultations run ${clinic.hours.summary}, and the clinic is closed on Sunday. Families from Manikonda, Narsingi, Kokapet, Khajaguda, Lanco Hills, and the Financial District often come after school and work, so a calm routine for the journey helps. Call ${clinic.phoneDisplay} to confirm your slot.`,
      },
      {
        type: "p",
        text: "Bring any inhalers, spacers, and previous prescriptions so the technique can be checked. Bring your symptom diary, photos of skin or rashes, and a list of foods eaten before any suspected reaction. If your child is struggling to breathe on the way, go to the nearest emergency department instead of continuing to the clinic.",
      },
      {
        type: "faq",
        items: [
          {
            question: "Is a night cough in winter always asthma?",
            answer:
              "No. A night cough can follow a cold, come from a blocked nose, or have other causes. If it keeps returning, disturbs sleep, or comes with wheeze, ask a paediatrician to examine your child.",
          },
          {
            question: "Can my child outgrow asthma or allergies?",
            answer:
              "Some children improve as they grow, and others carry symptoms longer. It is not possible to predict this for one child online, so regular reviews help the doctor adjust the plan over time.",
          },
          {
            question: "Should I keep my child indoors all winter?",
            answer:
              "Usually not. Active play is good for children, including those with asthma. Ask your paediatrician how to plan activity, warm-up, and what to do if symptoms appear during exercise.",
          },
          {
            question: "Are allergy tests needed for every child with a runny nose?",
            answer:
              "Not necessarily. Many children are assessed from history and examination. Your paediatrician will decide whether any test would change the plan before suggesting it.",
          },
          {
            question: "What should I do if my child has a reaction after eating?",
            answer:
              "If there is breathing difficulty, lip or tongue swelling, repeated vomiting, or the child seems very unwell, go to emergency care immediately. For milder reactions, note the food and timing and book a paediatric visit.",
          },
        ],
      },
    ],
  },
  {
    slug: "developmental-red-flags-paediatric-visit",
    title: "Developmental red flags worth discussing at a paediatric visit",
    description:
      "Learn which developmental red flags in speech, movement, social skills, and learning are worth raising with a paediatrician, with evening visit guidance in Hyderabad.",
    category: "Child Development",
    author: "Tiny Totz Kids Clinic",
    medicalReview: null,
    publishedOn: "2026-12-15",
    updatedOn: "2026-12-15",
    image: {
      src: "/images/services/developmental-concerns.webp",
      alt: "Developmental assessment and child development care at Tiny Totz Kids Clinic in Hyderabad",
    },
    relatedServices: [
      "developmental-assessment",
      "well-child-visits",
      "seizure-developmental-care",
    ],
    blocks: [
      {
        type: "p",
        text: "A developmental red flag is a sign that a child may be gaining skills in speech, movement, play, understanding, or social connection more slowly than expected, or losing a skill they once had. A red flag is not a diagnosis. It is a reason to ask a paediatrician to look more closely, because early attention helps families find support sooner.",
      },
      {
        type: "p",
        text: "Children develop at different speeds, and a wide range of timing can be ordinary. That is why parents often feel torn between worrying too much and waiting too long. This article is general parent education from Tiny Totz Kids Clinic. It cannot assess your child, and only an in-person assessment by Dr. Shilpa Reddy T or another qualified professional can say whether a concern needs further evaluation.",
      },
      {
        type: "h2",
        text: "What does child development actually include?",
      },
      {
        type: "p",
        text: "Development covers several areas that grow together. Gross motor skills involve sitting, crawling, and walking. Fine motor skills involve grasping, pinching, and later drawing. Language includes both understanding and speaking. Social and emotional development covers eye contact, shared smiles, play with others, and managing feelings. Learning and thinking skills cover curiosity, problem solving, and attention.",
      },
      {
        type: "p",
        text: "A child may be strong in one area and slower in another, and that alone does not always point to a problem. What matters most is the overall pattern and the direction of travel: is the child still moving forward, even if slowly, or has progress stalled?",
      },
      {
        type: "h2",
        text: "Which red flags are most important to raise?",
      },
      {
        type: "p",
        text: "The most important flag at any age is loss of a skill the child already had, such as speech, babbling, or the ability to walk or use hands. Raise this promptly rather than waiting for the next routine visit.",
      },
      {
        type: "ul",
        items: [
          "Losing words, sounds, or social skills the child used before",
          "Not responding to their name or to familiar voices",
          "Very little eye contact or shared smiling with caregivers",
          "No pointing, waving, or other gestures to share interest",
          "Persistent stiffness or floppiness in the arms, legs, or body",
          "Not bearing weight, sitting, or walking when other signs suggest they should be ready",
          "Seeming not to hear, or not to react to loud sounds",
          "Strong difficulty feeding, sucking, or swallowing that is not improving",
        ],
      },
      {
        type: "h2",
        text: "What speech and language signs should parents notice?",
      },
      {
        type: "p",
        text: "Speech is more than words. Watch how a child communicates overall: sounds, gestures, looking, pointing, and understanding simple instructions. A child who understands well but speaks few words may need a different approach from a child who seems not to understand what is said.",
      },
      {
        type: "ul",
        items: [
          "Little babbling or few varied sounds in infancy",
          "No words or few meaningful words when others of a similar age are using more",
          "Not following simple everyday instructions",
          "Speech that is very hard for family members to understand as the child gets older",
          "Repeating phrases without using them to communicate",
          "A child who seems to hear sometimes and not at other times, especially after ear infections",
        ],
      },
      {
        type: "p",
        text: "Multilingual homes are common in Hyderabad, with English, Telugu, and Hindi often used together. Hearing several languages can mean a child mixes words at first, but it should not be assumed to be the cause of a true delay. If you are worried, ask for an assessment instead of waiting.",
      },
      {
        type: "h2",
        text: "Which movement and coordination concerns are worth discussing?",
      },
      {
        type: "p",
        text: "Motor milestones have a wide ordinary range, but some signs deserve a closer look. Examples include a child who uses one side of the body much more than the other, who has very stiff or very floppy limbs, or who seems clumsy to a degree that affects play or daily tasks. Persistent toe walking, frequent falls, or difficulty climbing stairs can also be worth mentioning.",
      },
      {
        type: "p",
        text: "Parents sometimes hear that a child will walk when ready. That can be true, but it should follow an examination, not replace one. A paediatrician can check muscle tone, reflexes, and overall growth, and can advise whether physiotherapy or another specialist opinion would help.",
      },
      {
        type: "h2",
        text: "What social and behaviour signs should you share?",
      },
      {
        type: "p",
        text: "Social development shows up in how a child connects. Early signs include smiling back at you, enjoying simple back-and-forth games, and showing you things. In older children it includes sharing play, understanding feelings, and adapting to changes in routine.",
      },
      {
        type: "ul",
        items: [
          "Rarely looks at faces or seeks comfort from familiar adults",
          "Prefers to play alone almost all of the time and avoids other children",
          "Very strong distress with small changes in routine",
          "Repeated, intense movements or lining up objects in place of flexible play",
          "Extreme sensitivity to sounds, textures, or lights that disrupts daily life",
          "Frequent, severe tantrums that seem unusual for the child’s age and last a long time",
        ],
      },
      {
        type: "p",
        text: "Many of these signs are ordinary in some children at certain ages. Concern comes from how many occur together, how long they last, and how much they affect the child and family. A developmental assessment looks at the full picture and does not label a child from a single behaviour.",
      },
      {
        type: "h2",
        text: "When do seizures or unusual movements need attention?",
      },
      {
        type: "p",
        text: "Any suspected seizure, such as sudden stiffening, rhythmic jerking, staring spells with no response, or collapse, needs medical assessment. If a seizure lasts more than a few minutes, if the child is not waking up properly, or if breathing is affected, call emergency services or go to the nearest emergency department at once.",
      },
      {
        type: "p",
        text: "If you can safely do so, note what happened, how long it lasted, and what the child was doing beforehand. A short phone video can help the doctor, but please do not delay urgent care to film. Some families find it helpful to discuss seizures and development together, because they can be linked in some children and need a coordinated plan.",
      },
      {
        type: "h2",
        text: "How can you prepare for a developmental concern visit?",
      },
      {
        type: "p",
        text: "Preparation makes a short visit more useful. Think about what you have seen, when it began, and how it compares with siblings or cousins, without turning the comparison into pressure. Bring examples and, if possible, short videos of the behaviour or skill you are worried about.",
      },
      {
        type: "ul",
        items: [
          "Birth history, including prematurity, jaundice, or time in a neonatal unit",
          "Growth records and the vaccination card",
          "A list of milestones you remember, with approximate ages",
          "Short videos of speech, play, movement, or unusual episodes",
          "Reports from school, nursery, or therapists if any",
          "Details of hearing or vision checks already done",
          "A written list of your top three questions",
        ],
      },
      {
        type: "h2",
        text: "What happens after a developmental assessment?",
      },
      {
        type: "p",
        text: "The outcome depends on the child. Some visits end with reassurance and a plan to review in a few months. Others lead to a hearing or vision check, therapy referral, a school support plan, or an opinion from another specialist. A good plan is practical and has clear next steps, so you know who to contact and what to try at home between visits.",
      },
      {
        type: "p",
        text: "Early support is not about labelling a child. It is about giving the child the best chance to build skills with help that suits them. Many families feel relief once they have a plan, even if the process takes time.",
      },
      {
        type: "h2",
        text: "How can you support development at home while you wait?",
      },
      {
        type: "p",
        text: "Everyday routines are powerful. Talk to your child during bathing, meals, and travel, name objects, and respond to every sound and gesture as if it were a conversation. Read picture books together, sing, and give plenty of floor time for rolling, crawling, climbing, and play with safe household items.",
      },
      {
        type: "p",
        text: "These habits support every child and do not replace an assessment if you have a concern. Try to keep screens to a minimum in the early years, because live interaction with a caring adult teaches far more than a video does.",
      },
      {
        type: "h2",
        text: "How can Hyderabad families book an evening visit?",
      },
      {
        type: "p",
        text: `Tiny Totz Kids Clinic is at ${addressInline()}. Evening consultations run ${clinic.hours.summary}, and the clinic is closed on Sunday. Families from Manikonda, Narsingi, Kokapet, Khajaguda, Lanco Hills, and the Financial District often prefer a quieter evening slot for developmental concerns, because there is more time to talk. Call ${clinic.phoneDisplay} to confirm the day and time, and mention that you want to discuss development so enough time is kept.`,
      },
      {
        type: "faq",
        items: [
          {
            question: "Should I wait if my child is a late talker?",
            answer:
              "Some late talkers catch up, but waiting without assessment can delay help for those who need it. Ask a paediatrician to check hearing, understanding, and overall development instead of assuming the child will simply catch up.",
          },
          {
            question: "Does screen time cause developmental delay?",
            answer:
              "Heavy screen use can reduce time for talking, play, and movement, which are important for learning. It is one factor to discuss, not a single explanation for every delay. Ask your paediatrician for practical limits that fit your family.",
          },
          {
            question: "Is it normal to compare my child with other children?",
            answer:
              "It is natural to notice differences, but children vary widely. Use comparisons as a prompt to ask questions, not as proof of a problem, and let a professional assessment guide your next steps.",
          },
          {
            question: "At what age can developmental concerns be assessed?",
            answer:
              "Concerns can be discussed at any age, including infancy. Routine well-child visits are a good time to ask, and you do not need to wait for a particular birthday to raise a worry.",
          },
          {
            question: "Can a paediatrician diagnose conditions at one visit?",
            answer:
              "A first visit usually gathers history and examines the child. Some conditions need more than one visit, observation over time, or input from other specialists before a clear conclusion is reached.",
          },
        ],
      },
    ],
  },
  {
    slug: "cough-cold-season-children-hyderabad",
    title: "Cough and cold season: how parents in Hyderabad can prepare",
    description:
      "How Hyderabad parents can prepare for cough and cold season: home care basics, warning signs, hygiene habits, and when to book a paediatric evening visit.",
    category: "Common Childhood Illnesses",
    author: "Tiny Totz Kids Clinic",
    medicalReview: null,
    publishedOn: "2026-12-20",
    updatedOn: "2026-12-20",
    image: {
      src: "/images/clinic/paediatric-consultation-room-hyderabad.webp",
      alt: "Paediatric consultation room at Tiny Totz Kids Clinic in Hyderabad for cough and cold care",
    },
    relatedServices: [
      "common-childhood-illnesses",
      "child-allergy-asthma",
      "child-vaccination",
    ],
    blocks: [
      {
        type: "p",
        text: "A common cold is a mild viral infection of the nose and throat that causes a runny or blocked nose, sneezing, a sore throat, and often a cough. Cough is the body’s way of clearing the airways, and it can come from a cold, an allergy, irritation from dust or smoke, or a chest infection. Most coughs and colds in children are caused by viruses and settle with rest, fluids, and time.",
      },
      {
        type: "p",
        text: "Young children can have many colds in a year, especially after joining school or daycare. That does not always mean the immune system is weak. It usually means the child is meeting new germs for the first time. This article is general parent education from Tiny Totz Kids Clinic. It cannot diagnose your child, and it does not replace an examination by Dr. Shilpa Reddy T.",
      },
      {
        type: "h2",
        text: "Why do children catch so many coughs and colds?",
      },
      {
        type: "p",
        text: "Hundreds of viruses can cause cold symptoms, and a child’s body has to meet many of them before it builds wide protection. Close contact in classrooms, school buses, play areas, and crowded apartment lifts makes spread easy. Young children also touch their faces and share toys often, so germs travel quickly.",
      },
      {
        type: "p",
        text: "Cooler mornings and evenings, changes in humidity, and more time spent indoors can add to the number of infections around the same time. Seasonal pollen and dust may also keep a child’s nose irritated, which can look like a cold that never ends.",
      },
      {
        type: "h2",
        text: "How long does a typical cold last in children?",
      },
      {
        type: "p",
        text: "Many colds peak in the first few days and then slowly improve over a week or so. A cough can linger longer than the other symptoms, sometimes for a couple of weeks, especially at night. Children often seem well and playful while the cough fades, which is reassuring.",
      },
      {
        type: "p",
        text: "What is more concerning is a cold that seems to get worse after a few days, a fever that returns after settling, or a cough that keeps going for weeks without any improvement. Those patterns are worth discussing with a paediatrician.",
      },
      {
        type: "h2",
        text: "What home care helps a child with a cold?",
      },
      {
        type: "p",
        text: "Home care focuses on comfort and hydration. The aim is to help the child eat, drink, sleep, and breathe more easily while the infection runs its course. There is no quick cure that removes a viral cold, and heavy reliance on remedies can sometimes do more harm than good.",
      },
      {
        type: "ul",
        items: [
          "Offer plenty of fluids in small, regular amounts",
          "Let the child rest and keep activity gentle until they feel better",
          "Use saline nose drops or spray as advised for the child’s age to loosen blocked noses",
          "Raise the head of the bed slightly for older children if a doctor agrees",
          "Keep the air free of smoke, incense, strong sprays, and mosquito coils",
          "Offer warm, easy-to-digest meals and do not force food",
          "Wash hands and wipe surfaces so the rest of the family stays well",
        ],
      },
      {
        type: "h2",
        text: "Which cough and cold medicines should parents be careful with?",
      },
      {
        type: "p",
        text: "Many over-the-counter cough and cold products are not suitable for young children and may carry risks. Parents should not give cough syrups, decongestants, or combination products to a small child without speaking to a paediatrician first. Honey is sometimes mentioned online, but it is not safe for babies under one year, so please ask before using it.",
      },
      {
        type: "p",
        text: "Antibiotics do not work against viruses. Asking for them for every cold can cause side effects and does not help recovery. If your child needs any medicine, the paediatrician will decide the right choice and amount after an examination. Please avoid giving leftover prescriptions from an earlier illness or from another child.",
      },
      {
        type: "h2",
        text: "Which cough and cold warning signs need urgent attention?",
      },
      {
        type: "p",
        text: "Most colds are mild, but a few signs suggest that breathing is affected or that the infection is more serious. If you notice any of these, seek urgent care rather than waiting for the next routine appointment.",
      },
      {
        type: "ul",
        items: [
          "Fast breathing, noisy breathing, or the skin pulling in around the ribs or neck",
          "Blue or grey colour around the lips or face",
          "A baby who cannot feed properly because of a blocked nose or breathlessness",
          "Wheezing or a whistling sound with each breath",
          "A cough with a high fever that does not settle, or a child who looks very unwell",
          "Very sleepy, floppy, or hard to wake",
          "Signs of dehydration, such as few wet nappies, dry mouth, or no tears",
          "A sudden coughing or choking episode after a child may have swallowed a small object or food",
        ],
      },
      {
        type: "h2",
        text: "When is a paediatric visit sensible for a cough or cold?",
      },
      {
        type: "p",
        text: "A visit is sensible when the illness is not following the usual pattern or when parents feel uneasy. Young babies with cough and cold deserve earlier review than older children, because their small airways can become blocked quickly and they depend on their noses for feeding.",
      },
      {
        type: "ul",
        items: [
          "A baby in the first few months of life with cough, blocked nose, or fever",
          "Cough that lasts beyond two to three weeks without improvement",
          "Cough that wakes the child most nights, or is triggered by play or laughing",
          "Ear pain, discharge, or repeated ear tugging",
          "A very sore throat with difficulty swallowing or drooling",
          "A child with asthma, heart disease, or another long-term condition who gets a cold",
          "Many colds close together that seem to affect growth, sleep, or school attendance",
        ],
      },
      {
        type: "h2",
        text: "How can allergies be mistaken for repeated colds?",
      },
      {
        type: "p",
        text: "A runny nose that lasts for weeks, with sneezing, itchy eyes, and clear discharge, may be allergic rather than infectious. Children with allergic rhinitis often rub their noses, sniff throughout the day, and have a night cough from mucus dripping down the throat. Fever is usually not part of that picture.",
      },
      {
        type: "p",
        text: "Cough that appears with wheeze or breathlessness can also be linked to asthma. If symptoms follow a pattern, such as every morning or after exposure to dust, tell your paediatrician. A diary of when symptoms start and what the child was doing can help separate repeated infection from allergy or asthma.",
      },
      {
        type: "h2",
        text: "What habits reduce the spread of coughs and colds?",
      },
      {
        type: "p",
        text: "No habit prevents every cold, but simple routines lower the number of infections moving around a family. Teach children to cough or sneeze into the elbow, wash hands before eating and after coming home, and avoid sharing cups and towels. Adults need to follow the same habits, because children copy what they see.",
      },
      {
        type: "ul",
        items: [
          "Wash hands with soap and water, especially before meals and after school",
          "Keep a sick child at home until they feel better and are eating and drinking",
          "Let fresh air into rooms when outdoor air quality is good",
          "Encourage regular sleep, active play, and a balanced diet",
          "Keep recommended vaccinations up to date, and ask your paediatrician what applies to your child",
          "Avoid smoking indoors or near children",
        ],
      },
      {
        type: "p",
        text: "Vaccines protect against certain serious infections, though they do not prevent every cold. Please check your child’s vaccination record at a routine visit and ask your paediatrician which vaccines are appropriate and when, rather than relying on forwarded schedules.",
      },
      {
        type: "h2",
        text: "How should you care for a baby or toddler with a blocked nose?",
      },
      {
        type: "p",
        text: "Babies breathe mainly through the nose, so a blocked nose can make feeding and sleeping hard. Offer feeds more often in smaller amounts, hold the baby upright after feeds, and ask your paediatrician to show you how to use saline drops gently. Avoid pushing cotton buds or sharp objects into small noses.",
      },
      {
        type: "p",
        text: "Watch feeding closely. A baby who tires quickly at the breast or bottle, or who breathes fast while feeding, needs review soon.",
      },
      {
        type: "h2",
        text: "How can Hyderabad families plan an evening visit?",
      },
      {
        type: "p",
        text: `Tiny Totz Kids Clinic is at ${addressInline()}. Evening consultations run ${clinic.hours.summary}, and the clinic is closed on Sunday. Families from Manikonda, Narsingi, Kokapet, Khajaguda, Lanco Hills, and the Financial District often come after work or school, so build in time for traffic. Call ${clinic.phoneDisplay} before leaving to confirm the slot.`,
      },
      {
        type: "p",
        text: "Bring a short note of when symptoms began, any fever readings, fluids taken, and medicines already given. If your child’s breathing becomes difficult on the way, go to the nearest emergency department rather than continuing to the clinic.",
      },
      {
        type: "faq",
        items: [
          {
            question: "Is green nasal discharge a sign of infection that needs antibiotics?",
            answer:
              "Not by itself. Colour can change during an ordinary viral cold. The duration of illness, fever, and how the child looks matter more, so ask a paediatrician if you are unsure.",
          },
          {
            question: "Can I send my child to school with a mild cold?",
            answer:
              "A child with a mild cold who is playful, eating, and drinking may be able to attend, but a child with fever or marked tiredness should rest at home. Follow your school’s policy and ask your doctor if unsure.",
          },
          {
            question: "Why does my child cough more at night?",
            answer:
              "Lying flat lets mucus collect at the back of the throat, and airways can be more sensitive at night. If the cough is frequent or comes with wheeze, ask your paediatrician to check for allergy or asthma.",
          },
          {
            question: "Are steam and home remedies safe for small children?",
            answer:
              "Hot steam can cause burns and is not advised for young children. Please check with your paediatrician before using any home remedy, especially for babies.",
          },
          {
            question: "How many colds a year are normal for a child?",
            answer:
              "Several colds a year are common for young children, especially in group care. If infections are very frequent, severe, or affect growth or sleep, discuss it at a paediatric visit.",
          },
        ],
      },
    ],
  },
  {
    slug: "picky-eating-toddler-nutrition-paediatric-guide",
    title: "Picky eating and toddler nutrition: what a paediatric visit covers",
    description:
      "Why toddlers become picky eaters, what a paediatric nutrition visit reviews, and practical mealtime tips for Hyderabad parents. Evening clinic near Manikonda.",
    category: "Child Nutrition",
    author: "Tiny Totz Kids Clinic",
    medicalReview: null,
    publishedOn: "2026-12-25",
    updatedOn: "2026-12-25",
    image: {
      src: "/images/services/nutrition-assessment.webp",
      alt: "Child nutrition assessment and toddler feeding advice at Tiny Totz Kids Clinic in Hyderabad",
    },
    relatedServices: ["child-nutrition", "well-child-visits", "obesity-puberty"],
    blocks: [
      {
        type: "p",
        text: "Picky eating is a common stage in which a toddler accepts only a small range of foods, refuses new ones, or eats very little at some meals. It often appears between the first and third birthdays, when growth slows compared with infancy and children begin to assert their independence. For most families it is a phase, though it can feel very stressful.",
      },
      {
        type: "p",
        text: "Toddler nutrition means making sure a child gets enough energy, protein, vitamins, and minerals to grow and learn, even when mealtimes are unpredictable. This article is general parent education from Tiny Totz Kids Clinic. It cannot assess your child’s growth, and it does not replace a personal plan from Dr. Shilpa Reddy T after examination.",
      },
      {
        type: "h2",
        text: "Why do toddlers become picky eaters?",
      },
      {
        type: "p",
        text: "After the rapid growth of the first year, a toddler’s appetite naturally falls and becomes irregular. A child may eat well at one meal and almost nothing at the next. Wariness of new foods is also a normal developmental stage, and a child may need to see, smell, and touch a food many times before tasting it.",
      },
      {
        type: "p",
        text: "Toddlers also discover that they can say no, and food is one of the first areas where they test it. Pressure, bribes, or battles at the table often make refusal stronger. Understanding that this is a stage helps parents respond with patience instead of worry.",
      },
      {
        type: "h2",
        text: "How can you tell normal picky eating from a real concern?",
      },
      {
        type: "p",
        text: "The most helpful question is whether the child is growing and active. A toddler who eats a limited range but is energetic, gaining weight along their own growth curve, and developing normally is usually following a common pattern. A paediatrician checks this by measuring weight and height and plotting them over time.",
      },
      {
        type: "ul",
        items: [
          "Weight or height that has stopped increasing or is falling away from the child’s usual pattern",
          "Refusing entire food groups for a long period, such as all vegetables and all proteins",
          "Choking, gagging, or coughing at most meals",
          "Frequent vomiting with feeds",
          "Extreme distress or panic around mealtimes",
          "Marked tiredness, pale skin, or very low energy",
          "Accepting fewer than a handful of foods in total",
        ],
      },
      {
        type: "h2",
        text: "What does a paediatric nutrition visit usually cover?",
      },
      {
        type: "p",
        text: "A nutrition visit starts with a conversation about what a typical day of eating looks like, including milk, snacks, juice, and drinks. The doctor will also ask about birth history, previous illnesses, bowel habits, sleep, and family patterns. Weight and height are measured and compared with growth charts to see how your child is progressing.",
      },
      {
        type: "p",
        text: "The paediatrician may also examine the child for signs of low iron, poor growth, or other health issues, and may advise tests only if there is a reason. You should leave with a practical plan for meals and snacks and a clear idea of what to watch and when to return. It is not a place for judgement or comparison with other families.",
      },
      {
        type: "h2",
        text: "What should you bring and track before the visit?",
      },
      {
        type: "p",
        text: "A short food diary across three to five days, including a weekend, shows more than a single recalled day. Write down what was offered and what was actually eaten, not what you hoped for. Note milk volume, juice, and snacks, because liquid calories often reduce appetite for meals.",
      },
      {
        type: "ul",
        items: [
          "A three to five day food and drink diary with approximate amounts",
          "Previous growth measurements and the vaccination card",
          "Details of any supplements or tonics already given",
          "A list of foods the child accepts, refuses, or reacts to",
          "Information on bowel habits and any tummy pain",
          "A note on meal setting, such as screens, seating, and who feeds the child",
          "Your main worries and what you have already tried",
        ],
      },
      {
        type: "h2",
        text: "Which everyday mealtime habits help picky eaters?",
      },
      {
        type: "p",
        text: "A calm routine works better than clever tricks. Offer regular meals and planned snacks at similar times, so the child arrives at the table hungry but not exhausted. Parents choose what, when, and where food is offered, and the child decides how much to eat from what is on offer.",
      },
      {
        type: "ul",
        items: [
          "Sit together at the table and eat the same foods when possible",
          "Offer small portions and let the child ask for more",
          "Serve one familiar food alongside new ones every time",
          "Repeat a new food many times without pressure, as acceptance can take many tries",
          "Keep meals to a reasonable length, and end calmly if the child is not eating",
          "Avoid bribes, punishments, and praise that makes eating feel like a performance",
          "Involve the child in washing vegetables or choosing from healthy options",
        ],
      },
      {
        type: "h2",
        text: "How do screens, milk, and snacks affect appetite?",
      },
      {
        type: "p",
        text: "Screens during meals distract a child from hunger and fullness signals, and often lead to spoon-feeding without awareness. Many families in busy city households rely on a video to get food in, which can work in the short term but makes mealtime harder to manage later. Gradually shifting to screen-free meals is worth discussing with your paediatrician.",
      },
      {
        type: "p",
        text: "Large amounts of milk or juice can fill a small stomach and leave little room for food. Constant grazing on biscuits, chips, or sweet snacks has the same effect. Ask the doctor about sensible amounts of milk for your toddler’s age and how to space snacks so that the child is ready to eat at meals.",
      },
      {
        type: "h2",
        text: "What about vitamins, tonics, and appetite boosters?",
      },
      {
        type: "p",
        text: "Many families are offered appetite syrups or multivitamins by relatives or shops. Please do not start supplements on your own. Some children do need specific nutrients, such as iron or vitamin D, when the history and examination suggest it, but this should be a doctor’s decision, not a routine for every picky eater.",
      },
      {
        type: "p",
        text: "Too many supplements can cause problems, and they cannot replace regular family meals. If you are already giving any product, bring the bottle to the visit so the paediatrician can see what it contains and decide whether it is needed.",
      },
      {
        type: "h2",
        text: "When can food refusal point to a medical problem?",
      },
      {
        type: "p",
        text: "Most toddler food refusal is behavioural, but sometimes a medical issue sits behind it. Reflux, constipation, allergies, swallowing difficulty, or oral problems can make eating uncomfortable. Sensory sensitivities, where a child strongly dislikes certain textures or smells, can also limit variety and may need specialised support.",
      },
      {
        type: "p",
        text: "If your child gags often, takes a very long time to chew, avoids all lumpy foods past the usual age, or seems to be in pain after eating, tell your paediatrician. Bring photos or videos of mealtime if you can, because problems are not always visible in a clinic room.",
      },
      {
        type: "h2",
        text: "How is toddler nutrition linked to later growth and weight?",
      },
      {
        type: "p",
        text: "Eating habits formed in the early years often carry into later childhood. A calm, responsive approach to feeding helps children trust their own hunger and fullness cues, which supports healthy weight. Pressure to finish plates or frequent use of sweets as rewards can have the opposite effect.",
      },
      {
        type: "p",
        text: "Some children eat too much rather than too little, and concerns about weight gain are also valid at a nutrition visit. The paediatrician will look at the whole growth pattern and discuss practical steps for the family, without blame and without strict diets for small children.",
      },
      {
        type: "h2",
        text: "How can family meals suit Indian home cooking?",
      },
      {
        type: "p",
        text: "You do not need special toddler food. Dal, rice, roti, idli, curd, eggs if your family eats them, vegetables, fruit, and soft home-cooked dishes can all form a balanced plate when served in suitable textures. Offer the family meal with less spice and salt, and keep the pieces soft and small enough to be safe for a young child.",
      },
      {
        type: "p",
        text: "If your family follows a vegetarian diet or has food restrictions, tell the paediatrician so protein, iron, and other needs can be discussed realistically. Grandparents often feed toddlers during the day, so share the plan with them kindly, because consistent routines help children more than perfect menus.",
      },
      {
        type: "h2",
        text: "How can Hyderabad families book a nutrition visit?",
      },
      {
        type: "p",
        text: `Tiny Totz Kids Clinic is at ${addressInline()}. Evening consultations run ${clinic.hours.summary}, and the clinic is closed on Sunday. Families from Manikonda, Narsingi, Kokapet, Khajaguda, Lanco Hills, and the Financial District can plan a visit after work or school. Call ${clinic.phoneDisplay} to confirm a slot, and tell the team you want to discuss feeding so enough time is set aside.`,
      },
      {
        type: "faq",
        items: [
          {
            question: "At what age does picky eating usually begin?",
            answer:
              "It often begins in the second year of life as growth slows and independence grows. Many children improve gradually, though the pace differs from child to child.",
          },
          {
            question: "Should I force my toddler to finish the plate?",
            answer:
              "Pressure usually makes refusal worse and can harm the child’s ability to recognise fullness. Offer balanced portions, stay calm, and let the child decide how much to eat from what you serve.",
          },
          {
            question: "Is it all right if my toddler skips a meal?",
            answer:
              "An occasional skipped meal is common in toddlers. Look at intake over several days and at growth rather than at one meal, and ask a paediatrician if you are worried.",
          },
          {
            question: "Does my picky eater need supplements?",
            answer:
              "Not automatically. Some children benefit from specific nutrients, but this should be decided by a doctor after reviewing diet and growth, not guessed from a shop shelf.",
          },
          {
            question: "When should I see a paediatrician about my child’s eating?",
            answer:
              "Seek advice if growth is slowing, the child seems unusually tired, gags or chokes often, vomits with feeds, or accepts very few foods. You can also book a visit simply because mealtimes are causing ongoing stress.",
          },
        ],
      },
    ],
  },
];
