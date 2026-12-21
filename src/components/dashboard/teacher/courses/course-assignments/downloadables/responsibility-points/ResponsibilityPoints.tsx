import { gql, useQuery } from '@apollo/client'
import React, { FC, Fragment, useState } from 'react'
import { CSVLink } from 'react-csv'
import { useParams } from 'react-router'
import { useEnumContextProvider } from '../../../../../../../contexts/EnumContext'
import { useMarkingPeriodContextProvider } from '../../../../../../../contexts/markingPeriod/MarkingPeriodContext'
import { useUserContextProvider } from '../../../../../../../contexts/UserContext'
import {
  me_me_Teacher,
  findResponsibilityPointsByCourse,
  findResponsibilityPointsByCourseVariables,
  MarkingPeriodEnum,
} from '../../../../../../../schemaTypes'

import { ResponsibilityPointRows } from './ResponsibilityPointRows'

export type ResponsibilityPointsProps = {}

export const FIND_RESPONSIBILITY_POINTS_BY_COURSE_QUERY = gql`
  query findResponsibilityPointsByCourse(
    $input: FindResponsibilityPointsByCourseInput!
  ) {
    findResponsibilityPointsByCourse(input: $input) {
      responsibilityPointList {
        student {
          _id
          firstName
          lastName
          schoolId
        }
        responsibilityPoints
        markingPeriod
      }
    }
  }
`

export const ResponsibilityPoints: FC<ResponsibilityPointsProps> = () => {
  const { course } = useParams()
  const { markingPeriodEnum } = useEnumContextProvider()
  const [currentMarkingPeriod] = useMarkingPeriodContextProvider()
  const me: me_me_Teacher = useUserContextProvider()

  const [courseName] = me.teachesCourses.filter(
    (courseToFind) => courseToFind._id === course,
  )

  const [markingPeriodSelect, setMarkingPeriodSelect] = useState<
    MarkingPeriodEnum | ''
  >(currentMarkingPeriod.context.currentMarkingPeriod)
  const [csvToggle, setCsvToggle] = useState(false)

  const { loading, data } = useQuery<
    findResponsibilityPointsByCourse,
    findResponsibilityPointsByCourseVariables
  >(FIND_RESPONSIBILITY_POINTS_BY_COURSE_QUERY, {
    variables: {
      input: { courseId: course! },
    },
    pollInterval: 1000,
    onCompleted: (data) => console.log(data),
    onError: (error) => console.error(error),
  })
  if (loading) return <div>Loading </div>
  const responsibilityPointList =
    data?.findResponsibilityPointsByCourse.responsibilityPointList.filter(
      (rp) => rp.markingPeriod === markingPeriodSelect,
    ) ?? []
  const rosterList = responsibilityPointList.map((rp) => ({
    NAME: `${rp.student.lastName}, ${rp.student.firstName}`,
    STUDENTID: rp.student.schoolId,
    GRADE: rp.responsibilityPoints,
    ABSENT: '',
    EXEMPT: '',
    INCOMPLETE: '',
    MISSING: '',
  }))
  const title = 'responsibility_points'
  const headers = [
    { label: 'NAME', key: 'NAME' },
    { label: 'STUDENTID', key: 'STUDENTID' },
    { label: 'GRADE', key: 'GRADE' },
    { label: 'ABSENT', key: 'ABSENT' },
    { label: 'EXEMPT', key: 'EXEMPT' },
    { label: 'INCOMPLETE', key: 'INCOMPLETE' },
    { label: 'MISSING', key: 'MISSING' },
  ]
  return (
    <>
      <div>Responsibility Points</div>
      <select
        value={markingPeriodSelect}
        onChange={(e) =>
          setMarkingPeriodSelect(e.target.value as MarkingPeriodEnum | '')
        }
      >
        <option value={''}>Select</option>
        {markingPeriodEnum.map((mp: MarkingPeriodEnum) => (
          <option key={mp} value={mp}>
            {mp}
          </option>
        ))}
      </select>
      {csvToggle && rosterList.length > 0 ? (
        <CSVLink
          data={rosterList}
          headers={headers}
          filename={`${title}_${courseName.name}_${markingPeriodSelect}`}
          target="_blank"
          style={{
            marginRight: '2%',
            backgroundColor: 'var(--red)',
            color: 'var(--white)',
            fontSize: '140%',
            display: 'flex',
            justifyContent: 'center',
            alignItems: 'center',
            textDecoration: 'none',
          }}
        >
          Download
        </CSVLink>
      ) : (
        <button
          type="button"
          onClick={() => setCsvToggle(true)}
          style={{
            backgroundColor: 'var(--blue)',
            color: 'var(--white)',
            fontSize: '130%',
          }}
        >
          Load Import Grade Document
        </button>
      )}
      {responsibilityPointList.map((student) => (
        <Fragment key={student.student._id}>
          <ResponsibilityPointRows student={student} />
        </Fragment>
      ))}
    </>
  )
}
