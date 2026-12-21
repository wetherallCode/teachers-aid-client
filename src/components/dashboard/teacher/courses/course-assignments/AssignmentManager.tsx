import React, { FC, useEffect, useState } from 'react'
import { ArticleReviews } from './downloadables/article-reviews/ArticleReviews'
import { Essays } from './downloadables/essays/Essays'
import { ResponsibilityPoints } from './downloadables/responsibility-points/ResponsibilityPoints'
import { SecondaryGrades } from './downloadables/secondary-grades/SecondaryGrades'
import { useAssignmentManagerContextProvider } from './state-styles/AssignmentManagerContext'
import {
  AssignmentManagerBackLink,
  AssignmentManagerContent,
  AssignmentManagerHeader,
  AssignmentManagerHeading,
  AssignmentManagerPage,
  AssignmentManagerTab,
  AssignmentManagerTabs,
  AssignmentManagerTabControls,
  AssignmentManagerTabControl,
} from './state-styles/AssignmentManagerStyles'

export type AssignmentManagerProps = {
  courseId: string
}

export type AssignmentManagerTabType =
  | 'responsibilityPoints'
  | 'essays'
  | 'articleReviews'
  | 'secondaryGrades'

export type AssignmentManagerTabConfig = {
  label: string
  stateName: AssignmentManagerTabType
  enabled: boolean
  event:
    | { type: 'RESPONSIBILITY_POINTS' }
    | { type: 'ESSAYS' }
    | { type: 'ARTICLE_REVIEW' }
    | { type: 'SECONDARY_GRADES' }
}

export const assignmentManagerTabFlags: Record<
  AssignmentManagerTabType,
  AssignmentManagerTabConfig
> = {
  responsibilityPoints: {
    label: 'Responsibility Points',
    stateName: 'responsibilityPoints',
    enabled: true,
    event: { type: 'RESPONSIBILITY_POINTS' },
  },

  articleReviews: {
    label: 'Article Reviews',
    stateName: 'articleReviews',
    enabled: false,
    event: { type: 'ARTICLE_REVIEW' },
  },
  secondaryGrades: {
    label: 'Secondary Grades',
    stateName: 'secondaryGrades',
    enabled: true,
    event: { type: 'SECONDARY_GRADES' },
  },
  essays: {
    label: 'Essays',
    stateName: 'essays',
    enabled: true,
    event: { type: 'ESSAYS' },
  },
}

export const assignmentManagerTabTypes = Object.keys(
  assignmentManagerTabFlags,
) as AssignmentManagerTabType[]

export const AssignmentManager = ({ courseId }: AssignmentManagerProps) => {
  const [state, event] = useAssignmentManagerContextProvider()
  const [enabledTabs, setEnabledTabs] = useState<
    Record<AssignmentManagerTabType, boolean>
  >({
    responsibilityPoints:
      assignmentManagerTabFlags.responsibilityPoints.enabled,
    essays: assignmentManagerTabFlags.essays.enabled,
    articleReviews: assignmentManagerTabFlags.articleReviews.enabled,
    secondaryGrades: assignmentManagerTabFlags.secondaryGrades.enabled,
  })

  useEffect(() => {
    const activeTab = assignmentManagerTabTypes.find((tabType) =>
      state.matches(assignmentManagerTabFlags[tabType].stateName),
    )

    if (activeTab && !enabledTabs[activeTab]) {
      const firstEnabledTab = assignmentManagerTabTypes.find(
        (tabType) => enabledTabs[tabType],
      )
      if (firstEnabledTab) {
        event(assignmentManagerTabFlags[firstEnabledTab].event)
      }
    }
  }, [enabledTabs, event, state])

  const toggleTab = (tabType: AssignmentManagerTabType) => {
    setEnabledTabs((currentTabs) => ({
      ...currentTabs,
      [tabType]: !currentTabs[tabType],
    }))
  }

  const hasEnabledTab = assignmentManagerTabTypes.some(
    (tabType) => enabledTabs[tabType],
  )

  return (
    <AssignmentManagerPage>
      <AssignmentManagerHeader>
        <AssignmentManagerBackLink to={'/dashboard/courses/' + courseId}>
          &larr; Back to Course
        </AssignmentManagerBackLink>
        <AssignmentManagerHeading>
          <h1>Assignment Manager</h1>
          <p>Create grade import documents</p>
        </AssignmentManagerHeading>
      </AssignmentManagerHeader>

      <AssignmentManagerTabControls aria-label="Show or hide tabs">
        {assignmentManagerTabTypes.map((tabType) => {
          const tab = assignmentManagerTabFlags[tabType]
          return (
            <AssignmentManagerTabControl key={tabType}>
              <input
                type="checkbox"
                checked={enabledTabs[tabType]}
                onChange={() => toggleTab(tabType)}
              />
              <span>{tab.label}</span>
            </AssignmentManagerTabControl>
          )
        })}
      </AssignmentManagerTabControls>

      <AssignmentManagerTabs aria-label="Grade download types">
        {assignmentManagerTabTypes.map((tabType) => {
          const tab = assignmentManagerTabFlags[tabType]
          if (!enabledTabs[tabType]) return null
          return (
            <AssignmentManagerTab
              key={tabType}
              type="button"
              active={state.matches(tab.stateName)}
              onClick={() => event(tab.event)}
            >
              {tab.label}
            </AssignmentManagerTab>
          )
        })}
      </AssignmentManagerTabs>

      <AssignmentManagerContent>
        {hasEnabledTab &&
          state.matches('responsibilityPoints') &&
          enabledTabs.responsibilityPoints && <ResponsibilityPoints />}
        {hasEnabledTab && state.matches('essays') && enabledTabs.essays && (
          <Essays />
        )}
        {hasEnabledTab &&
          state.matches('articleReviews') &&
          enabledTabs.articleReviews && <ArticleReviews />}
        {hasEnabledTab &&
          state.matches('secondaryGrades') &&
          enabledTabs.secondaryGrades && <SecondaryGrades />}
        {!hasEnabledTab && <p>No assignment types are enabled.</p>}
      </AssignmentManagerContent>
    </AssignmentManagerPage>
  )
}
