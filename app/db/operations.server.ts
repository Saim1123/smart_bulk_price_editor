import type { Prisma } from "@prisma/client";

import prisma from "app/db.server";

type CreateOperationData = {
  shopId: string;
  name: string;
  field: string;
  payload: Prisma.InputJsonValue;
  filters?: Prisma.InputJsonValue;
  scheduledAt?: Date | null;
  revertAt?: Date | null;
  isScheduled: boolean;
};

export async function createOperation(data: CreateOperationData) {
  return prisma.operation.create({
    data: {
      shopId: data.shopId,
      name: data.name,
      filters: data.filters,
      scheduledAt: data.scheduledAt,
      revertAt: data.revertAt,
      payload: data.payload,
      type: "PRICE_UPDATE",
      status: data.isScheduled ? "SCHEDULED" : "PENDING",
    },
  });
}
