import { relations } from "drizzle-orm/relations";
import { user, session, apikey, apikeyUsageLog, persona, personaRequest, formfilledlogs, authenticator, account } from "./schema";

export const sessionRelations = relations(session, ({one}) => ({
	user: one(user, {
		fields: [session.userId],
		references: [user.id]
	}),
}));

export const userRelations = relations(user, ({many}) => ({
	sessions: many(session),
	apikeys: many(apikey),
	personas: many(persona),
	authenticators: many(authenticator),
	accounts: many(account),
}));

export const apikeyUsageLogRelations = relations(apikeyUsageLog, ({one}) => ({
	apikey: one(apikey, {
		fields: [apikeyUsageLog.apikeyId],
		references: [apikey.id]
	}),
}));

export const apikeyRelations = relations(apikey, ({one, many}) => ({
	apikeyUsageLogs: many(apikeyUsageLog),
	user: one(user, {
		fields: [apikey.userId],
		references: [user.id]
	}),
}));

export const personaRelations = relations(persona, ({one, many}) => ({
	user: one(user, {
		fields: [persona.id],
		references: [user.id]
	}),
	personaRequests: many(personaRequest),
	formfilledlogs: many(formfilledlogs),
}));

export const personaRequestRelations = relations(personaRequest, ({one}) => ({
	persona: one(persona, {
		fields: [personaRequest.personaIdReqs],
		references: [persona.personaId]
	}),
}));

export const formfilledlogsRelations = relations(formfilledlogs, ({one}) => ({
	persona: one(persona, {
		fields: [formfilledlogs.personaIdUsed],
		references: [persona.personaId]
	}),
}));

export const authenticatorRelations = relations(authenticator, ({one}) => ({
	user: one(user, {
		fields: [authenticator.userId],
		references: [user.id]
	}),
}));

export const accountRelations = relations(account, ({one}) => ({
	user: one(user, {
		fields: [account.userId],
		references: [user.id]
	}),
}));