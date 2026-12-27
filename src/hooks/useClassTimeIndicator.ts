import { useQuery } from '@apollo/client'
import { FIND_CURRENT_SCHOOL_DAY_QUERY } from '../components/dashboard/school-day/SchoolDay'
import { useSchoolDayContextProvider } from '../components/dashboard/school-day/state/SchoolDayContext'

import {
  findCurrentSchoolDay,
  findCurrentSchoolDayVariables,
  me_me_Student,
  SchoolDayLengthEnum,
} from '../schemaTypes'
import { isWithinTimeRange } from '../utils'
import { useTime } from './useTime'

export const useClassTimeIndicator = (student: me_me_Student) => {
  const [currentSchoolDayState] = useSchoolDayContextProvider()

  const { dateTime } = useTime()

  const { data: schoolDayData } = useQuery<
    findCurrentSchoolDay,
    findCurrentSchoolDayVariables
  >(FIND_CURRENT_SCHOOL_DAY_QUERY, {
    variables: {
      input: { date: new Date().toLocaleDateString() },
    },
    onError: (error) => console.error(error),
  })
  const schoolDay = schoolDayData?.findSchoolDayByDate.schoolDay !== null
  const { schoolDayLength } = currentSchoolDayState.context.currentSchoolDay

  const bIsClassTime = isWithinTimeRange(
    dateTime,
    schoolDayLength === SchoolDayLengthEnum.HALF
      ? student.inCourses[0].hasCourseInfo?.halfDayStartsAt!
      : schoolDayLength === SchoolDayLengthEnum.ONE_HOUR_DELAY
        ? student.inCourses[0].hasCourseInfo?.hourDelayStartsAt!
        : student.inCourses[0].hasCourseInfo?.startsAt!,
    schoolDayLength === SchoolDayLengthEnum.HALF
      ? student.inCourses[0].hasCourseInfo?.halfDayEndsAt!
      : schoolDayLength === SchoolDayLengthEnum.ONE_HOUR_DELAY
        ? student.inCourses[0].hasCourseInfo?.hourDelayEndsAt!
        : student.inCourses[0].hasCourseInfo?.endsAt!,
  )

  const classTime = schoolDay && bIsClassTime

  return { classTime, bIsClassTime }
}
