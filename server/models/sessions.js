import { sql } from 'drizzle-orm';
import { mysqlTable, varchar, datetime } from 'drizzle-orm/mysql-core';

export const Session = mysqlTable('sessions', {
  id: varchar('id', { length: 36 })
    .notNull()
    .primaryKey(),
  userId: varchar('userId', { length: 36 })
    .notNull(),
  email: varchar('email', { length: 255 }),
  createdAt: datetime('createdAt', { mode: 'string', fsp: 3 })
      .default(sql`CURRENT_TIMESTAMP(3)`).notNull(),
});
