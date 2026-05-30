import {
  pgTable, text, integer, decimal, boolean, timestamp,
  uuid, pgEnum, jsonb, index, varchar
} from "drizzle-orm/pg-core";
import { relations } from "drizzle-orm";

// Enums
export const userRoleEnum = pgEnum("user_role", ["customer", "employee", "admin"]);
export const appointmentStatusEnum = pgEnum("appointment_status", [
  "pending", "scheduled", "confirmed", "technician_en_route",
  "arrived", "in_progress", "completed", "cancelled", "no_show"
]);
export const paymentStatusEnum = pgEnum("payment_status", [
  "pending", "deposit_paid", "paid", "refunded", "partially_refunded", "failed"
]);
export const vehicleTypeEnum = pgEnum("vehicle_type", [
  "coupe", "sedan", "suv", "truck", "van", "rv", "boat", "motorcycle", "other"
]);
export const membershipTierEnum = pgEnum("membership_tier", ["bronze", "silver", "gold"]);
export const notificationTypeEnum = pgEnum("notification_type", [
  "email", "sms", "push", "in_app"
]);

// Users
export const users = pgTable("users", {
  id: uuid("id").primaryKey().defaultRandom(),
  clerkId: varchar("clerk_id", { length: 255 }).unique().notNull(),
  email: varchar("email", { length: 255 }).unique().notNull(),
  firstName: varchar("first_name", { length: 100 }),
  lastName: varchar("last_name", { length: 100 }),
  phone: varchar("phone", { length: 20 }),
  role: userRoleEnum("role").default("customer").notNull(),
  avatarUrl: text("avatar_url"),
  stripeCustomerId: varchar("stripe_customer_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  clerkIdIdx: index("users_clerk_id_idx").on(table.clerkId),
  emailIdx: index("users_email_idx").on(table.email),
}));

// Vehicles
export const vehicles = pgTable("vehicles", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  make: varchar("make", { length: 100 }).notNull(),
  model: varchar("model", { length: 100 }).notNull(),
  year: integer("year").notNull(),
  color: varchar("color", { length: 100 }),
  vin: varchar("vin", { length: 17 }).unique(),
  licensePlate: varchar("license_plate", { length: 20 }),
  vehicleType: vehicleTypeEnum("vehicle_type").default("sedan").notNull(),
  mileage: integer("mileage"),
  notes: text("notes"),
  isActive: boolean("is_active").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("vehicles_user_id_idx").on(table.userId),
  vinIdx: index("vehicles_vin_idx").on(table.vin),
}));

// Services
export const services = pgTable("services", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 100 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(),
  baseDurationMinutes: integer("base_duration_minutes").notNull(),
  basePriceCents: integer("base_price_cents").notNull(),
  // Multipliers by vehicle type
  priceMultipliers: jsonb("price_multipliers").default({}),
  isActive: boolean("is_active").default(true),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Service Addons
export const serviceAddons = pgTable("service_addons", {
  id: uuid("id").primaryKey().defaultRandom(),
  serviceId: uuid("service_id").references(() => services.id),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  priceCents: integer("price_cents").notNull(),
  durationMinutes: integer("duration_minutes").default(0),
  isActive: boolean("is_active").default(true),
});

// Employees
export const employees = pgTable("employees", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).unique().notNull(),
  employeeNumber: varchar("employee_number", { length: 20 }).unique(),
  specializations: text("specializations").array(),
  isAvailable: boolean("is_available").default(true),
  hourlyRateCents: integer("hourly_rate_cents"),
  commissionPercent: decimal("commission_percent", { precision: 5, scale: 2 }),
  hireDate: timestamp("hire_date"),
  certifications: text("certifications").array(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
});

