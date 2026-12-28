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
    <Card height="h-72">
      {/* The title link covers the card. Other links sit above it, because links can't be nested. */}
      <BlogPostItemContainer className="relative flex h-full flex-col [&_a]:relative [&_a]:z-10 [&_h2_a]:static [&_h2_a]:after:absolute [&_h2_a]:after:inset-0 [&_h2_a]:after:content-['']">
        <BlogPostItemHeader />
        <span className='text-left text-gray-900 dark:text-gray-200 line-clamp-2 mb-2'>{post.metadata.description}</span>
        <div className='mt-auto'>
          <TagsListInline tags={post.metadata.tags} />
        </div>
      </BlogPostItemContainer >
    </Card>

  );
}
