import React, { Dispatch, SetStateAction, useEffect } from 'react'
import {
  findStudentsByCourseForSecondaryGradeFinder_findStudentsByCourse_students,
  MarkingPeriodEnum,
} from '../../../../../../../schemaTypes'
import { AssignmentRoster } from './SecondaryGrades'

export type SecondaryGradeRowInfoProps = {
  student: findStudentsByCourseForSecondaryGradeFinder_findStudentsByCourse_students
  markingPeriodSelect: MarkingPeriodEnum | ''
  secondaryGradeScore: number
  setAssignmentList: Dispatch<SetStateAction<AssignmentRoster>>
}

export const SecondaryGradeRowInfo = ({
  student,
  markingPeriodSelect,
  secondaryGradeScore,
  setAssignmentList,
}: SecondaryGradeRowInfoProps) => {
  useEffect(() => {
    if (student.schoolId !== null && student._id !== null) {
      setAssignmentList((rows) => ({
        ...rows,
        [student._id as string]: {
          NAME: `${student.lastName}, ${student.firstName}`,
          STUDENTID: student.schoolId,
          GRADE: isNaN(secondaryGradeScore) ? '' : secondaryGradeScore,
          ABSENT: '',
          EXEMPT:
            secondaryGradeScore === 0 ? '' : secondaryGradeScore ? '' : 'Y',
          INCOMPLETE: '',
          MISSING: '',
        },
      }))
    }
  }, [
    markingPeriodSelect,
    secondaryGradeScore,
    setAssignmentList,
    student._id,
    student.firstName,
    student.lastName,
    student.schoolId,
  ])

  return (
    <>
      <div>
        {student.lastName}, {student.firstName}:{' '}
        {isNaN(secondaryGradeScore) ? 'No Grade Yet' : secondaryGradeScore}
      </div>
    </>
  )
}
