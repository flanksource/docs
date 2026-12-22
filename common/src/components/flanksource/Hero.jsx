import SiteLink from './SiteLink';
import React from 'react';

export function Hero({
  logo,
  logoAlt,
  title,
  subtitle,
  description,
  ctaText,
  ctaLink,
  image,
  imageAlt,
  visual,
  onCtaClick,
  className = ""
}) {
  return (
    <div className={`relative isolate overflow-hidden bg-white hero-pattern ${className}`}>
      <div className="mx-auto max-w-7xl px-6 pb-24 sm:pb-32 lg:flex lg:px-8 lg:pb-40">
        <div className="mx-auto max-w-2xl lg:mx-0 lg:max-w-xl lg:flex-shrink-0 pt-20 lg:pt-28">
          {logo && (
            <img
              className="h-11"
              src={logo}
              alt={logoAlt}
            />
          )}
          {title && (
            <h1 className="mt-10 text-3xl font-bold tracking-tight text-gray-900 sm:text-5xl">
              {title}
            </h1>
          )}
          {subtitle && (
            <p className="mt-6 text-lg leading-8 text-gray-600">
              {subtitle}
            </p>
          )}
          {description && (
            <p className="mt-6 text-lg leading-8 text-gray-600">
              {description}
            </p>
          )}
          {ctaText && ctaLink && (
            <div className="mt-10 flex items-center gap-x-6">
              <SiteLink
                href={ctaLink}
                onClick={onCtaClick}
                className="rounded-md bg-indigo-600 px-3.5 py-2.5 text-sm font-semibold text-white shadow-sm hover:bg-indigo-500 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-indigo-600"
              >
                {ctaText}
              </SiteLink>
            </div>
          )}
        </div>
        {(image || visual) && (
          <div className={visual ? 'mx-auto mt-16 flex w-full min-w-0 max-w-lg sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:flex-1 lg:items-center' : 'mx-auto mt-16 flex max-w-2xl sm:mt-24 lg:ml-10 lg:mr-0 lg:mt-0 lg:max-w-none lg:flex-none xl:ml-32'}>
            <div className={visual ? 'w-full min-w-0' : 'max-w-3xl flex-none sm:max-w-5xl lg:max-w-none'}>
              {visual ? visual : <div className="-m-2 rounded-xl bg-gray-900/5 p-2 lg:-m-4 lg:rounded-2xl lg:p-4">
                <img
                  src={image}
                  alt={imageAlt}
                  className="w-[60rem] rounded-md shadow-2xl ring-1 ring-gray-900/10"
                />
              </div>}
            </div>
          </div>
        )}
      </div>
    </div>
  );
}