// Appointments
export const appointments = pgTable("appointments", {
  id: uuid("id").primaryKey().defaultRandom(),
  appointmentNumber: varchar("appointment_number", { length: 20 }).unique().notNull(),
  customerId: uuid("customer_id").references(() => users.id).notNull(),
  vehicleId: uuid("vehicle_id").references(() => vehicles.id),
  serviceId: uuid("service_id").references(() => services.id).notNull(),
  employeeId: uuid("employee_id").references(() => employees.id),
  status: appointmentStatusEnum("status").default("pending").notNull(),
  scheduledAt: timestamp("scheduled_at").notNull(),
  estimatedDurationMinutes: integer("estimated_duration_minutes"),
  serviceAddress: text("service_address"),
  serviceType: varchar("service_type", { length: 20 }).default("mobile"),
  subtotalCents: integer("subtotal_cents").notNull(),
  depositCents: integer("deposit_cents"),
  totalCents: integer("total_cents").notNull(),
  balanceDueCents: integer("balance_due_cents"),
  internalNotes: text("internal_notes"),
  customerNotes: text("customer_notes"),
  beforePhotos: text("before_photos").array(),
  afterPhotos: text("after_photos").array(),
  completedAt: timestamp("completed_at"),
  cancelledAt: timestamp("cancelled_at"),
  cancellationReason: text("cancellation_reason"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  customerIdIdx: index("appointments_customer_id_idx").on(table.customerId),
  statusIdx: index("appointments_status_idx").on(table.status),
  scheduledAtIdx: index("appointments_scheduled_at_idx").on(table.scheduledAt),
  employeeIdIdx: index("appointments_employee_id_idx").on(table.employeeId),
}));

// Appointment Addons
export const appointmentAddons = pgTable("appointment_addons", {
  id: uuid("id").primaryKey().defaultRandom(),
  appointmentId: uuid("appointment_id").references(() => appointments.id, { onDelete: "cascade" }).notNull(),
  addonId: uuid("addon_id").references(() => serviceAddons.id),
  name: varchar("name", { length: 255 }).notNull(),
  priceCents: integer("price_cents").notNull(),
});

// Payments
export const payments = pgTable("payments", {
  id: uuid("id").primaryKey().defaultRandom(),
  appointmentId: uuid("appointment_id").references(() => appointments.id).notNull(),
  customerId: uuid("customer_id").references(() => users.id).notNull(),
  stripePaymentIntentId: varchar("stripe_payment_intent_id", { length: 255 }).unique(),
  stripeChargeId: varchar("stripe_charge_id", { length: 255 }),
  amountCents: integer("amount_cents").notNull(),
  status: paymentStatusEnum("status").default("pending").notNull(),
  isDeposit: boolean("is_deposit").default(false),
  paymentMethod: varchar("payment_method", { length: 50 }),
  receiptUrl: text("receipt_url"),
  paidAt: timestamp("paid_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  appointmentIdIdx: index("payments_appointment_id_idx").on(table.appointmentId),
  stripeIntentIdx: index("payments_stripe_intent_idx").on(table.stripePaymentIntentId),
}));

// Service Logs (Vehicle History)
export const serviceLogs = pgTable("service_logs", {
  id: uuid("id").primaryKey().defaultRandom(),
  appointmentId: uuid("appointment_id").references(() => appointments.id),
  vehicleId: uuid("vehicle_id").references(() => vehicles.id).notNull(),
  customerId: uuid("customer_id").references(() => users.id).notNull(),
  employeeId: uuid("employee_id").references(() => employees.id),
  servicePerformed: varchar("service_performed", { length: 255 }).notNull(),
  productsUsed: text("products_used").array(),
  technicianNotes: text("technician_notes"),
  paintReadingsBefore: jsonb("paint_readings_before"),
  paintReadingsAfter: jsonb("paint_readings_after"),
  photos: text("photos").array(),
  performedAt: timestamp("performed_at").defaultNow().notNull(),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  vehicleIdIdx: index("service_logs_vehicle_id_idx").on(table.vehicleId),
}));

