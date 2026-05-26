import prisma from "app/db.server";

export async function getShopSettings(shopId: string) {
  return await prisma.settings.findFirst({
    where: { shopId },
    select: { timeZone: true },
  });
}

type Data = {
  timeZone: string;
};

export async function updateShopSettings(shopId: string, data: Data) {
  await prisma.settings.upsert({
    where: { shopId },
    update: { timeZone: data.timeZone },
    create: { shopId, timeZone: data.timeZone },
  });

  return { success: true };
}
