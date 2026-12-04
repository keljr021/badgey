import { relations } from 'drizzle-orm';
import { User } from './models/user.js';
import { Badge } from './models/badge.js';
import { Draft } from './models/drafts.js';

const badgeRelations = relations(Badge, ({ one }) => ({
    author: one(User, {
        name: [User.id],
        id: [Badge.userId],
    }),
}));

const draftRelations = relations(Draft, ({ one }) => ({
    author: one(User, {
        name: [User.id],
        id: [Badge.userId],
    }),
}));

const userRelations = relations(User, ({ many }) => ({
    createdBadges: many(Badge, {
        authorId: [Badge.authorId]
    }),
}));

export const Relations = {
    ...badgeRelations,
    ...draftRelations,
    ...userRelations,
};