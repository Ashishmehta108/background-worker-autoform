import {
  pgTable,
  foreignKey,
  text,
  timestamp,
  unique,
  boolean,
  integer,
  json,
  primaryKey,
} from "drizzle-orm/pg-core";

export const session = pgTable(
  "session",
  {
    sessionToken: text().primaryKey().notNull(),
    userId: text().notNull(),
    expires: timestamp({ mode: "string" }).notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: "session_userId_user_id_fk",
    }).onDelete("cascade"),
  ]
);

export const user = pgTable(
  "user",
  {
    id: text().primaryKey().notNull(),
    name: text(),
    email: text(),
    emailVerified: timestamp({ mode: "string" }),
    image: text(),
    password: text(),
    razorpaySubscriptionId: text(),
    subscriptionStartedAt: timestamp({ mode: "string" }),
    subscriptionExpiresAt: timestamp({ mode: "string" }),
    subscriptionPlan: text().default("free").notNull(),
  },
  (table) => [unique("user_email_unique").on(table.email)]
);

export const apikeyUsageLog = pgTable(
  "apikeyUsageLog",
  {
    id: text().primaryKey().notNull(),
    apikeyId: text().notNull(),
    usedAt: timestamp({ mode: "string" }).defaultNow().notNull(),
    endpoint: text(),
    status: text(),
  },
  (table) => [
    foreignKey({
      columns: [table.apikeyId],
      foreignColumns: [apikey.id],
      name: "apikeyUsageLog_apikeyId_apikey_id_fk",
    }).onDelete("cascade"),
  ]
);

export const apikey = pgTable(
  "apikey",
  {
    id: text().primaryKey().notNull(),
    userId: text().notNull(),
    createdAt: timestamp({ mode: "string" }).defaultNow().notNull(),
    expiresAt: timestamp({ mode: "string" }),
    revoked: boolean().default(false).notNull(),
    dailyLimit: integer().default(3).notNull(),
    dailyUsageCount: integer().default(0).notNull(),
    usageResetAt: timestamp({ mode: "string" }),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: "apikey_userId_user_id_fk",
    }).onDelete("cascade"),
  ]
);

export const persona = pgTable("persona", {
  personaId: text("personaId").primaryKey(),
  personaName: text("personaName").notNull(),
  userId: text("id").references(() => user.id, { onDelete: "cascade" }),
  username: text("name"),
  personaEmail: text("email"),
  personaImage: text("image"),
  personaDescription: text("personadescription"),
  personauserdetaildocs: text("docs"),
  personauserdetailsummary: text("summary"),
  addresses: json("addresses").$type<Address[]>(),
});

export const updationTickets = pgTable("updationTickets", {
  ticketId: text().primaryKey().notNull(),
  tickettype: text().default("updationofbody"),
});

export const personaRequest = pgTable(
  "personaRequest",
  {
    requestId: text().primaryKey().notNull(),
    personaIdReqs: text().notNull(),
  },
  (table) => [
    foreignKey({
      columns: [table.personaIdReqs],
      foreignColumns: [persona.personaId],
      name: "personaRequest_personaIdReqs_persona_personaId_fk",
    }).onDelete("cascade"),
  ]
);

export const formfilledlogs = pgTable(
  "formfilledlogs",
  {
    formId: text().primaryKey().notNull(),
    filledAt: timestamp({ mode: "string" }).defaultNow(),
    success: boolean(),
    personaIdUsed: text(),
  },
  (table) => [
    foreignKey({
      columns: [table.personaIdUsed],
      foreignColumns: [persona.personaId],
      name: "formfilledlogs_personaIdUsed_persona_personaId_fk",
    }).onDelete("cascade"),
  ]
);

export const verificationToken = pgTable(
  "verificationToken",
  {
    identifier: text().notNull(),
    token: text().notNull(),
    expires: timestamp({ mode: "string" }).notNull(),
  },
  (table) => [
    primaryKey({
      columns: [table.identifier, table.token],
      name: "verificationToken_identifier_token_pk",
    }),
  ]
);

export const authenticator = pgTable(
  "authenticator",
  {
    credentialId: text().notNull(),
    userId: text().notNull(),
    providerAccountId: text().notNull(),
    credentialPublicKey: text().notNull(),
    counter: integer().notNull(),
    credentialDeviceType: text().notNull(),
    credentialBackedUp: boolean().notNull(),
    transports: text(),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: "authenticator_userId_user_id_fk",
    }).onDelete("cascade"),
    primaryKey({
      columns: [table.credentialId, table.userId],
      name: "authenticator_userId_credentialID_pk",
    }),
    unique("authenticator_credentialID_unique").on(table.credentialId),
  ]
);

export const account = pgTable(
  "account",
  {
    userId: text().notNull(),
    type: text().notNull(),
    provider: text().notNull(),
    providerAccountId: text().notNull(),
    refreshToken: text("refresh_token"),
    accessToken: text("access_token"),
    expiresAt: integer("expires_at"),
    tokenType: text("token_type"),
    scope: text(),
    idToken: text("id_token"),
    sessionState: text("session_state"),
  },
  (table) => [
    foreignKey({
      columns: [table.userId],
      foreignColumns: [user.id],
      name: "account_userId_user_id_fk",
    }).onDelete("cascade"),
    primaryKey({
      columns: [table.provider, table.providerAccountId],
      name: "account_provider_providerAccountId_pk",
    }),
  ]
);

import { relations } from "drizzle-orm/relations";
import { Address } from "../utils/types";

export const sessionRelations = relations(session, ({ one }) => ({
  user: one(user, {
    fields: [session.userId],
    references: [user.id],
  }),
}));

export const userRelations = relations(user, ({ many }) => ({
  sessions: many(session),
  apikeys: many(apikey),
  personas: many(persona),
  authenticators: many(authenticator),
  accounts: many(account),
}));

export const apikeyUsageLogRelations = relations(apikeyUsageLog, ({ one }) => ({
  apikey: one(apikey, {
    fields: [apikeyUsageLog.apikeyId],
    references: [apikey.id],
  }),
}));

export const apikeyRelations = relations(apikey, ({ one, many }) => ({
  apikeyUsageLogs: many(apikeyUsageLog),
  user: one(user, {
    fields: [apikey.userId],
    references: [user.id],
  }),
}));

export const personaRelations = relations(persona, ({ one, many }) => ({
  user: one(user, {
    fields: [persona.userId],
    references: [user.id],
  }),
  personaRequests: many(personaRequest),
  formfilledlogs: many(formfilledlogs),
}));

export const personaRequestRelations = relations(personaRequest, ({ one }) => ({
  persona: one(persona, {
    fields: [personaRequest.personaIdReqs],
    references: [persona.personaId],
  }),
}));

export const formfilledlogsRelations = relations(formfilledlogs, ({ one }) => ({
  persona: one(persona, {
    fields: [formfilledlogs.personaIdUsed],
    references: [persona.personaId],
  }),
}));

export const authenticatorRelations = relations(authenticator, ({ one }) => ({
  user: one(user, {
    fields: [authenticator.userId],
    references: [user.id],
  }),
}));

export const accountRelations = relations(account, ({ one }) => ({
  user: one(user, {
    fields: [account.userId],
    references: [user.id],
  }),
}));
