export const fetchFollowers = `
query Followers {
  followers {
    id
    userId
    followingUserId
    createdAt
  }
}
`;

export const findFollower = `
query Follower($id: String) {
  followers(id: $id) {
    id
    userId
    followingUserId
    createdAt
  }
}
`;

export const findFollowersByUserId = `
query Follower($userId: String) {
  followers(userId: $userId) {
    id
    userId
    followingUserId
    createdAt
  }
}
`;

export const findFollowersByFollowingUserId = `
query Follower($followingUserId: String) {
  followers(followingUserId: $followingUserId) {
    id
    userId
    followingUserId
    createdAt
  }
}
`;

export const checkIfFollowing = `
query checkIfFollowing($userId: String, $followingUserId: String) {
  checkIfFollowing(userId: $userId, followingUserId: $followingUserId) {
    id
    userId
    followingUserId
    createdAt
  }
}
`;

export const createFollower = `
mutation createFollower($userId: String, $followingUserId: String) {
    createFollower(userId: $userId, followingUserId: $followingUserId) {
        id
        userId
        followingUserId
        createdAt
    }
}
`;

export const deleteFollower = `
mutation DeleteFollower ($userId: String, $followingUserId: String) {
  deleteFollower(userId: $userId, followingUserId: $followingUserId)
}
`;