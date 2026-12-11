import styled from 'styled-components'

export const ReadingGuideCheckContainer = styled.div``

export const ReadingGuidesToCheckContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
`

export type ReadingGuideToSelectContainerProps = {
  alternatingLine: boolean
}
export const ReadingGuideToSelectContainer = styled.div<ReadingGuideToSelectContainerProps>`
  display: grid;
  grid-template-columns: 2fr 3fr;

  background-color: ${({ alternatingLine }) =>
    alternatingLine ? 'var(--grey)' : 'var(--white)'};
`

export const ReadingGuides = styled.div`
  height: 80vh;
  overflow: scroll;
`
export const ReadingGuideToSelectNameContainer = styled.div`
  display: grid;
  grid-template-columns: 1fr 2fr;
`

export const ReadingGuideToReviewContainer = styled.div`
  border: 1px solid var(--blue);
  box-sizing: border-box;
  height: 80vh;
  min-height: 0;
  overflow: hidden;
`

export const CheckEssaysContainer = styled.div`
  display: grid;
  grid-template-rows: auto auto 1fr;
  gap: 1vh;
  min-height: 80vh;
`

export const CheckEssaysTitle = styled.div`
  text-align: center;
  font-size: 4vh;
`

export const CheckEssaysQuestion = styled.label`
  display: grid;
  grid-template-columns: auto minmax(200px, 1fr);
  align-items: center;
  gap: 1%;
  margin: 0 5%;

  input {
    min-width: 0;
    border: 1px solid var(--blue);
    border-radius: 4px;
    padding: 0.5rem;
  }
`

export const CheckEssaysGrid = styled.div`
  display: grid;
  grid-template-columns: repeat(auto-fit, minmax(280px, 1fr));
  gap: 1rem;
  align-items: start;
  margin: 0 5%;
  padding-bottom: 2vh;
`

export const CheckEssayCard = styled.div`
  display: grid;
  grid-template-rows: auto 1fr;
  height: 55vh;
  border: 1px solid var(--blue);
  overflow: hidden;
`

export const CheckEssayStudent = styled.div`
  background: var(--blue);
  color: var(--white);
  text-align: center;
  font-size: 2vh;
  padding: 0.75rem;
`

export const CheckEssayDraftContainer = styled.div`
  overflow: auto;
  padding: 4%;
  font-size: 1.1vw;
`

export const CheckEssayDraftName = styled.div`
  text-align: center;
  font-weight: bold;
  margin-bottom: 0.5rem;
`

export const IndividualReadingGuideContainer = styled.div`
  display: grid;
  grid-template-rows: auto auto minmax(0, 1fr) 4.5rem;
  height: 100%;
  min-height: 0;
  overflow: hidden;
`

export const ReadingGuideReviewHeader = styled.div`
  display: grid;
  grid-template-columns: 1fr 1fr;
  gap: 1rem;
  align-items: center;
  background: var(--blue);
  color: var(--white);
  padding: 0.75rem 1rem;
`

export const ReadingGuideReviewEffort = styled.div`
  text-align: right;
`

export const ReadingGuideQuestions = styled.div`
  min-height: 0;
  overflow-y: auto;
  overflow-x: hidden;
  padding: 1rem;
`

export const ReadingGuideQuestionAnswerCard = styled.div<{ alternating: boolean }>`
  display: grid;
  grid-template-columns: minmax(180px, 2fr) minmax(240px, 3fr);
  gap: 1rem;
  align-items: start;
  padding: 1rem;
  border-bottom: 1px solid var(--grey);
  background: ${({ alternating }) =>
    alternating ? 'var(--grey)' : 'var(--white)'};
`

export const ReadingGuideQuestionText = styled.div`
  color: var(--blue);
  font-weight: bold;
  line-height: 1.35;
`

export const ReadingGuideAnswerText = styled.div`
  white-space: pre-wrap;
  line-height: 1.45;
  border-left: 3px solid var(--blue);
  padding-left: 1rem;
`

export const ReadingGuideReviewActions = styled.div`
  display: grid;
  grid-auto-flow: column;
  grid-auto-columns: minmax(0, 1fr);
  justify-content: center;
  align-items: center;
  gap: 0.5rem;
  padding: 0.75rem;
  border-top: 1px solid var(--blue);
  box-sizing: border-box;
  min-height: 4.5rem;

  button {
    box-sizing: border-box;
    width: 100%;
    min-width: 0;
    min-height: 2.5rem;
    background: var(--blue);
    color: var(--white);
    border: 1px solid var(--blue);
    border-radius: 5px;
    padding: 0.35rem;
    font-size: clamp(0.65rem, 0.9vw, 0.9rem);
    line-height: 1.15;
    white-space: normal;
    overflow-wrap: anywhere;
  }
`
