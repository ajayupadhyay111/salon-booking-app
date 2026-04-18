import { defineSchema, defineTable } from "convex/server";
import { v } from "convex/values";

export default defineSchema({
  staff: defineTable({
    name: v.string(),
    phone: v.optional(v.string()),
    isActive: v.boolean(),
  }),

  services: defineTable({
    name: v.string(),
    price: v.number(),
    isActive: v.boolean(),
  }),

  records: defineTable({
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
    date: v.string(), // "YYYY-MM-DD" format
    time: v.string(), // "HH:MM" format
    notes: v.optional(v.string()),
  }).index("by_date", ["date"])
    .index("by_staff", ["staffId"])
    .index("by_payment_mode", ["paymentMode"]),
});
