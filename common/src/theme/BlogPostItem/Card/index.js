import React from 'react';
import clsx from 'clsx';
import { useBlogPost } from '@docusaurus/plugin-content-blog/client';
import BlogPostItemContainer from '@theme/BlogPostItem/Container';
import BlogPostItemHeader from '@theme/BlogPostItem/Header';
import BlogPostItemContent from '@theme/BlogPostItem/Content';
import BlogPostItemFooter from '@theme/BlogPostItem/Footer';
import { Card } from '@site/src/components/Card'
import TagsListInline from '@theme/TagsListInline'
// apply a bottom margin in list view
function useContainerClassName() {
  const { isBlogPostPage } = useBlogPost();
  return !isBlogPostPage ? 'margin-bottom--xl' : undefined;
}

export default function BlogPostCard({ children, post, url, }) {
  const containerClassName = useContainerClassName();
  return (
    <Card height="h-64" bordered={false} padded={false}>
      {/* The title link covers the card. Other links sit above it, because links can't be nested. */}
      <BlogPostItemContainer className="relative [&_a]:relative [&_a]:z-10 [&_h2_a]:static [&_h2_a]:after:absolute [&_h2_a]:after:inset-0 [&_h2_a]:after:content-['']">
        <BlogPostItemHeader />
        <span className='text-left text-gray-900 line-clamp-2 mb-2'>{post.metadata.description}</span>
        <TagsListInline tags={post.metadata.tags} />
      </BlogPostItemContainer >
    </Card>

  );
}
