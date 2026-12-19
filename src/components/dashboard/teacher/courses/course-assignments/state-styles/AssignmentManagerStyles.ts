import { Link } from 'react-router-dom'
import styled from 'styled-components'

export const AssignmentManagerPage = styled.main`
  box-sizing: border-box;
  min-height: 95vh;
  padding: 2rem;
  background: var(--white);
`

export const AssignmentManagerHeader = styled.header`
  display: grid;
  grid-template-columns: auto 1fr;
  align-items: center;
  gap: 1rem;
  margin-bottom: 1.5rem;
`

export const AssignmentManagerBackLink = styled(Link)`
  color: var(--blue);
  text-decoration: none;
  font-weight: bold;

  &:hover {
    text-decoration: underline;
  }
`

export const AssignmentManagerHeading = styled.div`
  text-align: center;

  h1 {
    margin: 0;
    color: var(--blue);
    font-size: clamp(1.5rem, 3vw, 2.25rem);
  }

  p {
    margin: 0.35rem 0 0;
    color: #5d6670;
  }
`

export const AssignmentManagerTabControls = styled.div`
  display: flex;
  flex-wrap: wrap;
  gap: 0.75rem 1.25rem;
  align-items: center;
  margin-bottom: 0.75rem;
  color: var(--blue);
`

export const AssignmentManagerTabControl = styled.label`
  display: inline-flex;
  align-items: center;
  gap: 0.4rem;
  cursor: pointer;

  input {
    width: 1rem;
    height: 1rem;
    accent-color: var(--blue);
  }
`

export const AssignmentManagerTabs = styled.nav`
  display: grid;
  grid-template-columns: repeat(4, minmax(0, 1fr));
  gap: 0.5rem;
  margin-bottom: 1rem;

  @media (max-width: 800px) {
    grid-template-columns: repeat(2, minmax(0, 1fr));
  }

  @media (max-width: 480px) {
    grid-template-columns: 1fr;
  }
`

export type AssignmentManagerTabProps = {
  active: boolean
}

export const AssignmentManagerTab = styled.button<AssignmentManagerTabProps>`
  min-height: 3.25rem;
  border: 1px solid var(--blue);
  border-radius: 8px;
  background: ${({ active }) => (active ? 'var(--blue)' : 'var(--white)')};
  color: ${({ active }) => (active ? 'var(--white)' : 'var(--blue)')};
  font-weight: bold;
  cursor: pointer;
  transition:
    background 120ms ease,
    color 120ms ease,
    transform 120ms ease;

  &:hover {
    background: ${({ active }) => (active ? 'var(--blue)' : 'var(--grey)')};
  }

  &:focus-visible {
    outline: 3px solid rgba(44, 95, 173, 0.25);
    outline-offset: 2px;
  }
`

export const AssignmentManagerContent = styled.section`
  min-height: 65vh;
  border: 1px solid var(--blue);
  border-radius: 10px;
  background: var(--white);
  overflow: hidden;

  select {
    min-width: 14rem;
    min-height: 2.5rem;
    border: 1px solid var(--blue);
    border-radius: 6px;
    background: var(--white);
    color: var(--blue);
    padding: 0.45rem 0.65rem;
  }

  button {
    min-height: 2.5rem;
  }

  a {
    box-sizing: border-box;
  }
`
