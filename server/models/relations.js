import { relations } from 'drizzle-orm';
import { User } from './user.js';
import { Badge } from './badge.js';
import { Draft } from './drafts.js';

const badgeRelations = relations(Badge, ({ one }) => ({
  author: one(User, {
    fields: [Badge.authorId],
    references: [User.id],
  }),
}));

const draftRelations = relations(Draft, ({ one }) => ({
  author: one(User, {
    fields: [Draft.authorId],
    references: [User.id],
  }),
}));

const userRelations = relations(User, ({ many }) => ({
  badgesAuthored: many(Badge),
  draftsAuthored: many(Draft),
}));

export const Relations = {
  users: User,
  badges: Badge,
  drafts: Draft,
  userRelations,
  badgeRelations,
  draftRelations,
};
