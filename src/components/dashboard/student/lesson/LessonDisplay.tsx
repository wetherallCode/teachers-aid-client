import { gql, useQuery } from '@apollo/client'
import React, { Dispatch, SetStateAction, useEffect } from 'react'
import {
  findSchoolDayAndLesson,
  findSchoolDayAndLessonVariables,
  me_me_Student,
} from '../../../../schemaTypes'
import {
  OptionTitle,
  StudentOptionsLinkButton,
  StudentHomeScreenOptionsNonLink,
  StyledLink,
} from '../../../home/homeStyles'
import { DailyAgendaContextProvider } from '../../../lesson/state-n-styles/DailyAgendaContext'
import { TodaysLessonPlan } from '../../../lesson/TodaysLessonPlan'

export type LessonDisplayProps = {
  hasLessonNow: boolean
  setHasLessonNow: Dispatch<SetStateAction<boolean>>
  me: me_me_Student
  lessonLink: '' | 'lesson-home'
}

export const IS_THERE_A_LESSON_TODAY_QUERY = gql`
  query findSchoolDayAndLesson($input: FindSchoolDayAndLessonInput!) {
    findSchoolDayAndLesson(input: $input) {
      lessonToday
    }
  }
`
export const LessonDisplay = ({
  setHasLessonNow,
  hasLessonNow,
  me,
  lessonLink,
}: LessonDisplayProps) => {
  const { loading, data } = useQuery<
    findSchoolDayAndLesson,
    findSchoolDayAndLessonVariables
  >(IS_THERE_A_LESSON_TODAY_QUERY, {
    variables: {
      input: {
        courseId: me.inCourses[0]._id!,
        todaysDate: new Date().toLocaleDateString(),
      },
    },
    pollInterval: 1000,
    onError: (error) => console.error(error),
  })

  useEffect(() => {
    data?.findSchoolDayAndLesson.lessonToday
      ? setHasLessonNow(true)
      : setHasLessonNow(false)
  }, [data, setHasLessonNow])

  return (
    <StudentHomeScreenOptionsNonLink
      style={{ gridTemplateRows: '1fr 1fr 2fr' }}
    >
      <OptionTitle>{new Date().toLocaleDateString()}</OptionTitle>
      {!hasLessonNow ? (
        <OptionTitle>No Lesson Today</OptionTitle>
      ) : (
        <>
          <div>
            <OptionTitle>Today's Lesson Plan</OptionTitle>
            <DailyAgendaContextProvider>
              <TodaysLessonPlan setHasLessonNow={setHasLessonNow} />
            </DailyAgendaContextProvider>
          </div>

          {loading ? (
            <div>Loading...</div>
          ) : (
            <StyledLink to={`/${lessonLink}`}>
              <StudentOptionsLinkButton>Go</StudentOptionsLinkButton>
            </StyledLink>
          )}
        </>
      )}
    </StudentHomeScreenOptionsNonLink>
  )
}
