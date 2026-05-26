import prisma from "app/db.server";

export async function getShop(shop: string) {
  return await prisma.shop.findUnique({
    where: {
      shop,
    },
    select: {
      id: true,
    },
  });
}
