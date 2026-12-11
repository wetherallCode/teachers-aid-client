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
  height: 100%;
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
