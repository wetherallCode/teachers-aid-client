export type ReadingGuideQuestionState =
  | 'SUMMARY'
  | 'WHY_DID_IT_HAPPEN'
  | 'SUBJECT_OF_SECTION'
  | 'SUBJECTS_GOALS'
  | 'PROBLEM'
  | 'WHY_PROBLEM'
  | 'SOLUTION'
  | 'SOLUTIONS_REASON'
  | 'ASSUMPTIONS'

export type ReadingGuideQuestionObjectType = {
  questionType: ReadingGuideQuestionState
  question: string
  directions: string
}

export const readingGuideQuestions: ReadingGuideQuestionObjectType[] = [
  {
    questionType: 'SUMMARY',
    question: 'Overall, what is happening in the assigned reading sections?',
    directions: `Don't get to specific, what is the big thing that happened?`,
  },
  {
    questionType: 'WHY_DID_IT_HAPPEN',
    question: 'Why did that happen?',
    directions:
      'This question is based on the your answer to the last question.',
  },
  {
    questionType: 'SUBJECT_OF_SECTION',
    question:
      'Who is the ONE most important person or group involved in these sections?',
    directions:
      'Use a person, a group, or a thing, but only use ONE that you can answer the rest of the questions with.',
  },
  {
    questionType: 'SUBJECTS_GOALS',
    question:
      'What was the goal of the person or group involved in these sections?',
    directions:
      'Use the person or group you listed in the last question, and think about what they were trying to do.',
  },
  {
    questionType: 'PROBLEM',
    question:
      'What was it that was keeping that person or group from reaching their goal?',
    directions: `This is the problem that they are trying to solve. It may be a person, a group, or even a situation.`,
  },
  {
    questionType: 'SOLUTION',
    question: `How did the people in the text try to solve the problem?`,
    directions: `Sometimes solutions don't work so focus on what they did to try to solve their problem.`,
  },
  {
    questionType: 'WHY_PROBLEM',
    question: 'Why was that a problem for the person or group in the reading?',
    directions: `This may go back before the assigned sections, so don't be scared to flip back a page or two`,
  },
  {
    questionType: 'SOLUTIONS_REASON',
    question: 'Why did/would the solution solve the problem',
    directions: `Sometimes our ideas don't work out, so many times you'll need to show why they thought their solution would work.`,
  },
  {
    questionType: 'ASSUMPTIONS',
    question:
      'What assumptions are the main characters in the reading making in their solution? If you came up with the solution, what assumptions are you using in your solution?',
    directions:
      'Everyone has to make guesses when they solve their problems. When they guess right - problem solved. When they guess wrong - problem not solved.',
  },
]
