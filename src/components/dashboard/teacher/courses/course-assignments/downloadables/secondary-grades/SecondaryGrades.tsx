import { gql, useQuery } from '@apollo/client'
import React, { useState } from 'react'
import { CSVLink } from 'react-csv'
import { useParams } from 'react-router'
import { useEnumContextProvider } from '../../../../../../../contexts/EnumContext'
import { useMarkingPeriodContextProvider } from '../../../../../../../contexts/markingPeriod/MarkingPeriodContext'
import { useUserContextProvider } from '../../../../../../../contexts/UserContext'
import {
  findStudentsByCourseForSecondaryGradeFinder,
  findStudentsByCourseForSecondaryGradeFinderVariables,
  MarkingPeriodEnum,
  me_me_Teacher,
} from '../../../../../../../schemaTypes'
import { useAssignmentManagerContextProvider } from '../../state-styles/AssignmentManagerContext'
import { SecondaryGradeRows } from './SecondaryGradeRows'

export const FIND_STUDENTS_BY_COURSE_FOR_SECONDARY_GRADE_FINDER_QUERY = gql`
  query findStudentsByCourseForSecondaryGradeFinder(
    $input: FindStudentsByCourseInput!
  ) {
    findStudentsByCourse(input: $input) {
      students {
        _id
        firstName
        lastName
        schoolId
      }
    }
  }
`

export type AssignmentTypeProps = {
  NAME: string
  STUDENTID: string | null
  GRADE: string | number
  ABSENT: string
  EXEMPT: string
  INCOMPLETE: string
  MISSING: string
}

export type AssignmentRoster = Record<string, AssignmentTypeProps>

export const SecondaryGrades = () => {
  const [, event] = useAssignmentManagerContextProvider()
  const { course } = useParams()

  const { markingPeriodEnum } = useEnumContextProvider()
  const [markingPeriod] = useMarkingPeriodContextProvider()

  const me: me_me_Teacher = useUserContextProvider()

  const { loading, data } = useQuery<
    findStudentsByCourseForSecondaryGradeFinder,
    findStudentsByCourseForSecondaryGradeFinderVariables
  >(FIND_STUDENTS_BY_COURSE_FOR_SECONDARY_GRADE_FINDER_QUERY, {
    variables: {
      input: { courseId: course! },
    },
    // onCompleted: (data) =>
    //   console.log(data.findStudentsByCourse.students.map((student) => student)),
    onError: (error) => console.error(error),
  })

  const [courseName] = me.teachesCourses.filter(
    (courseToFind) => courseToFind._id === course,
  )

  const [markingPeriodSelect, setMarkingPeriodSelect] = useState<
    MarkingPeriodEnum | ''
  >(markingPeriod.context.currentMarkingPeriod)
  const [assignmentList, setAssignmentList] = useState<AssignmentRoster>({})
  const [createCSVToggle, setCreateCSVToggle] = useState(false)
  const headers = [
    { label: 'NAME', key: 'NAME' },
    { label: 'STUDENTID', key: 'STUDENTID' },
    { label: 'GRADE', key: 'GRADE' },
    { label: 'ABSENT', key: 'ABSENT' },
    { label: 'EXEMPT', key: 'EXEMPT' },
    { label: 'INCOMPLETE', key: 'INCOMPLETE' },
    { label: 'MISSING', key: 'MISSING' },
  ]
  if (loading) return <div>Loading </div>

  const students = data?.findStudentsByCourse.students ?? []
  const csvStudentIds = students
    .filter((student) => student.schoolId !== null && student._id !== null)
    .map((student) => student._id!)
  const allGradesLoaded =
    csvStudentIds.length > 0 &&
    csvStudentIds.every((studentId) => assignmentList[studentId] !== undefined)

  return (
    <>
      <select
        value={markingPeriodSelect}
        onChange={(e) => {
          setMarkingPeriodSelect(e.target.value as MarkingPeriodEnum)
          setAssignmentList({})
        }}
      >
        {markingPeriodEnum.map((mp: MarkingPeriodEnum) => (
          <option key={mp} value={mp}>
            {mp}
          </option>
        ))}
      </select>
      {allGradesLoaded && (
        <>
          {!createCSVToggle ? (
            <div>
              <button
                style={{
                  backgroundColor: 'var(--blue)',
                  color: 'var(--white)',
                  fontSize: '130%',
                }}
                onClick={() => setCreateCSVToggle(true)}
              >
                Load Import Grade Document
              </button>
            </div>
          ) : (
            <div>
              <CSVLink
                data={Object.values(assignmentList)}
                headers={headers}
                filename={
                  courseName.name +
                  '_' +
                  'Secondary_Grades' +
                  '_' +
                  markingPeriodSelect +
                  '_Marking_Period'
                }
                style={{
                  backgroundColor: 'var(--red)',
                  color: 'var(--white)',
                  fontSize: '140%',
                  display: 'flex',
                  justifyContent: 'center',
                  alignItems: 'center',
                  textDecoration: 'none',
                }}
                target="_blank"
                onClick={() => {
                  event({ type: 'IDLE' })
                  event({ type: 'RESET_ESSAYS' })
                }}
              >
                Download
              </CSVLink>
            </div>
          )}
        </>
      )}
      {markingPeriodSelect && (
        <div>
          {students.map((student) => (
            <SecondaryGradeRows
              key={`${student._id!}_${markingPeriodSelect}`}
              student={student}
              markingPeriodSelect={markingPeriodSelect}
              setAssignmentList={setAssignmentList}
            />
          ))}
        </div>
      )}
    </>
  )
}
