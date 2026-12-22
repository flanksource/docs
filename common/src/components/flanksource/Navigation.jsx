import SiteLink from './SiteLink';
import { CanaryChecker, Console, GcpBatch, Go, MissionControl, PackageInstall, Postgres } from '@flanksource/icons/mi';
import React, { useState, useRef } from 'react';
import { FaChevronDown, FaChevronUp, FaBars, FaTimes, FaBullseye, FaSearch, FaDatabase, FaExclamationTriangle, FaRobot } from 'react-icons/fa';
import { SiPostgresql } from 'react-icons/si';

const isGitHubUrl = (href) => {
  try {
    const url = new URL(href);
    return url.protocol === 'https:' && url.hostname === 'github.com';
  } catch {
    return false;
  }
};

const Navigation = ({
  logo = <img src="/img/mission-control-logo.svg" alt="Mission Control" />,
  loginButton = { href: "https://app.flanksource.com/", text: "Login" },
  signUpButton = { href: "https://accounts.flanksource.com/sign-up", text: "Sign Up" }
}) => {
  const [activeDropdown, setActiveDropdown] = useState(null);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const hideTimeoutRef = useRef(null);

  // Get current path for highlighting active page
  const currentPath = typeof window !== 'undefined' ? window.location.pathname : '';

  const isActivePage = (href) => {
    if (href === '/' && currentPath === '/') return true;
    if (href !== '/' && currentPath.startsWith(href)) return true;
    return false;
  };

  const getNavLinkClass = (href) => {
    const baseClass = "px-3 py-2 rounded-md text-lg font-medium transition-colors";
    const activeClass = "text-blue-600 bg-blue-50";
    const inactiveClass = "text-gray-700 hover:text-blue-600";

    return `${baseClass} ${isActivePage(href) ? activeClass : inactiveClass}`;
  };

  const getMobileNavLinkClass = (href) => {
    const baseClass = "block px-3 py-2 rounded-md text-lg font-medium transition-colors";
    const activeClass = "text-blue-600 bg-blue-50";
    const inactiveClass = "text-gray-700 hover:text-blue-600";

    return `${baseClass} ${isActivePage(href) ? activeClass : inactiveClass}`;
  };

  const commercialProducts = [
    {
      name: "Mission Control",
      description: "Internal Developer Portal for Operations",
      href: "/mission-control",
      icon: <MissionControl className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Mission Control for OIPA",
      description: "Flanksource Software Factory for Oracle OIPA",
      href: "/oipa",
      icon: <MissionControl className="w-5 h-5 text-gray-500" />
    },
    // {
    //   name: "Config DB",
    //   description: "Configuration management database",
    //   href: "/config-db",
    //   icon: <FaDatabase className="w-5 h-5 text-gray-500" />
    // }
  ];

  const openSourceProducts = [
    {
      name: "Canary Checker",
      description: "Kubernetes-native health checks",
      href: "/canary-checker",
      icon: <CanaryChecker className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Batch Runner",
      description: "Kubernetes job orchestration",
      href: "https://github.com/flanksource/batch-runner",
      // href: "/batch-runner",
      icon: <GcpBatch className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Postgres",
      description: "Auto-Upgrade Container / Helm Chart",
      href: "https://github.com/flanksource/postgres",
      // href: "/batch-runner",
      icon: <Postgres className="w-5 h-5" />
    },
    {
      name: "Gomplate",
      description: "CEL / Go Text template function library",
      href: "/gomplate",
      icon: <Go className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Deps",
      description: "Binary package manager",
      href: "/deps",
      icon: <Console className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Gavel",
      description: "Run tests and lint locally or remotely",
      href: "/gavel",
      icon: <Console className="w-5 h-5 text-gray-500" />
    },
    {
      name: "Clicky",
      description: "Go CLI, API and MCP framework",
      href: "/clicky",
      icon: <Go className="w-5 h-5 text-gray-500" />
    },
    // {
    //   name: "DNS Sync",
    //   description: "DNS synchronization for Kubernetes",
    //   href: "/dns-sync",
    //   // href: "https://github.com/flanksource/dns-sync",
    //   icon: <FaSync className="w-5 h-5 text-gray-500" />
    // }
  ];

  const solutions = [
    {
      name: "Mission Control for OIPA",
      description: "Flanksource Software Factory for Oracle OIPA",
      href: "/oipa",
      icon: <MissionControl className="w-5 h-5" />
    }
  ];

  const handleDropdownToggle = (dropdown) => {
    setActiveDropdown(activeDropdown === dropdown ? null : dropdown);
  };

  const handleMouseEnter = (dropdown) => {
    // Clear any existing timeout
    if (hideTimeoutRef.current) {
      clearTimeout(hideTimeoutRef.current);
      hideTimeoutRef.current = null;
    }
    setActiveDropdown(dropdown);
  };

  const handleMouseLeave = () => {
    // Set a 3-second delay before hiding the dropdown
    hideTimeoutRef.current = setTimeout(() => {
      setActiveDropdown(null);
    }, 1000);
  };
  return (
    <nav className="bg-white shadow-sm border-b border-gray-200 relative"
      onClick={event => { if (event.target.closest('a')) { setActiveDropdown(null); setMobileMenuOpen(false); } }}>
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex justify-between items-center h-16">
          <div className="flex items-center">
            <div className="flex-shrink-0 flex items-center">
              <SiteLink href="/">
                <span className="text-2xl font-bold text-blue-600">{logo}</span>
              </SiteLink>
            </div>
          </div>

          {/* Desktop Navigation */}
          <div className="hidden xl:flex space-x-4">
            {/* Products Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('products')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center px-3 py-2 rounded-md text-lg font-medium transition-colors ${currentPath.includes('/mission-control') ||
                  currentPath.includes('/canary-checker') ||
                  currentPath.includes('/config-db') ||
                  currentPath.includes('/batch-runner') ||
                  currentPath.includes('/dns-sync')
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
                onClick={() => handleDropdownToggle('products')}
              >
                Products
                {activeDropdown === 'products' ? (
                  <FaChevronUp className="ml-1 text-sm" />
                ) : (
                  <FaChevronDown className="ml-1 text-sm" />
                )}
              </button>

              {activeDropdown === 'products' && (
                <div className="absolute top-full left-0 mt-1 w-[600px] bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-6">
                    <div className="grid grid-cols-2 gap-4">
                      {/* Commercial Products */}
                      <div>
                        <div className="space-y-4">
                          {commercialProducts.map((product, index) => (
                            <SiteLink
                              key={index}
                              href={product.href}
                              className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                            >
                              <div className="mr-3 mt-1">{product.icon}</div>
                              <div>
                                <h4 className="text-base font-medium text-gray-900">{product.name}</h4>
                                <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                              </div>
                            </SiteLink>
                          ))}
                        </div>
                      </div>

                      {/* Open Source Products */}
                      <div>
                        <h3 className="text-lg font-semibold text-gray-900 mb-4">Open Source</h3>
                        <div className="space-y-2">
                          {openSourceProducts.map((product, index) => (
                            <SiteLink
                              key={index}
                              href={product.href}
                              className="flex items-start p-1 rounded-lg hover:bg-gray-50 transition-colors"
                              target={isGitHubUrl(product.href) ? '_blank' : '_self'}
                              rel={isGitHubUrl(product.href) ? 'noopener noreferrer' : ''}
                            >
                              <div className="mr-2 mt-1">{product.icon}</div>
                              <div>
                                <h4 className="text-base font-medium text-gray-900">{product.name}</h4>
                                <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                              </div>
                            </SiteLink>
                          ))}
                        </div>
                      </div>
                    </div>


                  </div>
                </div>
              )}
            </div>

            {/* Solutions Dropdown */}
            <div
              className="relative"
              onMouseEnter={() => handleMouseEnter('solutions')}
              onMouseLeave={handleMouseLeave}
            >
              <button
                className={`flex items-center px-3 py-2 rounded-md text-lg font-medium transition-colors ${currentPath.includes('/solutions')
                  ? 'text-blue-600 bg-blue-50'
                  : 'text-gray-700 hover:text-blue-600'
                  }`}
                onClick={() => handleDropdownToggle('solutions')}
                aria-expanded={activeDropdown === 'solutions'}
              >
                Solutions
                {activeDropdown === 'solutions' ? (
                  <FaChevronUp className="ml-1 text-sm" />
                ) : (
                  <FaChevronDown className="ml-1 text-sm" />
                )}
              </button>

              {activeDropdown === 'solutions' && (
                <div className="absolute top-full left-0 mt-1 w-[480px] bg-white border border-gray-200 rounded-lg shadow-lg z-50">
                  <div className="p-6">
                    <h3 className="text-lg font-semibold text-gray-900 mb-4">Our Solutions</h3>
                    <div className="grid grid-cols-1 gap-4">
                      {solutions.map((solution, index) => (
                        <SiteLink
                          key={index}
                          href={solution.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="mr-3 mt-1">{solution.icon}</div>
                          <div>
                            <h4 className="text-base font-medium text-gray-900">{solution.name}</h4>
                            <p className="text-sm text-gray-500 mt-1">{solution.description}</p>
                          </div>
                        </SiteLink>
                      ))}
                    </div>
                  </div>
                </div>
              )}
            </div>

            {/* Regular Links */}
            <SiteLink href="/pricing" className={getNavLinkClass('/pricing')}>
              Pricing
            </SiteLink>
            <SiteLink href="/docs" className={getNavLinkClass('/docs')}>
              Docs
            </SiteLink>
            <SiteLink href="/blog" className={getNavLinkClass('/blog')}>
              Blog
            </SiteLink>
            <SiteLink href="/about" className={getNavLinkClass('/about')}>
              About
            </SiteLink>

            {/* Action Buttons */}
            <SiteLink
              href={loginButton.href}
              className="bg-blue-600 text-white px-4 py-2 rounded-md text-lg font-medium hover:bg-blue-700 "
            >
              {loginButton.text}
            </SiteLink>
            <SiteLink
              href={signUpButton.href}
              className="bg-green-600 text-white px-4 py-2 rounded-md text-lg font-medium hover:bg-green-700 transition-colors"
            >
              {signUpButton.text}
            </SiteLink>
          </div>

          {/* Mobile menu button */}
          <div className="xl:hidden">
            <button
              onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
              aria-label={mobileMenuOpen ? 'Close navigation' : 'Open navigation'}
              aria-expanded={mobileMenuOpen}
              className="text-gray-700 hover:text-blue-600 p-2"
            >
              {mobileMenuOpen ? <FaTimes size={24} /> : <FaBars size={24} />}
            </button>
          </div>
        </div>

        {/* Mobile Navigation */}
        {mobileMenuOpen && (
          <div className="xl:hidden border-t border-gray-200 bg-white">
            <div className="px-2 pt-2 pb-3 space-y-1">
              {/* Mobile Products */}
              <div>
                <button
                  onClick={() => handleDropdownToggle('products')}
                  className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-md text-lg font-medium transition-colors ${currentPath.includes('/mission-control') ||
                    currentPath.includes('/canary-checker') ||
                    currentPath.includes('/config-db') ||
                    currentPath.includes('/batch-runner') ||
                    currentPath.includes('/dns-sync')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600'
                    }`}
                >
                  Products
                  {activeDropdown === 'products' ? (
                    <FaChevronUp className="text-sm" />
                  ) : (
                    <FaChevronDown className="text-sm" />
                  )}
                </button>
                {activeDropdown === 'products' && (
                  <div className="pl-4 space-y-2">
                    <div className="mb-4">
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Commercial Products</h4>
                      {commercialProducts.map((product, index) => (
                        <SiteLink
                          key={index}
                          href={product.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                        >
                          <div className="mr-3 mt-1">{product.icon}</div>
                          <div>
                            <h4 className="text-base font-medium text-gray-900">{product.name}</h4>
                            <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                          </div>
                        </SiteLink>
                      ))}
                    </div>
                    <div>
                      <h4 className="text-sm font-semibold text-gray-900 mb-2">Open Source</h4>
                      {openSourceProducts.map((product, index) => (
                        <SiteLink
                          key={index}
                          href={product.href}
                          className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                          target={isGitHubUrl(product.href) ? '_blank' : '_self'}
                          rel={isGitHubUrl(product.href) ? 'noopener noreferrer' : ''}
                        >
                          <div className="mr-3 mt-1">{product.icon}</div>
                          <div>
                            <h4 className="text-base font-medium text-gray-900">{product.name}</h4>
                            <p className="text-sm text-gray-500 mt-1">{product.description}</p>
                          </div>
                        </SiteLink>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              {/* Mobile Solutions */}
              <div>
                <button
                  onClick={() => handleDropdownToggle('solutions')}
                  aria-expanded={activeDropdown === 'solutions'}
                  className={`flex items-center justify-between w-full text-left px-3 py-2 rounded-md text-lg font-medium transition-colors ${currentPath.includes('/solutions')
                    ? 'text-blue-600 bg-blue-50'
                    : 'text-gray-700 hover:text-blue-600'
                    }`}
                >
                  Solutions
                  {activeDropdown === 'solutions' ? (
                    <FaChevronUp className="text-sm" />
                  ) : (
                    <FaChevronDown className="text-sm" />
                  )}
                </button>
                {activeDropdown === 'solutions' && (
                  <div className="pl-4 space-y-2">
                    {solutions.map((solution, index) => (
                      <SiteLink
                        key={index}
                        href={solution.href}
                        className="flex items-start p-3 rounded-lg hover:bg-gray-50 transition-colors"
                      >
                        <div className="mr-3 mt-1">{solution.icon}</div>
                        <div>
                          <h4 className="text-base font-medium text-gray-900">{solution.name}</h4>
                          <p className="text-sm text-gray-500 mt-1">{solution.description}</p>
                        </div>
                      </SiteLink>
                    ))}
                  </div>
                )}
              </div>

              {/* Mobile Regular Links */}
              <SiteLink href="/pricing" className={getMobileNavLinkClass('/pricing')}>
                Pricing
              </SiteLink>
              <SiteLink href="/docs" className={getMobileNavLinkClass('/docs')}>
                Docs
              </SiteLink>
              <SiteLink href="/blog" className={getMobileNavLinkClass('/blog')}>
                Blog
              </SiteLink>
              <SiteLink href="/about" className={getMobileNavLinkClass('/about')}>
                About
              </SiteLink>

              {/* Mobile Action Buttons */}
              <div className="pt-4 border-t border-gray-200">
                <SiteLink
                  href={loginButton.href}
                  className="block w-full text-center bg-blue-600 text-white px-4 py-2 rounded-md text-lg font-medium hover:bg-blue-700 transition-colors mb-2"
                >
                  {loginButton.text}
                </SiteLink>
                <SiteLink
                  href={signUpButton.href}
                  className="block w-full text-center bg-green-600 text-white px-4 py-2 rounded-md text-lg font-medium hover:bg-green-700 transition-colors"
                >
                  {signUpButton.text}
                </SiteLink>
              </div>
            </div>
          </div>
        )}
      </div>
    </nav>
  );
};

export default Navigation;
