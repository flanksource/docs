import React from 'react';
import clsx from 'clsx';
import Link from '@docusaurus/Link';
import styles from './styles.module.css';
export default function Tag({ permalink, label, count, description }) {
  // Labels inside a linked card have no page of their own, and links can't be nested.
  const Wrapper = permalink ? Link : 'span';
  return (
    <div className="mr-2">
      <Wrapper {...(permalink ? { href: permalink } : {})} title={description}>

        <span className="inline-flex text-nowrap items-center rounded-full bg-blue-50 px-2 py-1 text-xs font-medium text-blue-700 ring-1 ring-inset ring-blue-700/10 dark:bg-blue-950 dark:text-blue-300 dark:ring-blue-300/20">{label}</span>
        {count && <span>{count}</span>}
      </Wrapper>
    </div>
  );
}
