import React from "react";

import { PreviewSectionProps } from "../sections/preview_section";

export function TagsTable({ products }: PreviewSectionProps) {
  return (
    <s-section padding="none">
      <s-table>
        <s-table-header-row>
          <s-table-header>Product</s-table-header>
          <s-table-header>Original price</s-table-header>
          <s-table-header>Updated price</s-table-header>
          <s-table-header>Original compare at price</s-table-header>
          <s-table-header>Updated compare at price</s-table-header>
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
                    <s-stack direction="inline" alignItems="center" gap="base">
                      <s-thumbnail
                        alt="Image of white sneakers"
                        src={
                          product.media.edges[0]?.node.preview?.image?.url || ""
                        }
                        size="small"
                      />
                      {product.title}
                    </s-stack>
                  </s-table-cell>

                  {showAsSimpleProduct ? (
                    <>
                      <s-table-cell>{simpleVariant?.price ?? ""}</s-table-cell>
                      <s-table-cell>{simpleVariant?.price ?? ""}</s-table-cell>
                      <s-table-cell>
                        {simpleVariant?.compareAtPrice ?? ""}
                      </s-table-cell>
                      <s-table-cell>
                        {simpleVariant?.compareAtPrice ?? ""}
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
                      <s-table-cell>{variant.title}</s-table-cell>
                      <s-table-cell>{variant.price}</s-table-cell>
                      <s-table-cell>{variant.price}</s-table-cell>
                      <s-table-cell>{variant.compareAtPrice}</s-table-cell>
                      <s-table-cell>{variant.compareAtPrice}</s-table-cell>
                    </s-table-row>
                  ))}
              </React.Fragment>
            );
          })}
        </s-table-body>
      </s-table>
    </s-section>
  );
}
