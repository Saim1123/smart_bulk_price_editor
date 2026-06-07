import type { OperationStatus, OperationType, Prisma } from "@prisma/client";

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
  const scheduledAt = data.scheduledAt ?? (data.isScheduled ? null : new Date());

  return prisma.operation.create({
    data: {
      shopId: data.shopId,
      name: data.name,
      filters: data.filters,
      scheduledAt,
      revertAt: data.revertAt,
      payload: data.payload,
      type: "PRICE_UPDATE",
      status: data.isScheduled ? "SCHEDULED" : "PENDING",
    },
  });
}

export type OperationOverview = {
  total: number;
  completed: number;
  reverted: number;
  scheduled: number;
};

export type OperationListItem = {
  id: string;
  name: string | null;
  type: OperationType;
  status: OperationStatus;
  createdAt: string;
  startedAt: string | null;
  completedAt: string | null;
  scheduledAt: string | null;
  revertAt: string | null;
};

export async function getOperationsByShopId(
  shopId: string,
): Promise<OperationListItem[]> {
  const operations = await prisma.operation.findMany({
    where: {
      shopId,
    },
    orderBy: [
      {
        createdAt: "desc",
      },
    ],
    select: {
      id: true,
      name: true,
      type: true,
      status: true,
      createdAt: true,
      startedAt: true,
      completedAt: true,
      scheduledAt: true,
      revertAt: true,
    },
  });

  return operations.map((operation) => ({
    ...operation,
    createdAt: operation.createdAt.toISOString(),
    startedAt: operation.startedAt?.toISOString() ?? null,
    completedAt: operation.completedAt?.toISOString() ?? null,
    scheduledAt: operation.scheduledAt?.toISOString() ?? null,
    revertAt: operation.revertAt?.toISOString() ?? null,
  }));
}

export async function getOperationOverview(
  shopId: string,
): Promise<OperationOverview> {
  const [total, completed, reverted, scheduled] = await Promise.all([
    prisma.operation.count({
      where: {
        shopId,
      },
    }),
    prisma.operation.count({
      where: {
        shopId,
        status: "COMPLETED",
      },
    }),
    prisma.operation.count({
      where: {
        shopId,
        type: "RESTORE",
      },
    }),
    prisma.operation.count({
      where: {
        shopId,
        status: "SCHEDULED",
      },
    }),
  ]);

  return {
    total,
    completed,
    reverted,
    scheduled,
  };
}
