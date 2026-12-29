import { buildSchema } from 'graphql';
import { createHandler } from 'graphql-http/lib/use/express';
import { db } from './drizzle.js'
import { relations, eq, or, like, sql, and } from 'drizzle-orm';
import { ruruHTML } from 'ruru/server';
import { v4 as uuidv4 } from 'uuid';
import bcrypt from 'bcrypt';

import multer from 'multer';
import express from 'express';
import session from 'express-session';
import cors from 'cors';

import { User } from './models/user.js';
import { Badge } from './models/badge.js';
import { Draft } from './models/drafts.js';
import { Follower } from './models/followers.js';
import { Session as UserSession } from './models/sessions.js';
import { Relations } from './models/relations.js';
import { createFollower } from '../client/src/gql/followerQuery.js';
 
// Construct a schema, using GraphQL schema language
const schema = buildSchema(
`
  scalar Upload

  type Badge {
    id: String
    authorId: String
    image: Upload
    name: String
    description: String
    createdAt: String
    updatedAt: String
    isDraft: Boolean
    status: String
    rejectReason: String
    canvas: String
    nodes: String
    author: User
  }

  input BadgeInfo {
    id: String
    authorId: String
    image: Upload
    name: String
    description: String
    isDraft: Boolean
    status: String
    rejectReason: String
    createdAt: String
    updatedAt: String
    canvas: String
    nodes: String
  }

  type User {
    id: String
    userType: String
    image: Upload
    name: String
    username: String
    email: String
    dob: String
    password: String
    company: String
    description: String
    createdAt: String
    lastLogin: String
    isEmailVerified: Boolean
    isLocked: Boolean
    obtainedBadgeIds: String
    badgesCreated: [Badge]
    draftsCreated: [Draft]
    followingYou: [User]
    youreFollowing: [User]
    topBadgeIds: String
  }

  input UserInfo {
    id: String
    userType: String
    image: Upload
    name: String
    username: String
    email: String
    dob: String
    password: String
    company: String
    description: String
    createdAt: String
    lastLogin: String
    isEmailVerified: Boolean
    isLocked: Boolean
    topBadgeIds: String
    obtainedBadgeIds: String
  }

  type Draft {
    id: String
    authorId: String
    name: String
    canvas: String
    nodes: String
    createdAt: String
    updatedAt: String
  }

  input DraftInfo {
    id: String
    authorId: String
    name: String
    canvas: String
    nodes: String
    createdAt: String
    updatedAt: String
  }

  type Follower {
    id: String
    userId: String
    followingUserId: String
    createdAt: String
  }

  input FollowerInfo {
    id: String
    userId: String
    followingUserId: String
    createdAt: String
  }

  type Query {
    badges: [Badge]
    badge(id: String): Badge
    getBadges: [Badge]
    users: [User] 
    user(id: String): User
    queryUsers(key: String, value: String): [User]
    searchUsers(query: String): [User]
    loginUser(username: String, password: String): User
    drafts: [Draft]
    draft(id: String): Draft
    followers: [Follower]
    follower(id: String): Follower 
    checkIfFollowing(userId: String, followingUserId: String): [Follower] 
  }

  type Mutation {
    createBadge(input: BadgeInfo): Badge
    updateBadge(id: String, input: BadgeInfo): Badge
    deleteBadge(id: String): String
    createUser(input: UserInfo): User
    updateUser(id: String, input: UserInfo): User
    updatePassword(id: String, password: String): User
    deleteUser(id: String): String
    createDraft(input: DraftInfo): Draft
    updateDraft(id: String, input: DraftInfo): Draft
    deleteDraft(id: String): String
    createFollower(userId: String, followingUserId: String): Follower
    deleteFollower(userId: String, followingUserId: String): String
  }
`
);

const serializeJsonString = (value) => (
  value == null || typeof value === 'string' ? value : JSON.stringify(value)
);

for (const typeName of ['Badge', 'Draft']) {
  const fields = schema.getType(typeName).getFields();
  for (const fieldName of ['canvas', 'nodes']) {
    fields[fieldName].resolve = (source) => serializeJsonString(source[fieldName]);
  }
}

