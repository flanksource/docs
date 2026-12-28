import { readFileSync } from 'node:fs';
import { dirname, join } from 'node:path';
import { fileURLToPath } from 'node:url';

import type * as Preset from '@docusaurus/preset-classic';

const __dirname = dirname(fileURLToPath(import.meta.url));

import { copyLlmsTxt, createSitemapItems, hideDiagramsFromSearch } from './scripts/search-files.mjs';
import PrismLight from './src/prismLight.ts';
import PrismDark from './src/prismDark.ts';

/** @type {import('@docusaurus/types').Config} */
export default async function createConfigAsync() {

  const codeImport = await import('remark-code-import');
  const llmsIntroContent = readFileSync(join(__dirname, 'docs', 'llms-intro.md'), 'utf-8').trim();

  const products = JSON.parse(readFileSync(join(__dirname, '../common/src/components/flanksource/products/content.json'), 'utf-8'));
  // llms.txt covers the docs, so these point AI assistants to the rest of the site.
  const productLinks = [
    { title: 'Flanksource Software Factory', url: 'https://flanksource.com/', description: 'Tools that help teams and AI agents build, test, release and operate enterprise software.' },
    { title: 'Mission Control', url: 'https://flanksource.com/mission-control', description: 'Internal developer portal for Kubernetes and cloud: catalog, health checks and playbooks.' },
    { title: 'Mission Control for OIPA', url: 'https://flanksource.com/oipa', description: 'Mission Control fully integrated with Oracle Insurance Policy Administration.' },
    { title: 'Canary Checker', url: 'https://flanksource.com/canary-checker', description: 'Open source, Kubernetes-native health check platform.' },
    { title: 'Pricing', url: 'https://flanksource.com/pricing', description: 'Starter, Standard and Enterprise plans for Mission Control.' },
    ...Object.values(products).map(({ name, slug, description }) => ({ title: name, url: `https://flanksource.com/${slug}`, description })),
    { title: 'Blog', url: 'https://flanksource.com/blog', description: 'Engineering posts and Canary Checker releases.' },
    { title: 'Contact', url: 'https://flanksource.com/contact', description: 'Ask about demos, pricing and access.' },
  ];

  return {
    title: 'Mission Control',
    tagline: '',
    // staticDirectories: ['images', 'static'],
    url: 'https://flanksource.com',
    // Site hosted at root - documentation at /docs/, marketing pages at /
    baseUrl: '/',
    clientModules: [require.resolve('./src/components/flanksource/instantPageScroll.js')],
    future: {
      faster: true,
      // Faster renders pages in worker threads, which needs this v4 behaviour.
      v4: { removeLegacyPostBuildHeadAttribute: true },
    },
    organizationName: 'flanksource', // Usually your GitHub org/user name.
    projectName: 'docs', // Usually your repo name.
    favicon: 'img/flanksource-icon.png',
    onBrokenLinks: 'throw',
    onBrokenAnchors: 'throw',
    markdown: { hooks: { onBrokenMarkdownLinks: 'throw' } },
    // scripts: [
    //   "https://cdn.tailwindcss.com",
    // ],

    customFields: {
      oss: false,
      productName: 'Mission Control',
      companyName: 'Flanksource',
      // Loaded by Consent.jsx, and only after the visitor accepts.
      tagManager: 'GTM-KZHC2BXZ',
      contact: {
        endpoint: process.env.CONTACT_ENDPOINT ?? 'https://forms.flanksource.com/contact',
        // This key is public. It only works on flanksource.com, so other builds offer email instead of the form.
        turnstileSiteKey: process.env.TURNSTILE_SITE_KEY ?? (process.env.VERCEL_ENV === 'production' ? '0x4AAAAAAG8rMnhrQZTgSBqO' : null),
      },
      links: {
        authentication: '/docs/reference/env-var',
        secrets: '/docs/reference/env-var',
        connection: '/docs/reference/connections',
        cel: '/docs/reference/scripting/cel',
        gotemplate: '/docs/reference/scripting/gotemplate',
        javascript: '/docs/reference/scripting/javascript',
        jsonpath: 'https://jsonpath.com/'
      }
    },

    plugins: [
      ['@docusaurus/plugin-client-redirects',
        {
          fromExtensions: ['html', 'htm'], // /myPage.html -> /myPage
          toExtensions: ['exe', 'zip'], // /myAsset -> /myAsset.zip (if latter exists)
          redirects: [
            // The OIPA pages are now one overview with a page for each reader
            {
              to: '/oipa/',
              from: ['/enterprise-ide', '/solutions/oipa'],
            },
            {
              to: '/docs/comparison/overview',
              from: '/docs/comparison/crossplane',
            },
            // OIPA guides are sent on request, so links to the old files open the request form.
            // Redirect pages escape "&", so the address can have only one parameter.
            ...['governed-tools', 'uir-tracing', 'testing-review', 'distributed-git', 'platform-brochure', 'technical-brochure', 'development-cycle'].map((guide) => ({
              to: `/contact/?guide=${guide}`,
              from: `/resources/oipa/${guide}.pdf`,
            })),
            // The services page was removed
            {
              to: '/contact/',
              from: '/services',
            },
            // This page only ever held empty headings
            {
              to: '/docs/reference/helm/mission-control',
              from: '/docs/installation/helm',
            },
            // Notification connections moved from Notifications/ to connections/
            {
              to: '/docs/reference/connections/slack',
              from: '/docs/reference/connections/Notifications/slack',
            },
            {
              to: '/docs/reference/connections/discord',
              from: '/docs/reference/connections/Notifications/discord',
            },
            {
              to: '/docs/reference/connections/telegram',
              from: '/docs/reference/connections/Notifications/telegram',
            },
            {
              to: '/docs/reference/connections/smtp',
              from: '/docs/reference/connections/Notifications/smtp',
            },
            {
              to: '/docs/reference/connections/ntfy',
              from: '/docs/reference/connections/Notifications/ntfy',
            },
            {
              to: '/docs/reference/connections/pushbullet',
              from: '/docs/reference/connections/Notifications/pushbullet',
            },
            {
              to: '/docs/reference/connections/pushover',
              from: '/docs/reference/connections/Notifications/pushover',
            },
            // Access logs moved from config-db/concepts to audit section
            {
              to: '/docs/guide/audit/access-logs',
              from: '/docs/guide/config-db/concepts/access-logs',
            },
            // Access control renamed to identity-access
            {
              to: '/docs/guide/audit/identity-access',
              from: '/docs/guide/audit/access-control',
            },
            // MS Graph moved from audit to integrations
            {
              to: '/docs/integrations/azure-ad/ms-graph',
              from: '/docs/guide/audit/ms-graph',
            },
            // Permissions concepts moved up one level
            {
              to: '/docs/guide/permissions/roles',
              from: '/docs/guide/permissions/concepts/rbac',
            },
            {
              to: '/docs/guide/permission',
              from: '/docs/guide/permissions/concepts/abac',
            },
            {
              to: '/docs/guide/permission',
              from: '/docs/guide/permissions/abac',
            },
            {
              to: '/docs/guide/permission',
              from: '/docs/guide/permissions/concepts/multi-tenancy',
            },
            {
              to: '/docs/guide/permissions/roles',
              from: '/docs/guide/permissions/concepts',
            },
            // RBAC renamed to Roles
            {
              to: '/docs/guide/permissions/roles',
              from: '/docs/guide/permissions/rbac',
            },
            // Permissions and PermissionGroups replaced by Scopes, Roles and RoleBindings
            {
              to: '/docs/guide/permissions/migrating',
              from: ['/docs/guide/permissions/permission', '/docs/guide/permissions/groups'],
            },
            {
              to: '/docs/guide/permissions/role-bindings',
              from: '/docs/guide/permissions/subjects',
            },
            {
              to: '/docs/reference/permissions/actions',
              from: '/docs/guide/permissions/actions',
            },
            {
              to: '/docs/guide/permissions/scopes',
              from: [
                '/docs/guide/permissions/concepts/scope',
                '/docs/guide/permissions/examples',
                '/docs/guide/permissions/examples/combining-selectors',
                '/docs/guide/permissions/examples/global-resource-selectors',
                '/docs/guide/permissions/examples/multiple-resource-types',
                '/docs/guide/permissions/examples/targeting-by-agent',
                '/docs/guide/permissions/examples/targeting-by-tags',
                '/docs/guide/permissions/examples/targeting-canaries',
                '/docs/guide/permissions/examples/targeting-specific-playbooks',
                '/docs/guide/permissions/examples/targeting-with-wildcards',
              ],
            },
            {
              to: '/docs/guide/permission',
              from: '/docs/guide/permissions/examples/multi-tenancy-patterns',
            },
            {
              to: '/docs/reference/permissions/shipped-roles',
              from: ['/docs/reference/rbac', '/docs/guide/permissions/shipped-roles'],
            },
            {
              to: '/docs/guide/permissions/bootstrap',
              from: '/docs/guide/permissions/bootstrapping',
            },
            {
              to: '/docs/guide/permissions/personal-access-tokens',
              from: '/docs/guide/permissions/access-tokens',
            },
            {
              to: '/docs/guide/permission',
              from: [
                '/docs/guide/permissions/multi-tenancy',
                '/docs/guide/permissions/managing',
                '/docs/guide/permissions/listings',
                '/docs/guide/permissions/identities',
              ],
            },
          ],

        }],

      // Docusaurus runs every plugin's postBuild at once, so the copy has to happen inside this one.
      async function llmsTxt(context) {
        const { default: createPlugin } = await import('@signalwire/docusaurus-plugin-llms-txt');
        const plugin = createPlugin(context, {
            siteTitle: 'Mission Control',
            siteDescription: llmsIntroContent,
            onRouteError: 'warn',
            content: {
              enableMarkdownFiles: true,
              enableLlmsFullTxt: false,
              includeDocs: true,
              includeBlog: false,
              includePages: false,
              includeVersionedDocs: false,
              excludeRoutes: [
                '/search',
                '/404.html',
                '/tags',
                '/tags/**',
                '/docs/tags',
                '/docs/tags/**',
                '/blog/tags',
                '/blog/tags/**',
                '/blog/archive',
                '/blog/authors',
                '/blog/authors/**',
                '/docs/**/modules/**',
                '/docs/modules/**',
                '/modules/**',
              ],
            },
          optionalLinks: productLinks,
        });
        return {
          ...plugin,
          async postBuild(props) {
            await plugin.postBuild(props);
            copyLlmsTxt(props.outDir);
          },
        };
      },

      function searchVisibility() {
        return { name: 'search-visibility', async postBuild({ outDir }) { hideDiagramsFromSearch(outDir); } };
      },

      // async function myPlugin(context, options) {
      //   return {
      //     name: "docusaurus-tailwindcss",
      //     configurePostCss(postcssOptions) {
      //       // Appends TailwindCSS and AutoPrefixer.
      //       postcssOptions.plugins.push(require("tailwindcss"));
      //       postcssOptions.plugins.push(require("autoprefixer"));
      //       return postcssOptions;
      //     },
      //   };
      // },


      async function nodePolyfillPlugin(context, options) {
        return {
          name: 'node-polyfill-plugin',
          configureWebpack(config, isServer, { currentBundler }) {
            const webpackConfig = {
              resolve: {
                fallback: {
                  path: require.resolve('path-browserify'),
                  util: require.resolve('util/'),
                  process: require.resolve('process/browser'),
                  buffer: require.resolve('buffer/'),
                  fs: false,
                  url: require.resolve("url/")
                },
              },
              module: {
                rules: [
                  {
                    test: /\.(ts|tsx)$/,
                    include: [
                      /node_modules\/@flanksource\/facet/,
                      /\/facet\/src\//
                    ],
                    use: {
                      loader: 'babel-loader',
                      options: {
                        presets: [
                          '@babel/preset-env',
                          ['@babel/preset-react', { runtime: 'automatic' }],
                          '@babel/preset-typescript',
                        ],
                      },
                    },
                  },
                ],
              },
              plugins: [
                new currentBundler.instance.ProvidePlugin({
                  process: ['process'],
                  Buffer: ['buffer', 'Buffer'],
                }),
              ],
            };

            return webpackConfig;
          },
        };
      },
      function siteModuleResolutionPlugin({ generatedFilesDir }) {
        const presetDir = dirname(require.resolve('@docusaurus/preset-classic'));
        const themeDir = dirname(require.resolve('@docusaurus/theme-classic', { paths: [presetDir] }));
        const coreDir = dirname(require.resolve('@docusaurus/core/package.json'));

        return {
          name: 'site-module-resolution',
          configureWebpack() {
            return {
              module: {
                rules: [{
                  include: join(generatedFilesDir, 'registry.js'),
                  // Docusaurus keys MDX metadata by the path in the route registry.
                  resolve: { symlinks: false },
                }],
              },
              resolve: {
                // Share Docusaurus's context providers and theme dependencies with the overrides in common/.
                alias: {
                  ...Object.fromEntries([
                    '@docusaurus/plugin-content-docs/client',
                    '@docusaurus/plugin-content-blog/client',
                    '@docusaurus/theme-common',
                    '@docusaurus/theme-common/internal',
                    '@docusaurus/theme-common/Details',
                  ].map((name) => [`${name}$`, require.resolve(name, { paths: [presetDir] })])),
                  '@docusaurus/utils-common$': require.resolve('@docusaurus/utils-common', { paths: [coreDir] }),
                  prismjs: dirname(require.resolve('prismjs/package.json', { paths: [themeDir] })),
                },
              },
            };
          },
        };
      }
    ],

    // Even if you don't use internationalization, you can use this field to set
    // useful metadata like html lang. For example, if your site is Chinese, you
    // may want to replace "en" with "zh-Hans".
    i18n: {
      defaultLocale: 'en',
      locales: ['en']
    },

    presets: [
      [
        'classic',
        /** @type {import('@docusaurus/preset-classic').Options} */
        ({
          docs: {
            // Documentation served under /docs/ subdirectory
            routeBasePath: '/docs',
            exclude: [
              "**/*.canary.mdx",
              "**/*.canary.md",
              "**/_*.mdx",
              "**/modules/**",
              "**/llms-intro.md",
              "**/_*.md"
            ],
            sidebarPath: './sidebars.js',
            // Please change this to your repo.
            // Remove this to remove the "edit this page" links.
            // Two folders link to Canary Checker's docs, and GitHub can't open files through a link.
            editUrl: ({ docPath }) => {
              const path = docPath === 'reference/env-var.mdx' ? 'canary-checker/docs/concepts/secret-management.md'
                : `mission-control/docs/${docPath}`.replace(/^mission-control\/docs\/(?:guide\/canary-checker|reference(?=\/scripting))\//, 'canary-checker/docs/');
              return `https://github.com/flanksource/docs/edit/main/${path}`;
            },
            remarkPlugins: [codeImport],

            // rehypePlugins: [rehypeExpressiveCode],
            // beforeDefaultRehypePlugins: [[rehypeExpressiveCode, { plugins: [pluginCollapsibleSections] }]]
            // rehypePlugins: [rehypeKatex],
          },
          blog: {
            showReadingTime: true,
            blogTitle: 'Flanksource Blog',
            remarkPlugins: [codeImport],
            blogDescription: 'Engineering notes from Flanksource on Kubernetes health checks, state-based alerting, GitOps testing, Go and Rust, plus Canary Checker releases.',
            postsPerPage: 'ALL',
            blogSidebarTitle: 'All posts',
            blogSidebarCount: 0,
            feedOptions: {
              type: 'all',
              copyright: `Copyright © ${new Date().getFullYear()} Flanksource, Inc.`,
              createFeedItems: async (params) => {
                const { blogPosts, defaultCreateFeedItems, ...rest } = params;
                return defaultCreateFeedItems({
                  // keep only the 10 most recent blog posts in the feed
                  blogPosts: blogPosts.filter((item, index) => index < 10),
                  ...rest,
                });
              },
            },
          },

          sitemap: {
            changefreq: null,
            priority: null,
            // Lists of links, the search box and the application form aren't useful search results.
            ignorePatterns: ['/search', '/blog/archive', '/blog/authors', '/blog/authors/**', '/blog/tags', '/blog/tags/**', '/docs/tags', '/docs/tags/**', '/careers/*/apply', '/careers/*/apply/'],
            createSitemapItems,
          },

          theme: {
            customCss: ['./src/css/out.css', './src/css/mission-control.css']
          }
        } satisfies Preset.Options
        )

      ],
    ],

    themeConfig:
      /** @type {import('@docusaurus/preset-classic').ThemeConfig} */
      ({
        image: 'img/social-card.png',
        home: 'docs/index.md',
        themes: [["docusaurus-json-schema-plugin", {}]],
        navbar: {
          title: '',
          logo: {
            alt: 'Flanksource Mission Control',
            src: 'img/mission-control-logo.svg',
            srcDark: 'img/mission-control-logo-dark.svg'
          },
          items: [
            {
              type: 'docSidebar',
              sidebarId: 'overview',
              position: 'left',
              label: 'Overview'
            },
            {
              type: 'docSidebar',
              sidebarId: 'integrations',
              position: 'left',
              label: 'Integrations'
            },
            {
              type: 'docSidebar',
              sidebarId: 'guide',
              label: 'User Guide',
              position: 'left'
            },
            // {
            //   to: 'playbooks',
            //   activeBasePath: '/playbooks',
            //   label: 'Playbooks',
            //   position: 'left'
            // },
            // {
            //   to: 'topology',
            //   activeBasePath: 'topology',
            //   label: 'Topology',
            //   position: 'left'
            // },
            // {
            //   to: 'canary-checker',
            //   label: 'Health Checks',
            //   activeBasePath: 'canary-checker',
            //   position: 'left'
            // },

            // {
            //   to: 'notifications',
            //   activeBasePath: 'notifications',
            //   label: 'Notifications',
            //   position: 'left'
            // },

            {
              to: '/docs/reference',
              activeBasePath: '/docs/reference',
              label: 'Reference',
              position: 'left'
            },

            { to: 'blog', label: 'Blog', position: 'left' }, // or position: 'right'

            {
              href: "https://demo.flanksource.com/login?username=demo@flanksource.com&password=demo@flanksource.com",
              label: "Demo",
              position: 'right',
            },

            {
              href: "https://app.flanksource.com/",
              label: "Login",
              // html: '<a href="https://app.flanksource.com/" class=" btn rounded bg-white px-2 py-1 text-gray-900 shadow-sm ring-1 ring-inset ring-gray-300 hover:bg-gray-50" style="border: 1px solid #e5e7eb;">Login</a>',
              position: 'right',
            },
            {
              href: "https://accounts.flanksource.com/sign-up",
              html: '<span class="btn btn-primary hover:text-white">Sign up</span>',
              position: 'right',
            },

          ]
        },

        metadata: [
          {
            name: 'keywords',
            content:
              'internal developer portal, internal developer platform, IDP, kubernetes'
          }
        ],

        algolia: {
          // The application ID provided by Algolia
          appId: '22S6MCHC33',

          // Public key, sent to every browser: it can search and read index settings, not change them.
          apiKey: 'f430db27345fc6bcf9fd40d8f5e97160', // betterleaks:allow

          indexName: 'flanksource'
        },
        colorMode: {
          defaultMode: 'light',
          // Visitors start on their system setting. The navbar button cycles system, light and dark.
          disableSwitch: false,
          respectPrefersColorScheme: true
        },
        footer: {
          style: 'dark',
          copyright: `Copyright © ${new Date().getFullYear()} Flanksource Inc.`
        },
        prism: {
          theme: PrismLight,
          darkTheme: PrismDark,
        },
      }),
  }
}
