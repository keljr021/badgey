import { sql } from 'drizzle-orm';
import { customType, mysqlTable, char, varchar, text, tinyint, datetime, json } from 'drizzle-orm/mysql-core';

const customLongBlob = customType({
  dataType() {
    return 'LONGBLOB';
  },
  toDriver(value) {
    return value;
  },
  fromDriver(value) {
    return value;
  },
});

export const Badge = mysqlTable('badges', {
  id: varchar('id', { length: 36 })
    .notNull()
    .primaryKey(),
  authorId: varchar('authorId', { length: 36 }).notNull(),
  image: customLongBlob('image'),
  name: varchar('name', { length: 255 }),
  description: text('description'),
  status: varchar('status', { length: 5 }),
  rejectReason: text('rejectReason'),
  createdAt: datetime('createdAt', { mode: 'string', fsp: 3 })
    .default(sql`CURRENT_TIMESTAMP(3)`).notNull(),
  isDraft: tinyint('isDraft'),
  updatedAt: datetime('updatedAt', { mode: 'string', fsp: 3 })
    .default(sql`CURRENT_TIMESTAMP(3)`).notNull(),
  canvas: json(),
  nodes: json(),
});