// Gallery
export const galleryItems = pgTable("gallery_items", {
  id: uuid("id").primaryKey().defaultRandom(),
  appointmentId: uuid("appointment_id").references(() => appointments.id),
  category: varchar("category", { length: 100 }).notNull(),
  vehicleDescription: varchar("vehicle_description", { length: 255 }),
  serviceDescription: varchar("service_description", { length: 255 }),
  beforeImageUrl: text("before_image_url"),
  afterImageUrl: text("after_image_url"),
  isPublic: boolean("is_public").default(true),
  isFeatured: boolean("is_featured").default(false),
  sortOrder: integer("sort_order").default(0),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Reviews
export const reviews = pgTable("reviews", {
  id: uuid("id").primaryKey().defaultRandom(),
  customerId: uuid("customer_id").references(() => users.id),
  appointmentId: uuid("appointment_id").references(() => appointments.id),
  rating: integer("rating").notNull(),
  title: varchar("title", { length: 255 }),
  body: text("body"),
  platform: varchar("platform", { length: 50 }).default("internal"),
  externalId: varchar("external_id", { length: 255 }),
  isVerified: boolean("is_verified").default(false),
  isFeatured: boolean("is_featured").default(false),
  isPublic: boolean("is_public").default(true),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  ratingIdx: index("reviews_rating_idx").on(table.rating),
}));

// Memberships
export const memberships = pgTable("memberships", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  tier: membershipTierEnum("tier").notNull(),
  status: varchar("status", { length: 50 }).default("active"),
  stripeSubscriptionId: varchar("stripe_subscription_id", { length: 255 }).unique(),
  stripePriceId: varchar("stripe_price_id", { length: 255 }),
  currentPeriodStart: timestamp("current_period_start"),
  currentPeriodEnd: timestamp("current_period_end"),
  cancelledAt: timestamp("cancelled_at"),
  vehicleId: uuid("vehicle_id").references(() => vehicles.id),
  createdAt: timestamp("created_at").defaultNow().notNull(),
  updatedAt: timestamp("updated_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("memberships_user_id_idx").on(table.userId),
}));

// Notifications
export const notifications = pgTable("notifications", {
  id: uuid("id").primaryKey().defaultRandom(),
  userId: uuid("user_id").references(() => users.id, { onDelete: "cascade" }).notNull(),
  type: notificationTypeEnum("type").notNull(),
  title: varchar("title", { length: 255 }).notNull(),
  body: text("body"),
  data: jsonb("data"),
  isRead: boolean("is_read").default(false),
  sentAt: timestamp("sent_at"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
}, (table) => ({
  userIdIdx: index("notifications_user_id_idx").on(table.userId),
  isReadIdx: index("notifications_is_read_idx").on(table.isRead),
}));

// Time Entries (Employee Clock In/Out)
export const timeEntries = pgTable("time_entries", {
  id: uuid("id").primaryKey().defaultRandom(),
  employeeId: uuid("employee_id").references(() => employees.id).notNull(),
  appointmentId: uuid("appointment_id").references(() => appointments.id),
  clockedInAt: timestamp("clocked_in_at").notNull(),
  clockedOutAt: timestamp("clocked_out_at"),
  totalMinutes: integer("total_minutes"),
  notes: text("notes"),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Products (E-commerce)
export const products = pgTable("products", {
  id: uuid("id").primaryKey().defaultRandom(),
  slug: varchar("slug", { length: 255 }).unique().notNull(),
  name: varchar("name", { length: 255 }).notNull(),
  description: text("description"),
  category: varchar("category", { length: 100 }).notNull(),
  priceCents: integer("price_cents").notNull(),
  imageUrl: text("image_url"),
  isActive: boolean("is_active").default(true),
  inventory: integer("inventory").default(-1),
  stripeProductId: varchar("stripe_product_id", { length: 255 }),
  stripePriceId: varchar("stripe_price_id", { length: 255 }),
  createdAt: timestamp("created_at").defaultNow().notNull(),
});

// Relations
export const usersRelations = relations(users, ({ many, one }) => ({
  vehicles: many(vehicles),
  appointments: many(appointments),
  memberships: many(memberships),
  reviews: many(reviews),
  notifications: many(notifications),
  employee: one(employees, { fields: [users.id], references: [employees.userId] }),
}));

export const vehiclesRelations = relations(vehicles, ({ one, many }) => ({
  user: one(users, { fields: [vehicles.userId], references: [users.id] }),
  appointments: many(appointments),
  serviceLogs: many(serviceLogs),
}));

export const appointmentsRelations = relations(appointments, ({ one, many }) => ({
  customer: one(users, { fields: [appointments.customerId], references: [users.id] }),
  vehicle: one(vehicles, { fields: [appointments.vehicleId], references: [vehicles.id] }),
  service: one(services, { fields: [appointments.serviceId], references: [services.id] }),
  employee: one(employees, { fields: [appointments.employeeId], references: [employees.id] }),
  addons: many(appointmentAddons),
  payments: many(payments),
  serviceLog: one(serviceLogs, { fields: [appointments.id], references: [serviceLogs.appointmentId] }),
}));