const userFields = schema.getType('User').getFields();
userFields.followingYou.resolve = async ({ id }) => {
  const followers = await db.query.followers.findMany({
    where: eq(Follower.followingUserId, id),
    with: { follower: true },
  });
  return followers.map(({ follower }) => follower);
};
userFields.youreFollowing.resolve = async ({ id }) => {
  const followedUsers = await db.query.followers.findMany({
    where: eq(Follower.userId, id),
    with: { followedUser: true },
  });
  return followedUsers.map(({ followedUser }) => followedUser);
};
 
// The root provides a resolver function for each API endpoint
const badgeQueryOptions = {
  columns: {
    id: true,
    authorId: true,
    name: true,
    description: true,
    createdAt: true,
    updatedAt: true,
    isDraft: true,
    status: true,
    rejectReason: true,
    canvas: true,
    nodes: true,
  },
  with: {
    author: {
      columns: {
        id: true,
        userType: true,
        name: true,
        username: true,
        email: true,
        dob: true,
        company: true,
        description: true,
        createdAt: true,
        lastLogin: true,
        isEmailVerified: true,
        isLocked: true,
        obtainedBadgeIds: true,
      },
    },
  },
};

const root = {
  async badges() {
    const badges = await db.query.badges.findMany(badgeQueryOptions);
    return badges;
  },

  async badge({ id }) {
    return db.query.badges.findFirst({
      ...badgeQueryOptions,
      where: eq(Badge.id, id),
    });
  },

  async getBadges({ input }) {

    const badgeIdArray = input.badgeIds;
    let outputBadges = [];
    
    for (let i = 0; i < badgeIdArray.length; i++) {
      const badge = await this.badge({ id: badgeIdArray[i] });
      outputBadges.push(badge);
    }
    return outputBadges;
  },

  async createBadge({ input }) {
    const newBadgeId = uuidv4();

    const canvasData = input.canvas ? input.canvas : null;
    const nodesData = input.nodes ? input.nodes : null;

    const badgeInfo = {
      id: newBadgeId,
      authorId: input.authorId,
      image: input.image,
      name: input.name,
      description: input.description,
      status: 'P',
      isDraft: input.isDraft,
      rejectReason: '',
      canvas: canvasData,
      nodes: nodesData,
    };

    await db.insert(Badge).values(badgeInfo);

    return db.query.badges.findFirst({
      ...badgeQueryOptions,
      where: eq(Badge.id, newBadgeId),
    });
  },

  async updateBadge({ id, input }) {

    await db.update(Badge)
      .set(input)
      .where(eq(Badge.id, id));

    return db.query.badges.findFirst({
      ...badgeQueryOptions,
      where: eq(Badge.id, id),
    });
  },

  async deleteBadge({ id }) {
    await db.delete(Badge).where(eq(Badge.id, id));
    return 'Badge ' + id + ' deleted.';
  },

  async users() {
    const users = await db.query.users.findMany({
      with: {
        badgesCreated: true,
        draftsCreated: true,
      },
    });
    return users;
  },

  async user({ id }) {
    return db.query.users.findFirst({
      where: eq(User.id, id),
      with: {
        badgesCreated: true,
        draftsCreated: true,
      },
    });
  },

  async queryUsers({ key, value }) {

    const users = await db.select()
      .from(User)
      .where(eq(User[key], value));

    return users;
  },

  async searchUsers({ query }) {
    const users = await db.select()
      .from(User)
      .where(
        or(
          like(User.name, `%${query}%`),
          like(User.username, `%${query}%`),
          like(User.email, `%${query}%`),
          like(User.description, `%${query}%`),
        )
      )
    return users;

  },

  async createUser({ input }) {
    const newUserId = uuidv4();

    console.log(' - [createUser] input: ', input);

    input.id = newUserId;
    input.password = await bcrypt.hash(input.password, 10);
    input.dob = new Date(input.dob);
    input.createdAt = sql`NOW()`;
    input.lastLogin = sql`NOW()`;

    await db.insert(User).values(input);

    const target = await db.select()
      .from(User)
      .where(eq(User.id, newUserId))
      .limit(1);

    return target[0];
  },

  async updateUser({ id, input }) {   
    await db.update(User)
      .set(input)
      .where(eq(User.id, id));

    const target = await db.select()
      .from(User)
      .where(eq(User.id, id))
      .limit(1);

    return target[0];
  },

  async updatePassword({ id, password }) {
    console.log('update password triggered.');
    const encryptedPassword = await bcrypt.hash(password, 10);

    await db.update(User)
      .set({ password: encryptedPassword })
      .where(eq(User.id, id));

    const target = await db.select()
      .from(User)
      .where(eq(User.id, id))
      .limit(1);

    return target[0];
  },

  async deleteUser({ id }) {
    await db.delete(User).where(eq(User.id, id));
    return 'User ' + id + ' deleted.';
  },

  async loginUser({ username, password }) {
    let targetUser = await db.select()
      .from(User)
      .where(
        or(
          eq(User.username, username),
          eq(User.email, username)
        )
      );

    if (targetUser.length > 0) {
      targetUser = targetUser[0];

      if (targetUser.isLocked === 1) 
        return { message: 'user-locked' };
      else {
        let passwordMatches = await bcrypt.compare(password, targetUser.password);
        if (passwordMatches) {
          await db.update(User)
            .set({ lastLogin:  sql`NOW()` })
            .where(eq(User.id, targetUser.id));
          
          return targetUser;
        }
      }
    }
  },

  async drafts() {
    const drafts = await db.select().from(Draft);
    return drafts;
  },

  async draft({ id }) {
    const targetDrafts = await db.select()
      .from(Draft)
      .where(eq(Draft.id, id))
      .limit(1);
      return targetDrafts[0];
  },

  async createDraft({ input }) {
    const newDraftId = uuidv4();

    const draftInfo = {
      id: newDraftId,
      authorId: input.authorId,
      name: input.name,
      canvas: input.canvas,
      nodes: input.nodes,
    };

    console.log('[createDraft] - draftInfo: ', draftInfo);

    await db.insert(Draft).values(draftInfo);

    const target = await db.select()
      .from(Draft)
      .where(eq(Draft.id, newDraftId))
      .limit(1);

    return target[0];
  },

  async deleteDraft({ id }) {
    await db.delete(Draft).where(eq(Draft.id, id));
    return 'Draft ' + id + ' deleted.';
  },

  async updateDraft({ id, input }) {   
    await db.update(Draft)
      .set(input)
      .where(eq(Draft.id, id));

    const target = await db.select()
      .from(User)
      .where(eq(Draft.id, id))
      .limit(1);

    return target[0];
  },

  async deleteUser({ id }) {
    await db.delete(Draft).where(eq(Draft.id, id));
    return 'Draft ' + id + ' deleted.';
  },

  async createFollower({ userId, followingUserId }) {

    try {
      const newFollowerId = uuidv4();
  
      const followerInfo = {
        id: newFollowerId,
        userId: userId,
        followingUserId: followingUserId,
        createdAt: sql`NOW()`,
      };
  
      await db.insert(Follower).values(followerInfo);
  
      return 'Follower ' + followingUserId + ' added to account.';

    } catch (e) {
      console.error('[createFollower] error: ', e.message);
      console.error('[createFollower] error: ', e.cause);
    }
  },

  async checkIfFollowing({ userId, followingUserId }) {
    let targetFollowers = await db.select()
      .from(Follower)
      .where(
        eq(Follower.userId, userId),
        eq(Follower.followingUserId, followingUserId),
      );

    return targetFollowers;
  },

  async deleteFollower({ userId, followingUserId }) {

    let targetFollower = await db.select()
      .from(Follower)
      .where(
        eq(Follower.userId, userId),
        eq(Follower.followingUserId, followingUserId),
      )
      .limit(1);

    if (targetFollower.length > 0) {
      let deletedFollower = await db.delete(Follower).where(eq(Follower.id, targetFollower[0].id));
      return 'Follower ' + followingUserId + ' deleted from account.';
    } else {
      return 'Follower not found.';
    } 

  }

};
 
