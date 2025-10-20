import { pgTable, foreignKey, text, timestamp, unique, boolean, integer, json, primaryKey } from "drizzle-orm/pg-core"
import { sql } from "drizzle-orm"



export const session = pgTable("session", {
	sessionToken: text().primaryKey().notNull(),
	userId: text().notNull(),
	expires: timestamp({ mode: 'string' }).notNull(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "session_userId_user_id_fk"
		}).onDelete("cascade"),
]);

export const user = pgTable("user", {
	id: text().primaryKey().notNull(),
	name: text(),
	email: text(),
	emailVerified: timestamp({ mode: 'string' }),
	image: text(),
	password: text(),
	razorpaySubscriptionId: text(),
	subscriptionStartedAt: timestamp({ mode: 'string' }),
	subscriptionExpiresAt: timestamp({ mode: 'string' }),
	subscriptionPlan: text().default('free').notNull(),
}, (table) => [
	unique("user_email_unique").on(table.email),
]);

export const apikeyUsageLog = pgTable("apikeyUsageLog", {
	id: text().primaryKey().notNull(),
	apikeyId: text().notNull(),
	usedAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	endpoint: text(),
	status: text(),
}, (table) => [
	foreignKey({
			columns: [table.apikeyId],
			foreignColumns: [apikey.id],
			name: "apikeyUsageLog_apikeyId_apikey_id_fk"
		}).onDelete("cascade"),
]);

export const apikey = pgTable("apikey", {
	id: text().primaryKey().notNull(),
	userId: text().notNull(),
	createdAt: timestamp({ mode: 'string' }).defaultNow().notNull(),
	expiresAt: timestamp({ mode: 'string' }),
	revoked: boolean().default(false).notNull(),
	dailyLimit: integer().default(3).notNull(),
	dailyUsageCount: integer().default(0).notNull(),
	usageResetAt: timestamp({ mode: 'string' }),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "apikey_userId_user_id_fk"
		}).onDelete("cascade"),
]);

export const persona = pgTable("persona", {
	personaId: text().primaryKey().notNull(),
	personaName: text().notNull(),
	id: text(),
	name: text(),
	email: text(),
	image: text(),
	personadescription: text(),
	docs: text(),
	summary: text(),
	addresses: json(),
}, (table) => [
	foreignKey({
			columns: [table.id],
			foreignColumns: [user.id],
			name: "persona_id_user_id_fk"
		}).onDelete("cascade"),
]);

export const updationTickets = pgTable("updationTickets", {
	ticketId: text().primaryKey().notNull(),
	tickettype: text().default('updationofbody'),
});

export const personaRequest = pgTable("personaRequest", {
	requestId: text().primaryKey().notNull(),
	personaIdReqs: text().notNull(),
}, (table) => [
	foreignKey({
			columns: [table.personaIdReqs],
			foreignColumns: [persona.personaId],
			name: "personaRequest_personaIdReqs_persona_personaId_fk"
		}).onDelete("cascade"),
]);

export const formfilledlogs = pgTable("formfilledlogs", {
	formId: text().primaryKey().notNull(),
	filledAt: timestamp({ mode: 'string' }).defaultNow(),
	success: boolean(),
	personaIdUsed: text(),
}, (table) => [
	foreignKey({
			columns: [table.personaIdUsed],
			foreignColumns: [persona.personaId],
			name: "formfilledlogs_personaIdUsed_persona_personaId_fk"
		}).onDelete("cascade"),
]);

export const verificationToken = pgTable("verificationToken", {
	identifier: text().notNull(),
	token: text().notNull(),
	expires: timestamp({ mode: 'string' }).notNull(),
}, (table) => [
	primaryKey({ columns: [table.identifier, table.token], name: "verificationToken_identifier_token_pk"}),
]);

export const authenticator = pgTable("authenticator", {
	credentialId: text().notNull(),
	userId: text().notNull(),
	providerAccountId: text().notNull(),
	credentialPublicKey: text().notNull(),
	counter: integer().notNull(),
	credentialDeviceType: text().notNull(),
	credentialBackedUp: boolean().notNull(),
	transports: text(),
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "authenticator_userId_user_id_fk"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.credentialId, table.userId], name: "authenticator_userId_credentialID_pk"}),
	unique("authenticator_credentialID_unique").on(table.credentialId),
]);

export const account = pgTable("account", {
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
}, (table) => [
	foreignKey({
			columns: [table.userId],
			foreignColumns: [user.id],
			name: "account_userId_user_id_fk"
		}).onDelete("cascade"),
	primaryKey({ columns: [table.provider, table.providerAccountId], name: "account_provider_providerAccountId_pk"}),
]);
