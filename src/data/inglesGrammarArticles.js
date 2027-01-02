const EN = s => ({ es: s, en: s, ca: s })
// Opciones iguales en los tres idiomas: en un examen de inglés las
// respuestas son inglés y no se traducen.
const O = a => ({ es: a, en: a, ca: a })
function q(id, nivel, pregunta, opciones, correcta, emoji, explicacion) {
  return { id, nivel, pregunta, opciones, correcta, emoji, explicacion }
}

const TODAS = [
  q('ar-01', 'primaria', EN('Choose the correct article: "___ apple a day keeps the doctor away."'),
    { es: ['A', 'An', 'The', '—'], en: ['A', 'An', 'The', '—'], ca: ['A', 'An', 'The', '—'] },
    1, '🍎', EN('Use "an" before words starting with a vowel SOUND: an apple, an egg, an orange. The word "apple" starts with the vowel /æ/.')),

  q('ar-02', 'primaria', EN('You have one cat and one sofa. Choose: "___ cat is sleeping on ___ sofa."'),
    { es: ['A / a', 'The / the', 'A / the', 'An / a'], en: ['A / a', 'The / the', 'A / the', 'An / a'], ca: ['A / a', 'The / the', 'A / the', 'An / a'] },
    1, '🐱', EN('Use "the" when referring to something already known or specific. If you say "the cat / the sofa", the listener knows which one you mean.')),

  q('ar-03', 'primaria', EN('"Yesterday I saw ___ dog I had never seen before. ___ dog was very friendly."'),
    { es: ['the / A', 'a / The', 'a / A', 'the / The'], en: ['the / A', 'a / The', 'a / A', 'the / The'], ca: ['the / A', 'a / The', 'a / A', 'the / The'] },
    1, '🐶', EN('First mention (unknown): "a dog". Second mention (now known): "the dog". This is the classic a → the rule.')),

  q('ar-04', 'primaria', EN('Which sentence is correct?'),
    {
      es: ['She is a honest person.', 'She is an honest person.', 'She is honest a person.', 'She is honest person.'],
      en: ['She is a honest person.', 'She is an honest person.', 'She is honest a person.', 'She is honest person.'],
      ca: ['She is a honest person.', 'She is an honest person.', 'She is honest a person.', 'She is honest person.'],
    },
    1, '🤝', EN('"Honest" starts with a silent H — the first SOUND is a vowel /ɒ/. So use "an": an honest person, an hour, an honour.')),

  q('ar-05', 'primaria', EN('Which sentence uses "a/an" correctly?'),
    { es: ['He is an doctor.', 'He is a engineer.', 'He is an engineer.', 'He is the engineer.'], en: ['He is an doctor.', 'He is a engineer.', 'He is an engineer.', 'He is the engineer.'], ca: ['He is an doctor.', 'He is a engineer.', 'He is an engineer.', 'He is the engineer.'] },
    2, '👷', EN('"Engineer" starts with the vowel sound /e/, so use "an". Use a/an with jobs when not referring to a specific person: "She is a teacher."')),

  q('ar-06', 'primaria', EN('Which sentence has NO article (zero article)?'),
    { es: ['I like the music.', 'I like a music.', 'I like music.', 'I like an music.'], en: ['I like the music.', 'I like a music.', 'I like music.', 'I like an music.'], ca: ['I like the music.', 'I like a music.', 'I like music.', 'I like an music.'] },
    2, '🎵', EN('No article with uncountable nouns used in a general sense: "I like music", "I love coffee", "Water is important". Use "the" only when specific: "The music at the party was loud."')),

  q('ar-07', 'eso', EN('"___ sun rises in ___ east." Choose correctly.'),
    { es: ['A / the', 'The / the', 'The / an', 'A / an'], en: ['A / the', 'The / the', 'The / an', 'A / an'], ca: ['A / the', 'The / the', 'The / an', 'A / an'] },
    1, '🌅', EN('Use "the" with: unique things (the sun, the moon, the sky), directions (the north, the east), oceans and rivers (the Thames).')),

  q('ar-08', 'eso', EN('"She plays ___ piano." vs "She plays ___ football." Choose correctly.'),
    { es: ['the / the', 'a / a', 'the / —', '— / the'], en: ['the / the', 'a / a', 'the / —', '— / the'], ca: ['the / the', 'a / a', 'the / —', '— / the'] },
    2, '🎹', EN('Musical instruments: use "the" (play the piano, the guitar). Sports and games: no article (play football, play chess, play tennis).')),

  q('ar-09', 'eso', EN('"___ Amazon is ___ longest river in South America."'),
    { es: ['An / a', 'The / the', 'A / the', 'The / a'], en: ['An / a', 'The / the', 'A / the', 'The / a'], ca: ['An / a', 'The / the', 'A / the', 'The / a'] },
    1, '🌊', EN('"The" with rivers (the Amazon, the Nile) and with superlatives (the longest, the best, the most expensive).')),

  q('ar-10', 'eso', EN('Which sentence is correct?'),
    { es: ['I speak the Spanish.', 'I speak a Spanish.', 'I speak Spanish.', 'I speak an Spanish.'], en: ['I speak the Spanish.', 'I speak a Spanish.', 'I speak Spanish.', 'I speak an Spanish.'], ca: ['I speak the Spanish.', 'I speak a Spanish.', 'I speak Spanish.', 'I speak an Spanish.'] },
    2, '🗣️', EN('No article with languages: "I speak Spanish/English/French." Also no article with subjects: "I study maths/history/science."')),

  q('ar-11', 'eso', EN('"I had ___ breakfast and then went to ___ school."'),
    { es: ['a / the', 'the / the', '— / —', 'a / a'], en: ['a / the', 'the / the', '— / —', 'a / a'], ca: ['a / the', 'the / the', '— / —', 'a / a'] },
    2, '🏫', EN('No article with meals (breakfast, lunch, dinner) or institutions used for their purpose (school, hospital, prison, church, university): "go to school", "go to hospital".')),

  q('ar-12', 'eso', EN('"It is ___ university in ___ United Kingdom."'),
    { es: ['an / the', 'a / the', 'a / an', 'a / a'], en: ['an / the', 'a / the', 'a / an', 'a / a'], ca: ['an / the', 'a / the', 'a / an', 'a / a'] },
    1, '🎓', EN('"University" starts with the sound /juː/ (a consonant sound, like "you"), so use "a". Countries with "Kingdom/States/Republic/Union" take "the": the United Kingdom, the USA.')),

  q('ar-13', 'eso', EN('Which noun NEEDS "the"?'),
    { es: ['Nile (river)', 'Mount Everest', 'Italy', 'London'], en: ['Nile (river)', 'Mount Everest', 'Italy', 'London'], ca: ['Nile (river)', 'Mount Everest', 'Italy', 'London'] },
    0, '🏞️', EN('Rivers take "the": the Nile, the Amazon, the Thames. Single mountains: no article (Mount Everest, Ben Nevis). Countries/cities: no article (Italy, London).')),

  q('ar-14', 'eso', EN('"___ rich should pay more taxes." (general statement about rich people)'),
    { es: ['A', 'An', 'The', '—'], en: ['A', 'An', 'The', '—'], ca: ['A', 'An', 'The', '—'] },
    2, '💰', EN('"The" + adjective can refer to a whole group of people: the rich (=rich people), the poor, the elderly, the unemployed. This is always plural in meaning.')),

  q('ar-15', 'eso', EN('"___ Eiffel Tower is in Paris." Choose the article.'),
    { es: ['A', 'An', 'The', '—'], en: ['A', 'An', 'The', '—'], ca: ['A', 'An', 'The', '—'] },
    2, '🗼', EN('"The" is used with named landmarks and unique buildings: the Eiffel Tower, the Colosseum, the Louvre, the White House. There is only one, so it is "the".')),

  q('ar-16', 'primaria', EN("Complete: \"She is ___ teacher.\""),
    O(["a","an","the","no article"]),
    0, '👩‍🏫', EN("Jobs take a/an in English even though Spanish uses no article: \"es profesora\" → \"she is A teacher\".")),

  q('ar-17', 'primaria', EN("Complete: \"I ate ___ apple.\""),
    O(["a","an","the","no article"]),
    1, '🍎', EN("\"Apple\" starts with a vowel sound, so it takes \"an\": an apple, an orange, an egg.")),

  q('ar-18', 'primaria', EN("When do we use \"an\"?"),
    O(["Before a vowel letter","Before a vowel SOUND","Before plurals","Before verbs"]),
    1, '🔊', EN("It is about sound, not spelling: \"an hour\" (silent h) but \"a university\" (it sounds \"yu\").")),

  q('ar-19', 'primaria', EN("Complete: \"___ sun is a star.\""),
    O(["A","An","The","No article"]),
    2, '☀️', EN("There is only one sun, and \"the\" is what marks something unique: the sun, the moon, the sky.")),

  q('ar-20', 'primaria', EN("Complete: \"I like ___ music.\""),
    O(["a","an","the","no article"]),
    3, '🎵', EN("Talking in general about something uncountable takes no article: \"I like music\", not \"the music\".")),

  q('ar-21', 'primaria', EN("Complete: \"It takes ___ hour to get there.\""),
    O(["a","an","the","no article"]),
    1, '⏰', EN("The h in \"hour\" is silent, so it starts with a vowel SOUND: \"an hour\".")),

  q('ar-22', 'primaria', EN("Complete: \"I saw a cat. ___ cat was black.\""),
    O(["A","An","The","No article"]),
    2, '🐈', EN("First mention: a/an. From then on we know which one it is, so it becomes \"the\".")),

  q('ar-23', 'primaria', EN("Complete: \"___ dogs are friendly animals.\""),
    O(["The","A","An","No article"]),
    3, '🐕', EN("Plurals used in a general sense take no article: \"dogs are friendly\", not \"the dogs\".")),

  q('ar-24', 'eso', EN("Why is it \"a university\" and not \"an university\"?"),
    O(["University is a masculine word","It starts with a consonant sound (/juː/)","It is a long word","It is a place"]),
    1, '🎓', EN("\"University\" is written with a vowel but pronounced \"yu-\", which is a consonant sound. The rule follows the ear, not the eye.")),

  q('ar-25', 'eso', EN("In which sentence does the gap need NO article?"),
    O(["She plays ___ piano.","He is ___ engineer.","We go to ___ school by bus.","Close ___ door, please."]),
    2, '🏫', EN("With school, hospital, church or prison, no article means the PURPOSE (going to study), not the building.")),
  q('ar-40', 'primaria', EN('Complete: "He is ___ university student."'),
    O(['an', 'a', 'the', 'no article']),
    1, '🎓',
    EN('"University" starts with a vowel LETTER but a consonant SOUND: you-niversity. The rule follows the sound, not the spelling, so it takes "a". Same with "a European country" and "a one-way street".')),
  q('ar-41', 'primaria', EN('Why is it "an hour" and not "a hour"?'),
    O(['It is a mistake', 'Because the h is silent, so it starts with a vowel sound', 'Because hour is a long word', 'Because it is about time']),
    1, '⏰',
    EN('The h in "hour" is not pronounced, so the word begins with a vowel sound: an hour, an honest man, an honour. But in "a house" or "a hotel" the h IS pronounced, so it takes "a".')),
  q('ar-42', 'primaria', EN('Complete: "___ Everest is the highest mountain in the world."'),
    O(['The', 'A', 'An', 'No article']),
    3, '⛰️',
    EN('Single mountains take no article: Everest, Kilimanjaro. But mountain RANGES do: the Alps, the Andes, the Pyrenees. The same split works for lakes (Lake Como) and rivers (the Nile).')),
  q('ar-43', 'primaria', EN('Complete: "She plays ___ piano very well."'),
    O(['a', 'an', 'the', 'no article']),
    2, '🎹',
    EN('Musical instruments take "the": play the piano, the guitar, the violin. But sports take no article at all: play football, play tennis. It is worth learning the two together because they look alike.')),
  q('ar-44', 'primaria', EN('Complete: "I go to ___ school by bus."'),
    O(['a', 'the', 'no article', 'an']),
    2, '🏫',
    EN('No article when you mean the activity itself: go to school (to study), go to bed (to sleep), go to work. You add "the" only when you mean the building: "I went to the school to fix the roof."')),
  q('ar-45', 'primaria', EN('Which sentence talks about cats in general?'),
    O(['The cats are independent animals.', 'Cats are independent animals.', 'A cats are independent animals.', 'An cats are independent animals.']),
    1, '🐈',
    EN('To talk about a whole class of things in English you use the plural with NO article: cats are independent, books are useful. Spanish keeps the article ("los gatos son…"), which is why this one catches Spanish speakers out.')),
  q('ar-46', 'primaria', EN('Complete: "___ book you lent me was excellent."'),
    O(['A', 'An', 'The', 'No article']),
    2, '📗',
    EN('"The" because it is a specific book — the one you lent me. Whenever the sentence itself identifies which one you mean, the article is "the", not "a".')),
  q('ar-47', 'primaria', EN('When do we use "a" or "an" instead of "the"?'),
    O(['When the thing is already known', 'When we mention something for the first time or it is not specific', 'Always before plurals', 'Only with people']),
    1, '1️⃣',
    EN('"I saw a dog" introduces it; "the dog was friendly" refers back to it. That is the whole logic of English articles: a/an presents something new, the points at something already known.')),
  q('ar-48', 'primaria', EN('Can you use "a" or "an" with a plural noun?'),
    O(['Yes, always', 'No: a/an means "one", so it only goes with singular nouns', 'Only with animals', 'Only in questions']),
    1, '☝️',
    EN('"A" comes from the word "one", so "a books" is impossible. For an unspecified plural you use "some" instead: some books, some friends — or no article at all.')),
  q('ar-49', 'primaria', EN('Complete: "My father is ___ engineer."'),
    O(['a', 'an', 'the', 'no article']),
    1, '👷',
    EN('"Engineer" starts with a vowel sound, so "an". And note English needs an article before a job — "he is an engineer" — where Spanish uses none: "es ingeniero".')),
  q('ar-50', 'primaria', EN('Complete: "I need ___ water."'),
    O(['a', 'an', 'the', 'some']),
    3, '💧',
    EN('"Water" is uncountable, so it cannot take a/an — you cannot have "one water". Uncountables use "some" for an unspecified amount: some water, some rice, some money.')),
]

export const PREGUNTAS_PRIMARIA = TODAS.filter(q => q.nivel === 'primaria')
export const PREGUNTAS_ESO = TODAS