// Keep the uploaded Blob in memory as a Node Buffer
const upload = multer({
  storage: multer.memoryStorage(),
  limits: { fileSize: 50 * 1024 * 1024 }, // Allow up to 50MB
});


const app = express();
app.use(cors());

app.use(express.json());

// Set up session middleware
app.use(session({
  genid: (req) => {
      console.log('session id created');
    return uuidv4();
  },
  secret: 'mySecretKey', // used to sign the session ID cookie
  resave: false, // do not save the session if it's not modified
  // do not save new sessions that have not been modified
  saveUninitialized: false,
  }
));

// Middleware to log session data
app.use((req, res, next) => {
  console.log('Session:', req.session);
  next();
});


app.get('/', (_req, res) => {
  res.type('html');
  res.end(ruruHTML({ endpoint: '/graphql' }));
});


app.post('/login', async (req, res, next) => {

  //Check user values 
  const loginUser = await root.loginUser({
    username: req.body.username,
    password: req.body.password,
  });

  //If password matches
  if (loginUser) {

    if (loginUser.message) {
      if (loginUser.message === 'user-locked') {
        return res.status(401).json({
          code: 'USER_LOCKED',
          message: 'This user account has been locked.',
        });
      } else {
        return res.status(401).json({
          code: 'LOGIN_ERROR',
          message: 'Login cannot be completed at this time. Please try again later.',
        });
      }
    }
  
    //Set a new session in the DB
    const sessionInfo = {
      id: uuidv4(),
      userId: loginUser.id,
      email: loginUser.email,
      createdAt: sql`NOW()`,
    }
    
    await db.insert(UserSession).values(sessionInfo);

    const newSession = await db.select()
      .from(UserSession)
      .where(eq(UserSession.userId, loginUser.id))
      .limit(1);
    
    if (newSession) {
      return res.send({
        session: newSession[0],
        user: loginUser,
      });
    } else {
      return res.status(401).json({ 
        code: 'NO_SESSION',
        message: 'No session found.'
      });
    }
  }
  else {
    return res.status(401).json({ 
      code: 'INVALID_CREDENTIALS',
      message: 'The username or password is incorrect. Please check your credentials and try again.'
    });
  }
});

