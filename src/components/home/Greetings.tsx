import React, { FC } from 'react'

export type GreetingsProps = {
  phrase: string
}

export const Greetings = ({ phrase }: GreetingsProps) => {
  const currentHour = new Date().getHours()

  return (
    <>
      {currentHour < 12
        ? 'Good Morning'
        : currentHour >= 17
          ? 'Good Evening'
          : 'Good Afternoon'}
      {' ' + phrase}
    </>
  )
}
