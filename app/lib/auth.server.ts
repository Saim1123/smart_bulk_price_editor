import prisma from "app/db.server";
import { authenticate } from "app/shopify.server";

export async function ensureShop(request: Request) {
  const auth = await authenticate.admin(request);
  const session = auth.session;

  if (!session.shop) {
    throw new Error("Missing shop in session");
  }

  if (!session.accessToken) {
    throw new Error("Missing access token");
  }

  const response = await auth.admin.graphql(`
    query {
      shop {
        ianaTimezone
      }
    }
  `);

  const data = await response.json();
  const timeZone = data?.data?.shop?.ianaTimezone || "UTC";

  await prisma.shop.upsert({
    where: {
      shop: session.shop,
    },
    create: {
      shop: session.shop,
      accessToken: session.accessToken,
      settings: {
        create: {
          timeZone,
        },
      },
    },
    update: {
      accessToken: session.accessToken,
      settings: {
        upsert: {
          create: { timeZone },
          update: {},
        },
      },
    },
  });

  return auth;
}