app.post('/register', async (req, res, next) => {

  //Search to make sure user doesn't already exist
  const searchUsers = await root.searchUsers({ query: req.body.email });
  
  if (searchUsers.length > 0) {
    return res.status(401).json({
      code: 'ALREADY_REG',
      message: 'User account already registered.'
    });
  }

  //Create a new user 
  const registerUser = await root.createUser({
      input: {
        userType: req.body.userType,
        name: req.body.name,
        username: req.body.username,
        password: req.body.password,
        email: req.body.email,
        dob: req.body.dob,
        company: req.body.company,
        description: req.body.description,
      }
  });
  
  if (registerUser) {
    return res.send({
      user: registerUser,
    });
  } else {
    return res.status(401).json({ 
      code: 'NO_SESSION',
      message: 'No session found.'
    });
  }
});

app.post('/session', async (req, res) => {

  //Check if a session exists
  const targetUserId = req.body.userId;

  const existingSession = await db.select()
    .from(UserSession)
    .where(eq(UserSession.userId, targetUserId))
    .limit(1);

    return res.send({
      session: existingSession ? existingSession : null
    });
});

app.post('/logout', async (req, res) => {

  //Delete session in the DB
  const targetSessionId = req.body.sessionId;  
  const deleteData = await db.delete(UserSession).where(eq(UserSession.id, targetSessionId));

  if (deleteData)
    res.send(`Session ID ${targetSessionId} is deleted. Details: ${JSON.stringify(deleteData)}`);
  else
    res.status(404).send('No session found.');
});

app.get('/image/:id', async (req, res) => {
  const [badgeImg] = await db.select({ image: Badge.image })
    .from(Badge)
    .where(eq(Badge.id, req.params.id))
    .limit(1);

  if (!badgeImg || !badgeImg.image) {
    return res.status(404).send('Image not found');
  }

  res.setHeader('Content-Type', 'image/png');
  res.send(badgeImg.image);
});

app.post('/upload', upload.single('file'), async (req, res) => {
  if (!req.file) {
    return res.status(400).json({ error: 'No Blob file received' });
  }

  console.log('-- [upload] req.body: ', req.body);

  const badge = await root.createBadge({
    input: {
      authorId: req.body.authorId,
      image: req.file.buffer,
      name: req.body.name,
      description: req.body.description,
      isDraft: false,
    }
  });

  res.json({ createBadge: badge });
});


// Create and use the GraphQL handler.
app.all(
  '/graphql',
  createHandler({
    schema: schema,
    rootValue: root,
  }),
);


app.listen(4000, () =>
  console.log(`🚀 Server ready at http://localhost:4000`)
);