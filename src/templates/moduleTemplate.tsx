import { graphql } from 'gatsby';
import * as React from 'react';
import { useEffect } from 'react';
import { Helmet } from 'react-helmet';
import { SECTION_LABELS } from '../../content/ordering';
import MarkdownLayout from '../components/MarkdownLayout/MarkdownLayout';
import Layout from '../components/layout';
import Markdown from '../components/markdown/Markdown';
import SEO from '../components/seo';
import { ConfettiProvider } from '../context/ConfettiContext';
import { MarkdownProblemListsProvider } from '../context/MarkdownProblemListsContext';
import { useIsUserDataLoaded } from '../context/UserDataContext/UserDataContext';
import { graphqlToModuleInfo } from '../utils/utils';

export default function Template(props): JSX.Element {
  const { xdm, moduleProblemLists } = props.data; // data.markdownRemark holds your post data
  const siteUrl = props.data.site.siteMetadata.siteUrl.replace(/\/$/, '');
  const { body } = xdm;
  const module = React.useMemo(() => graphqlToModuleInfo(xdm), [xdm]);
  const isLoaded = useIsUserDataLoaded();

  useEffect(() => {
    // source: https://miguelpiedrafita.com/snippets/scrollToHash
    const { hash } = location;
    if (!hash) return;
    window.requestAnimationFrame(() => {
      try {
        const anchor = document.getElementById(hash.substring(1));
        if (!anchor) throw new Error(`The anchor "${hash}" doesn't exist`);
        // Respect scroll-margin-top so the mobile toolbar stays above the target.
        anchor.scrollIntoView({ block: 'start', inline: 'nearest' });
      } catch (e) {
        console.error(e);
      }
    });
  }, [isLoaded]);

  return (
    <Layout setLastViewedModule={module.id} footer="sidebar">
      <SEO title={`${module.title}`} description={module.description} />
      <Helmet>
        <script type="application/ld+json">{`
          {
            "@context": "https://schema.org",
            "@type": "BreadcrumbList",
            "itemListElement": [{
              "@type": "ListItem",
              "position": 1,
              "name": "Home",
              "item": "${siteUrl}/"
            },{
              "@type": "ListItem",
              "position": 2,
              "name": "${SECTION_LABELS[module.section]}",
              "item": "${siteUrl}/${module.section}"
            },{
              "@type": "ListItem",
              "position": 3,
              "name": "${module.title}",
              "item": "${siteUrl}/${module.section}/${module.id}"
            }]
          }
        `}</script>
      </Helmet>

      <ConfettiProvider>
        <MarkdownProblemListsProvider
          value={moduleProblemLists?.problemLists || []}
        >
          <MarkdownLayout markdownData={module}>
            <div className="py-4">
              <Markdown body={body} />
            </div>
          </MarkdownLayout>
        </MarkdownProblemListsProvider>
      </ConfettiProvider>
    </Layout>
  );
}

export const pageQuery = graphql`
  query ($id: String!) {
    xdm(frontmatter: { id: { eq: $id } }) {
      body
      frontmatter {
        title
        author
        contributors
        id
        prerequisites
        description
        frequency
      }
      parent {
        ... on File {
          name
          relativePath
        }
      }
      fields {
        division
        gitAuthorTime
      }
      toc {
        cpp {
          depth
          value
          slug
        }
        java {
          depth
          value
          slug
        }
        py {
          depth
          value
          slug
        }
      }
    }
    moduleProblemLists(moduleId: { eq: $id }) {
      problemLists {
        listId
        problems {
          uniqueId
          name
          url
          source
          sourceDescription
          difficulty
          isStarred
          tags
          solution {
            kind
            label
            labelTooltip
            url
            hasHints
            sketch
          }
        }
      }
    }
    site {
      siteMetadata {
        siteUrl
      }
    }
  }
`;
