import React, { FC } from 'react'
import { findEssaysByAssociatedLessonId_findEssaysByAssociatedLessonId_essays } from '../../../../../../../schemaTypes'

export type EssayRowsProps = {
  essay: findEssaysByAssociatedLessonId_findEssaysByAssociatedLessonId_essays
}

export const EssayRows: FC<EssayRowsProps> = ({ essay }) => {
  return (
    <>
      <div>
        <span>{essay.hasOwner.lastName}, </span>
        <span>{essay.hasOwner.firstName}: </span>
        {essay.finalDraft?.submitted && !essay.finalDraft.returned ? (
          <span>Pending</span>
        ) : essay.finalDraft?.returned ? (
          <span>{essay.score.earnedPoints}</span>
        ) : (
          <span>Missing</span>
        )}
      </div>
    </>
  )
}
