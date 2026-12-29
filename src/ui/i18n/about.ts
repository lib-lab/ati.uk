// Texts of the About page (/about). The page is for people who open the prototype for the first
// time (hiring managers, product people) and stays in English in both interface languages, so
// en.ts and ru.ts both spread this one object (see DECISIONS, "Страница About").
export const about = {
  'about.title': 'Freight board: a prototype',
  'about.question.title': 'The question',
  'about.question.text': 'Will people pay for a contact if they can see how reliable the company is?',
  'about.question.note': 'The prototype shows how that could work. Only real carriers and shippers can prove it.',
  'about.how.title': 'How I got here',
  'about.how.1': 'Studied the main competitor and talked to one of its users.',
  'about.how.2': 'Wrote the plan and cut it into small blocks.',
  'about.how.3': 'Built it with Claude Code: one block, test, publish, next.',
  'about.how.4': 'Ran a separate security audit and closed the gaps.',
  'about.how.note': 'About two days, and half of that was research.',
  'about.try.title': 'Try it in three minutes',
  'about.try.1': 'Log in as Danube Haulage, open Search > Cargo and pick a listing by Lowland Cargo (Danube has not opened its contact yet). Click the score to see what it is made of, then open the contact.',
  'about.try.2': 'Log in as Moravia Trans. Free contacts are used up and the balance is zero. Open a listing by Elbe Handels or Lowland Cargo and see how the page explains it. Most other listings are from companies it has already contacted, and those stay free.',
  'about.try.3': 'Log back in as Danube Haulage. Find a listing by Ghost Lines, marked with the red flag "Not recommended", and try to open its contact.',
  'about.note.title': 'Good to know',
  'about.note.text': 'It is a sandbox: no real payments, emails or registries, and all companies are invented. The grey "Test tools" bar is for checking scenarios and is not part of the product.',
  'about.author': 'Built by Nikolai Kartsov, Product Manager, Vilnius',
  'about.guide': 'Tester guide (RU)',
} as const;
