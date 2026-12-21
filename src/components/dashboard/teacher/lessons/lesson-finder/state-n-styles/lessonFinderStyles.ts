import styled from 'styled-components'

export const LessonFinderContainer = styled.div`
  height: 95vh;
  /* display: grid; */
  background: var(--grey);
  text-align: center;
`

export const LessonDetailsPage = styled.div`
  min-height: 100vh;
  padding: clamp(1rem, 3vw, 2rem);
  background-color: var(--grey);
`

export const LessonBackButton = styled.button`
  padding: 0.6rem 1rem;
  border: 1px solid var(--blue);
  border-radius: 6px;
  background-color: var(--blue);
  color: var(--white);
  font-weight: 600;
  cursor: pointer;

  &:hover {
    filter: brightness(1.12);
  }
`

export const LessonPlanSectionTitles = styled.div`
  margin: 1.5rem 0 0.5rem;
  padding-bottom: 0.35rem;
  border-bottom: 1px solid var(--grey);
  color: var(--blue);
  font-size: 1.1rem;
  font-weight: 700;
`

export const LessonDetailsActions = styled.div`
  display: flex;
  align-items: center;
  gap: 0.5rem;
  max-width: 1100px;
  margin: 0 auto 1rem;
`

export const LessonDetailsTitle = styled.div`
  max-width: 1100px;
  margin: 0 auto;
  padding: 1.25rem 1.5rem;
  border-radius: 10px 10px 0 0;
  background-color: var(--blue);
  color: var(--white);
  font-size: clamp(1.25rem, 2vw, 1.75rem);
  font-weight: 700;
  text-align: center;

  & > div + div {
    margin-top: 0.25rem;
    font-size: 0.95rem;
    font-weight: 500;
  }
`

export const LessonContent = styled.div`
  max-width: 1100px;
  margin: 0 auto 2rem;
  padding: clamp(1rem, 3vw, 2rem);
  border: 1px solid var(--blue);
  border-top: 0;
  border-radius: 0 0 10px 10px;
  background-color: var(--white);
  box-shadow: 0 4px 16px rgba(14, 60, 97, 0.12);
  color: var(--blue);
  font-size: clamp(1rem, 1.2vw, 1.125rem);
  line-height: 1.65;

  & > br {
    display: none;
  }

  & > div {
    margin: 0.5rem 0;
  }

  & > ul {
    margin: 0.5rem 0 1rem;
    padding-left: 1.5rem;
  }
`
