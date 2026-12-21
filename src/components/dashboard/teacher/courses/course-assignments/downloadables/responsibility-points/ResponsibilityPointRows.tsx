import React, { FC } from 'react'
import { findResponsibilityPointsByCourse_findResponsibilityPointsByCourse_responsibilityPointList } from '../../../../../../../schemaTypes'

export type ResponsibilityPointRowsProps = {
  student: findResponsibilityPointsByCourse_findResponsibilityPointsByCourse_responsibilityPointList
}

export const ResponsibilityPointRows: FC<ResponsibilityPointRowsProps> = ({
  student,
}) => {
  return (
    <>
      <div>
        <span>{student.student.lastName}, </span>
        <span>{student.student.firstName}: </span>
        <span>{student.responsibilityPoints}</span>
      </div>
    </>
  )
}
