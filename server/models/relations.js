import { relations } from 'drizzle-orm';
import { User } from './user.js';
import { Badge } from './badge.js';
import { Draft } from './drafts.js';
import { Follower } from './followers.js';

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
  badgesCreated: many(Badge),
  draftsCreated: many(Draft),
  followingYou: many(Follower, { relationName: 'followingYou' }),
  youreFollowing: many(Follower, { relationName: 'youreFollowing' }),
}));

const followerRelations = relations(Follower, ({ one }) => ({
  follower: one(User, {
    fields: [Follower.userId],
    references: [User.id],
    relationName: 'youreFollowing',
  }),
  followedUser: one(User, {
    fields: [Follower.followingUserId],
    references: [User.id],
    relationName: 'followingYou',
  }),
}));

export const Relations = {
  users: User,
  badges: Badge,
  drafts: Draft,
  followers: Follower,
  userRelations,
  followerRelations,
  badgeRelations,
  draftRelations,
};
