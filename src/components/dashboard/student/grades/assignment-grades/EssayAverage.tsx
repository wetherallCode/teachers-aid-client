import { findAllMarkingPeriodGrades_findAllMarkingPeriodGrades_assignments } from '../../../../../schemaTypes'
import { parseAssignmentDueDateTime } from '../../../../../utils'

export type EssayAverageProps = {
  essays: findAllMarkingPeriodGrades_findAllMarkingPeriodGrades_assignments[]
}

export const EssayAverage = ({ essays }: EssayAverageProps) => {
  const essayList = essays.filter(
    (assignment) =>
      (assignment.__typename === 'Essay' &&
        !assignment.exempt &&
        assignment.finalDraft?.returned) ||
      // &&
      // Date.parse(new Date().toLocaleString()) >
      //   Date.parse(`${assignment.dueDate}, ${assignment.dueTime}`)
      (assignment.__typename === 'Essay' &&
        !assignment.exempt &&
        !assignment.finalDraft &&
        // assignment.markingPeriod === markingPeriod &&
        Date.now() >
          parseAssignmentDueDateTime(assignment.dueDate, assignment.dueTime)),
  )

  if (essayList.length > 0) {
    const earnedPointsAverage = essayList
      .map((e) => e.score.earnedPoints)
      .reduce((a, i) => a + i, 0)
    const maxPointsAverage = essayList
      .map((e) => e.score.maxPoints)
      .reduce((a, i) => a + i, 0)
    const essayAverage = (earnedPointsAverage / maxPointsAverage) * 100

    return (
      <div>
        <div>Essay Average</div>
        <div>{essayAverage.toFixed(2)}%</div>
      </div>
    )
  } else {
    return (
      <div>
        <div>Essay Average</div>
        <div>No Essays Yet </div>
      </div>
    )
  }
}
