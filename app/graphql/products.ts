import type { AdminApiContext } from "@shopify/shopify-app-react-router/server";

interface ProductsQueryResponse {
  data: {
    products: {
      edges: {
        node: {
          title: string;
          status: string;
          tags: string[];
          media: {
            edges: {
              node: {
                preview: {
                  image: {
                    url: string;
                  } | null;
                } | null;
              };
            }[];
          };
          variants: {
            edges: {
              node: {
                title: string;
                price: string;
                compareAtPrice: string | null;
              };
            }[];
          };
        };
      }[];
    };
  };
}

export async function getProducts(admin: AdminApiContext) {
  const response = await admin.graphql(`
    query getProducts {
      products(first:10, query:"status:active") {
        edges {
          node {
            title
            status
            tags
            media(first:1) {
              edges {
                node {
                  preview {
                    image {
                      url
                    }
                  }
                }
              }
            }
            variants(first:10) {
              edges {
                node {
                  title
                  price
                  compareAtPrice
                }
              }
            }
          }
        }
      }
    }`);

  const data = (await response.json()) as ProductsQueryResponse;

  return data.data.products.edges || [];
}
