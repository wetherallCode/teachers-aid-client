import React, { FC } from 'react'
import { findArticleReviewsByCourse_findArticleReviewsByCourse_articleReviews } from '../../../../../../../schemaTypes'

export type ArticleReviewRowsProps = {
  articleReview: findArticleReviewsByCourse_findArticleReviewsByCourse_articleReviews
}

export const ArticleReviewRows: FC<ArticleReviewRowsProps> = ({
  articleReview,
}) => {
  return (
    <>
      <div>
        <span>{articleReview.hasOwner.lastName}, </span>
        <span>{articleReview.hasOwner.firstName}: </span>
        {articleReview.score.earnedPoints > 5 ? (
          <span>{articleReview.score.earnedPoints}</span>
        ) : (
          <span>Missing</span>
        )}
      </div>
    </>
  )
}
