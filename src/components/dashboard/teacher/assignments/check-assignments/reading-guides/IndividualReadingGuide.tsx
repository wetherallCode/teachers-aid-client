import { gql, useMutation } from '@apollo/client'
import React, { Dispatch, SetStateAction } from 'react'
import { useEnumContextProvider } from '../../../../../../contexts/EnumContext'
import {
  findReadingGuidesByMarkingPeriod_findReadingGuidesByMarkingPeriod_readingGuides,
  ReadingGuideReviewOptionsEnum,
  reviewReadingGuidesVariables,
  reviewReadingGuides,
} from '../../../../../../schemaTypes'
import {
  phraseCapitalizer,
  underscoreEliminator,
} from '../../../../../../utils'
import { REVIEW_READING_GUIDE_MUTATION } from '../../../teachers-aid/main-screen/readingGuideViewer/IndividualReadingGuideReviewDisplay'
import { readingGuideQuestions as readingGuideQuestionDefinitions } from '../../../../../../components/dashboard/student/assignments/readingGuides/state-and-styles/ReadingGuideQuestionState'
import {
  IndividualReadingGuideContainer,
  ReadingGuideAnswerText,
  ReadingGuideQuestionAnswerCard,
  ReadingGuideQuestions,
  ReadingGuideQuestionText,
  ReadingGuideReviewActions,
  ReadingGuideReviewEffort,
  ReadingGuideReviewHeader,
} from '../state-n-styles/CheckAssignmentsStyles'

export type IndividualReadingGuideProps = {
  readingGuide: findReadingGuidesByMarkingPeriod_findReadingGuidesByMarkingPeriod_readingGuides
  setReadingGuideToReview: Dispatch<
    SetStateAction<findReadingGuidesByMarkingPeriod_findReadingGuidesByMarkingPeriod_readingGuides | null>
  >
  readingGuidesToCheck: findReadingGuidesByMarkingPeriod_findReadingGuidesByMarkingPeriod_readingGuides[]
}

export const IndividualReadingGuide = ({
  readingGuide,
  setReadingGuideToReview,
  readingGuidesToCheck,
}: IndividualReadingGuideProps) => {
  const { readingGuideReviewOptionsEnum } = useEnumContextProvider()

  const [reviewReadingGuides] = useMutation<
    reviewReadingGuides,
    reviewReadingGuidesVariables
  >(REVIEW_READING_GUIDE_MUTATION, {
    onCompleted: () =>
      setReadingGuideToReview(
        readingGuidesToCheck[readingGuidesToCheck.length - 2],
      ),
    refetchQueries: ['findReadingGuidesByMarkingPeriod'],
  })

  const { readingGuideQuestions: submittedQuestions } =
    readingGuide.readingGuideFinal!

  return (
    <IndividualReadingGuideContainer>
      <ReadingGuideReviewHeader>
        <div>
          <strong>
            {readingGuide.hasOwner.firstName} {readingGuide.hasOwner.lastName}
          </strong>
          <div>Reading Guide: {readingGuide.readings.readingSections}</div>
        </div>
        <ReadingGuideReviewEffort>
          Effort: {phraseCapitalizer(underscoreEliminator(readingGuide.effort))}
        </ReadingGuideReviewEffort>
      </ReadingGuideReviewHeader>
      <ReadingGuideQuestions>
        {submittedQuestions?.map((q, i: number) => {
          const question = readingGuideQuestionDefinitions
            .find((item) => item.questionType === q.questionType)
          return (
            <ReadingGuideQuestionAnswerCard
              key={`${q.questionType}-${i}`}
              alternating={i % 2 === 0}
            >
              <ReadingGuideQuestionText>
                {question?.question ||
                  phraseCapitalizer(underscoreEliminator(q.questionType))}
              </ReadingGuideQuestionText>
              <ReadingGuideAnswerText>{q.answer}</ReadingGuideAnswerText>
            </ReadingGuideQuestionAnswerCard>
          )
        })}
      </ReadingGuideQuestions>
      <ReadingGuideReviewActions>
        {readingGuideReviewOptionsEnum.map(
          (review: ReadingGuideReviewOptionsEnum) => (
            <button
              key={review}
              onClick={() =>
                reviewReadingGuides({
                  variables: {
                    input: {
                      effort: review,
                      readingGuideId: readingGuide._id!,
                    },
                  },
                })
              }
            >
              {phraseCapitalizer(underscoreEliminator(review))}
            </button>
          ),
        )}
      </ReadingGuideReviewActions>
    </IndividualReadingGuideContainer>
  )
}
