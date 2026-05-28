import React from "react";

import { PreviewSectionProps } from "../sections/preview_section";

export function PriceTable({ products }: PreviewSectionProps) {
  return (
    <s-section padding="none">
      <s-scroll-box overflow="auto auto">
        <s-table>
          <s-table-header-row>
            <s-table-header>Product</s-table-header>
            <s-table-header>
              <span style={{ whiteSpace: "nowrap" }}>Original price</span>
            </s-table-header>
            <s-table-header>
              <span style={{ whiteSpace: "nowrap" }}>Updated price</span>
            </s-table-header>
            <s-table-header>
              <span style={{ whiteSpace: "nowrap" }}>
                Original compare at price
              </span>
            </s-table-header>
            <s-table-header>
              <span style={{ whiteSpace: "nowrap" }}>
                Updated compare at price
              </span>
            </s-table-header>
          </s-table-header-row>
          <s-table-body>
            {products.map(({ node: product }, index) => {
              const variants = product.variants.edges;
              const isDefaultVariant =
                variants.length === 1 &&
                variants[0].node.title === "Default Title";
              const showAsSimpleProduct = !variants.length || isDefaultVariant;
              const simpleVariant = isDefaultVariant ? variants[0].node : null;

              return (
                <React.Fragment key={`product-${index}`}>
                  <s-table-row>
                    <s-table-cell>
                      <div
                        style={{
                          display: "flex",
                          alignItems: "center",
                          gap: "8px",
                          whiteSpace: "nowrap",
                        }}
                      >
                        <s-thumbnail
                          alt={product.title}
                          src={
                            product.media.edges[0]?.node.preview?.image?.url ||
                            ""
                          }
                          size="small"
                        />

                        <span style={{ whiteSpace: "nowrap" }}>
                          {product.title}
                        </span>
                      </div>
                      {/*</s-stack>*/}
                    </s-table-cell>

                    {showAsSimpleProduct ? (
                      <>
                        <s-table-cell>
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              textDecorationLine: "line-through",
                            }}
                          >
                            {simpleVariant?.price ?? ""}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span style={{ whiteSpace: "nowrap" }}>
                            {simpleVariant?.price ?? ""}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              textDecorationLine: "line-through",
                            }}
                          >
                            {simpleVariant?.compareAtPrice ?? ""}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              textDecorationLine: "line-through",
                            }}
                          >
                            {simpleVariant?.compareAtPrice ?? ""}
                          </span>
                        </s-table-cell>
                      </>
                    ) : (
                      <>
                        <s-table-cell></s-table-cell>
                        <s-table-cell></s-table-cell>
                        <s-table-cell></s-table-cell>
                        <s-table-cell></s-table-cell>
                      </>
                    )}
                  </s-table-row>

                  {!showAsSimpleProduct &&
                    variants.map(({ node: variant }, vIndex) => (
                      <s-table-row key={`variant-${index}-${vIndex}`}>
                        <s-table-cell>
                          <span style={{ whiteSpace: "nowrap" }}>
                            {variant.title}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span
                            style={{
                              whiteSpace: "nowrap",
                              textDecorationLine: "line-through",
                            }}
                          >
                            {variant.price}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span style={{ whiteSpace: "nowrap" }}>
                            {variant.price}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span style={{ whiteSpace: "nowrap" }}>
                            {variant.compareAtPrice}
                          </span>
                        </s-table-cell>
                        <s-table-cell>
                          <span style={{ whiteSpace: "nowrap" }}>
                            {variant.compareAtPrice}
                          </span>
                        </s-table-cell>
                      </s-table-row>
                    ))}
                </React.Fragment>
              );
            })}
          </s-table-body>
        </s-table>
      </s-scroll-box>
    </s-section>
  );
}
