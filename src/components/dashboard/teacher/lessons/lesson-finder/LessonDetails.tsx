import React, { useEffect, useRef, useState } from 'react'
import styled from 'styled-components'
import { LessonTypeEnum } from '../../../../../schemaTypes'
import { phraseCapitalizer } from '../../../../../utils'
import { MarkLessonForSGO } from './MarkLessonForSGO'
import { useLessonFinderContextProvider } from './state-n-styles/LessonFinderContext'
import {
  LessonBackButton,
  LessonContent,
  LessonDetailsActions,
  LessonDetailsPage,
  LessonDetailsTitle,
  LessonPlanSectionTitles,
} from './state-n-styles/lessonFinderStyles'

export type LessonDetailsProps = {}

type ClipboardItemLike = {
  readonly types: readonly string[]
  getType: (type: string) => Promise<Blob>
}

type ClipboardItemConstructor = new (
  items: Record<string, Blob>,
) => ClipboardItemLike

type ClipboardWithWrite = Clipboard & {
  write: (items: ClipboardItemLike[]) => Promise<void>
}

export const LessonDetails = ({}: LessonDetailsProps) => {
  const [state, event] = useLessonFinderContextProvider()
  const [copyStatus, setCopyStatus] = useState('')
  const copyStatusTimeout = useRef<ReturnType<typeof setTimeout> | undefined>(
    undefined,
  )
  const {
    lessonName,
    essentialQuestion,
    beforeActivity,
    pageNumbers,
    assignedSections,
    afterActivity,
    duringActivities,
    questionList,
    lessonType,
    assignedSectionIdList,
  } = state.context.lesson!

  const readings =
    pageNumbers.endingPage !== pageNumbers.startingPage
      ? pageNumbers.startingPage + ' - ' + pageNumbers.endingPage
      : pageNumbers.startingPage

  const lessonTitle =
    assignedSections.startingSection + ' - ' + assignedSections.endingSection

  const isIntroductory = lessonType === 'INTRODUCTORY'
  const activatingStrategy = isIntroductory
    ? [
        'Students will start off with a quiz to determine the level of content aquisition each student achieved.',
        'Students will complete a SEL Check in on PBIS',
      ]
    : [
        "Students will start with a critical thinking question or be asked to think of questions to ask to engage student's thinking about the lesson.",
        `- Task: ${beforeActivity.task}`,
        'Students will complete a SEL Check in on PBIS',
      ]
  const teachingStrategy = isIntroductory
    ? "Students will work in small groups to annotate text and find the main ideas presented in the material in the aforementioned sections. The main ideas and annotations will be used as a way to introduce themselves to the text and prepare for going in depth for the next day's lesson. Students will use [https://mrwetherall.org](https://mrwetherall.org) as a reference for the lesson material and for directions."
    : 'Students will work in small groups to read a paragraph and respond to a critical thinking question that will help them strengthen their schemas, have them think logically, ask them to evaluate decisions made in the past, or think of possible consequences to the actions of the people we discuss with a brief group dicussion for most paragraphs in the reading.'
  const deepThinkingSection = !isIntroductory
    ? [
        'Deep Thinking Questions',
        'Students will use https://mrwetherall.org to complete their deep thinking questions',
        duringActivities
          .map((question) => `- ${question.task}`)
          .join('\n'),
      ].join('\n\n')
    : ''
  const summarizationStrategy = isIntroductory
    ? "Students will take the information they've learned in class and use their text and notes to complete a reading guide. If time runs short the reading guide can be completed at home."
    : [
        'Exit ticket',
        'Students will respond to a prompt that will ask them to summarize what was covered in the lesson.',
      ].join('\n\n')
  const lessonCopySections = [
    [
      'Grouping: Small Groups & Whole Class',
      "- Small groups are grouped by students participation to match students who aren't normal participators with students who are more likely to participate.",
      'Depth of Knowledge: Levels 2 and 3',
    ].join('\n\n'),
    ['Essential Question', essentialQuestion].join('\n\n'),
    ['Activating Strategy', ...activatingStrategy].join('\n\n'),
    [
      'Teaching Strategy',
      [
        `Read Page ${readings}: ${lessonTitle}`,
        teachingStrategy,
        'Students will be earning PBIS points throughout class based on the standards set by the administation.',
      ].join('\n\n'),
    ].join('\n\n'),
    deepThinkingSection,
    [
      'Summarization Strategy',
      summarizationStrategy,
    ].join('\n\n'),
    [
      'Modifications',
      'Every student will get a chance to read, write, think, and discuss. For visual learners there will be a chance to read everyday. For audio learners there will be a chance to be read aloud and have discussion. For tactile learners, there are graphic organizers to aid them in constructing their writing.',
    ].join('\n\n'),
  ].filter(Boolean)
  const lessonCopyText = lessonCopySections.join('\n\n\n')
  const lessonSectionHeadings = new Set([
    'Essential Question',
    'Activating Strategy',
    'Teaching Strategy',
    'Deep Thinking Questions',
    'Summarization Strategy',
    'Modifications',
  ])
  const escapeHtml = (text: string) =>
    text
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;')
  const formatInlineText = (text: string) =>
    escapeHtml(text).replace(
      /\[([^\]]+)\]\((https?:\/\/[^)]+)\)/g,
      '<a href="$2">$1</a>',
    )
  const lessonCopyHtml = lessonCopySections
    .map((section) =>
      section
        .split('\n\n')
        .map((block) => {
          const lines = block.split('\n')
          if (lines.every((line) => line.startsWith('- '))) {
            return `<ul style="margin: 0 0 1em; padding-left: 1.5em;">${lines
              .map((line) => `<li>${formatInlineText(line.slice(2))}</li>`)
              .join('')}</ul>`
          }

          return `<p style="margin: 0 0 1em;">${lines
            .map((line) => {
              const formattedLine = formatInlineText(line)
              return lessonSectionHeadings.has(line)
                ? `<strong><u>${formattedLine}</u></strong>`
                : formattedLine
            })
            .join('<br>')}</p>`
        })
        .join(''),
    )
    .join('<br><br>')

  const copyLessonInfo = async () => {
    try {
      const clipboard = navigator.clipboard as ClipboardWithWrite
      const ClipboardItemClass = (
        window as Window & { ClipboardItem?: ClipboardItemConstructor }
      ).ClipboardItem
      if (!clipboard.write || !ClipboardItemClass) {
        throw new Error('Rich clipboard writing is not supported')
      }

      await clipboard.write([
        new ClipboardItemClass({
          'text/html': new Blob([lessonCopyHtml], { type: 'text/html' }),
          'text/plain': new Blob([lessonCopyText], { type: 'text/plain' }),
        }),
      ])
      setCopyStatus('Copied!')
      if (copyStatusTimeout.current !== undefined) {
        clearTimeout(copyStatusTimeout.current)
      }
      copyStatusTimeout.current = setTimeout(() => {
        setCopyStatus('')
        copyStatusTimeout.current = undefined
      }, 3000)
    } catch {
      if (copyStatusTimeout.current !== undefined) {
        clearTimeout(copyStatusTimeout.current)
        copyStatusTimeout.current = undefined
      }
      setCopyStatus('Unable to copy lesson info.')
    }
  }

  useEffect(
    () => () => {
      if (copyStatusTimeout.current !== undefined) {
        clearTimeout(copyStatusTimeout.current)
      }
    },
    [],
  )

  console.log(assignedSectionIdList)
  return (
    <LessonDetailsPage>
      <LessonDetailsActions>
        <LessonBackButton onClick={() => event({ type: 'PREVIOUS' })}>
          &larr; Back
        </LessonBackButton>
        <LessonCopyButton onClick={copyLessonInfo}>
          Copy lesson info
        </LessonCopyButton>
        <span role="status">{copyStatus}</span>
      </LessonDetailsActions>
      <LessonDetailsTitle>
        {state.context.lesson && (
          <>
            <div>{lessonTitle}</div>
            <div>{phraseCapitalizer(lessonType)} Lesson</div>
          </>
        )}
      </LessonDetailsTitle>
      <LessonContent>
        <div>Grouping: Small Groups & Whole Class</div>
        <ul>
          <li>
            Small groups are grouped by students participation to match students
            who aren't normal participators with students who are more likely to
            participate.
          </li>
        </ul>
        <div>Depth of Knowledge: Levels 2 and 3</div>
        <br />
        <LessonPlanSectionTitles>Essential Question</LessonPlanSectionTitles>
        <div>{essentialQuestion}</div>
        <br />
        <LessonPlanSectionTitles>
          Activating Strategy
        </LessonPlanSectionTitles>{' '}
        {lessonType === 'INTRODUCTORY' ? (
          <div>
            <div>
              Students will start off with a quiz to determine the level of
              content aquisition each student achieved.
            </div>
            <div>Students will complete a SEL Check in on PBIS</div>
          </div>
        ) : (
          <>
            <div>
              Students will start with a critical thinking question or be asked
              to think of questions to ask to engage student's thinking about
              the lesson.
            </div>
            <ul>
              <li>Task: {beforeActivity.task}</li>
              <div>Students will complete a SEL Check in on PBIS</div>
            </ul>
          </>
        )}
        <br />
        <LessonPlanSectionTitles>Teaching Strategy</LessonPlanSectionTitles>
        <div>
          Read Page {readings}: {lessonTitle}
        </div>
        {lessonType === 'INTRODUCTORY' ? (
          <div>
            {' '}
            <div>
              Students will work in small groups to annotate text and find the
              main ideas presented in the material in the aforementioned
              sections. The main ideas and annotations will be used as a way to
              introduce themselves to the text and prepare for going in depth
              for the next day's lesson. Students will use
              https://mrwetherall.org as a reference for the lesson material and
              for directions.
            </div>
            <div>
              Students will be earning PBIS points throughout class based on the
              standards set by the administation.
            </div>
          </div>
        ) : (
          <div>
            <div>
              Students will work in small groups to read a paragraph and respond
              to a critical thinking question that will help them strengthen
              their schemas, have them think logically, ask them to evaluate
              decisions made in the past, or think of possible consequences to
              the actions of the people we discuss with a brief group dicussion
              for most paragraphs in the reading.
            </div>
            <div>
              Students will be earning PBIS points throughout class based on the
              standards set by the administation.
            </div>
          </div>
        )}
        <br />
        {lessonType !== 'INTRODUCTORY' && (
          <>
            <LessonPlanSectionTitles>
              Deep Thinking Questions
            </LessonPlanSectionTitles>
            <div>
              Students will use https://mrwetherall.org to complete their deep
              thinking questions
            </div>
            <ul>
              {duringActivities.map((question, i: number) => (
                <li key={i}>{question.task}</li>
              ))}
            </ul>
          </>
        )}
        <br />
        <LessonPlanSectionTitles>
          Summarization Strategy
        </LessonPlanSectionTitles>
        {lessonType === 'INTRODUCTORY' ? (
          <div>
            Students will take the information they've learned in class and use
            their text and notes to complete a reading guide. If time runs short
            the reading guide can be completed at home.
          </div>
        ) : (
          <>
            <div>Exit ticket</div>
            <ul>
              <li>
                Students will respond to a prompt that will ask them to
                summarize what was covered in the lesson.
              </li>
            </ul>
          </>
        )}
        <br />
        <LessonPlanSectionTitles>Modifications</LessonPlanSectionTitles>
        <div>
          Every student will get a chance to read, write, think, and discuss.
          For visual learners there will be a chance to read everyday. For audio
          learners there will be a chance to be read aloud and have discussion.
          For tactile learners, there are graphic organizers to aid them in
          constructing their writing.
        </div>
      </LessonContent>
      {/* <MarkLessonForSGO sectionIds={assignedSectionIdList} /> */}
    </LessonDetailsPage>
  )
}

const LessonCopyButton = styled.button`
  background-color: var(--blue);
  color: var(--white);
  border: 0;
  padding: 0.5rem 1rem;
  cursor: pointer;
`
