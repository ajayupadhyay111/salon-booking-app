import { query, mutation } from "./_generated/server";
import { v } from "convex/values";

function aggregateRecords(records: { amount: number; paymentMode: string; staffId: string; staffName: string; date: string }[]) {
  let totalAmount = 0;
  let cashAmount = 0;
  let onlineAmount = 0;
  const staffMap: Record<string, { name: string; amount: number }> = {};
  const dailyTotals: Record<string, number> = {};

  for (const r of records) {
    totalAmount += r.amount;
    if (r.paymentMode === "cash") {
      cashAmount += r.amount;
    } else {
      onlineAmount += r.amount;
    }
    if (!staffMap[r.staffId]) {
      staffMap[r.staffId] = { name: r.staffName, amount: 0 };
    }
    staffMap[r.staffId].amount += r.amount;
    dailyTotals[r.date] = (dailyTotals[r.date] || 0) + r.amount;
  }

  return {
    totalRecords: records.length,
    totalAmount,
    cashAmount,
    onlineAmount,
    staffEarnings: Object.values(staffMap),
    dailyTotals,
  };
}

export const listByDate = query({
  args: { date: v.string() },
  handler: async (ctx, args) => {
    return await ctx.db
      .query("records")
      .withIndex("by_date", (q) => q.eq("date", args.date))
      .collect();
  },
});

export const search = query({
  args: { searchTerm: v.string() },
  handler: async (ctx, args) => {
    const all = await ctx.db.query("records").collect();
    const term = args.searchTerm.toLowerCase();
    return all.filter((r) =>
      r.clientName.toLowerCase().includes(term)
    );
  },
});

export const add = mutation({
  args: {
    clientName: v.string(),
    serviceId: v.id("services"),
    serviceName: v.string(),
    staffId: v.id("staff"),
    staffName: v.string(),
    amount: v.number(),
    paymentMode: v.union(
      v.literal("cash"),
      v.literal("online"),
      v.literal("upi")
    ),
    date: v.string(),
    time: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    return await ctx.db.insert("records", args);
  },
});

export const update = mutation({
  args: {
    id: v.id("records"),
    clientName: v.string(),
    serviceId: v.id("services"),
    serviceName: v.string(),
    staffId: v.id("staff"),
    staffName: v.string(),
    amount: v.number(),
    paymentMode: v.union(
      v.literal("cash"),
      v.literal("online"),
      v.literal("upi")
    ),
    date: v.string(),
    time: v.string(),
    notes: v.optional(v.string()),
  },
  handler: async (ctx, args) => {
    const { id, ...data } = args;
    await ctx.db.patch(id, data);
  },
});

export const remove = mutation({
  args: { id: v.id("records") },
  handler: async (ctx, args) => {
    await ctx.db.delete(args.id);
  },
});

export const dailySummary = query({
  args: { date: v.string() },
  handler: async (ctx, args) => {
    const records = await ctx.db
      .query("records")
      .withIndex("by_date", (q) => q.eq("date", args.date))
      .collect();

    const { dailyTotals, ...summary } = aggregateRecords(records);
    return summary;
  },
});

export const monthlySummary = query({
  args: { yearMonth: v.string() },
  handler: async (ctx, args) => {
    const startDate = args.yearMonth + "-01";
    const endDate = args.yearMonth + "-31";
    const records = await ctx.db
      .query("records")
      .withIndex("by_date", (q) => q.gte("date", startDate).lte("date", endDate))
      .collect();

    return aggregateRecords(records);
  },
});
