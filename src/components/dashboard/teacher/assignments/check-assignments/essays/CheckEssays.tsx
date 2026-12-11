import { gql, useQuery } from '@apollo/client'
import React, { useCallback, useMemo, useState } from 'react'
import { createEditor, Node } from 'slate'
import { Editable, Slate, withReact } from 'slate-react'
import {
  findEssaysByTopic,
  findEssaysByTopicVariables,
} from '../../../../../../schemaTypes'
import {
  CheckEssayCard,
  CheckEssayDraftContainer,
  CheckEssaysContainer,
  CheckEssayStudent,
  CheckEssaysGrid,
  CheckEssaysQuestion,
  CheckEssaysTitle,
} from '../state-n-styles/CheckAssignmentsStyles'

export type CheckEssaysProps = {}

export const FIND_ESSAYS_BY_TOPIC_QUERY = gql`
  query findEssaysByTopic($input: FindEssaysByTopicInput!) {
    findEssaysByTopic(input: $input) {
      essays {
        _id

        hasOwner {
          firstName
          lastName
        }
        finalDraft {
          submittedFinalDraft {
            draftNumber
            gradingDraft
          }
        }
      }
    }
  }
`
export const CheckEssays = ({}: CheckEssaysProps) => {
  const [question, setQuestion] = useState('')
  const { loading, data } = useQuery<
    findEssaysByTopic,
    findEssaysByTopicVariables
  >(FIND_ESSAYS_BY_TOPIC_QUERY, {
    variables: {
      input: { question },
    },
    onCompleted: (data) => console.log(data.findEssaysByTopic.essays),
    onError: (error) => console.error(error),
  })

  const getDraftValue = useCallback((gradingDraft: any) => {
    if (!gradingDraft) {
      return [{ type: 'paragraph', children: [{ text: '' }] }]
    }
    if (Array.isArray(gradingDraft)) {
      return gradingDraft
    }

    try {
      const parsedDraft = JSON.parse(gradingDraft)
      if (Array.isArray(parsedDraft)) {
        return parsedDraft
      }
    } catch {}

    return [
      {
        type: 'paragraph',
        children: [{ text: gradingDraft }],
      },
    ]
  }, [])

  const renderElement = useCallback((props: any) => {
    if (props.element.type === 'code') {
      return (
        <pre {...props.attributes}>
          <code>{props.children}</code>
        </pre>
      )
    }
    return <p {...props.attributes}>{props.children}</p>
  }, [])

  const renderLeaf = useCallback((props: any) => {
    return (
      <span
        {...props.attributes}
        style={{
          fontWeight: props.leaf.bold ? 'bold' : 'normal',
          textDecoration: props.leaf.strikeThrough
            ? 'line-through'
            : props.leaf.underline
              ? 'underline'
              : 'none',
        }}
      >
        {props.children}
      </span>
    )
  }, [])

  if (loading) return <div>Loading </div>

  return (
    <CheckEssaysContainer>
      <CheckEssaysTitle>Check Essays</CheckEssaysTitle>
      <CheckEssaysQuestion>
        <span>Input Question:</span>
        <input
          value={question}
          onChange={(e) => setQuestion(e.target.value)}
        />
      </CheckEssaysQuestion>
      {data?.findEssaysByTopic.essays && (
        <CheckEssaysGrid>
          {data?.findEssaysByTopic.essays
            .filter((essay) => essay.finalDraft)
            .reduce(
              (draftCards, essay) =>
                draftCards.concat(
                  essay.finalDraft!.submittedFinalDraft.map(
                    (draft, draftIndex) => (
                      <CheckEssayCard
                        key={`${essay._id}-${draftIndex}`}
                      >
                        <CheckEssayStudent>
                          {essay.hasOwner.lastName}, {essay.hasOwner.firstName}{' '}
                          - Draft {draft.draftNumber + 1}
                        </CheckEssayStudent>
                        <CheckEssayDraftContainer>
                          <ReadOnlyEssayDraft
                            gradingDraft={draft.gradingDraft}
                            getDraftValue={getDraftValue}
                            renderElement={renderElement}
                            renderLeaf={renderLeaf}
                          />
                        </CheckEssayDraftContainer>
                      </CheckEssayCard>
                    ),
                  ),
                ),
              [] as JSX.Element[],
            )}
        </CheckEssaysGrid>
      )}
    </CheckEssaysContainer>
  )
}

type ReadOnlyEssayDraftProps = {
  gradingDraft: any
  getDraftValue: (gradingDraft: any) => any[]
  renderElement: (props: any) => JSX.Element
  renderLeaf: (props: any) => JSX.Element
}

const ReadOnlyEssayDraft = ({
  gradingDraft,
  getDraftValue,
  renderElement,
  renderLeaf,
}: ReadOnlyEssayDraftProps) => {
  const editor = useMemo(() => withReact(createEditor()), [])
  const value = getDraftValue(gradingDraft) as Node[]

  return (
    <Slate editor={editor} value={value} onChange={() => {}}>
      <Editable
        readOnly
        renderElement={renderElement}
        renderLeaf={renderLeaf}
      />
    </Slate>
  )
}
