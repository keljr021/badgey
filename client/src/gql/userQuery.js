export const fetchUsers = `
query Users {
  users {
    id
    name
    company
    createdAt
    description
    dob
    email
    id
    image
    userType
    username
    lastLogin
    isLocked
    ownedBadges
    badgesAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
      canvas
      nodes
    }
    draftsAuthored {
      id
      authorId
      name
      canvas
      nodes
      createdAt
      updatedAt
    }
  }
}
`;

export const findUser = `
query User($id: String) {
  user(id: $id) {
    id
    name
    company
    createdAt
    description
    dob
    email
    id
    image
    userType
    username
    lastLogin
    isEmailVerified
    isLocked
    ownedBadges
    badgesAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
    draftsAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
  }
}
`;

export const loginUser = `
query loginUser($username: String, $password: String) {
  loginUser(username: $username, password: $password) {
    id
    name
    company
    createdAt
    description
    dob
    email
    id
    image
    userType
    username
    password
    lastLogin
    isLocked
    ownedBadges
    badgesAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
    draftsAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
  }
}
`;

export const searchUsers = `
query searchUsers($query: String) {
  searchUsers(query: $query) {
    id
    name
    company
    createdAt
    description
    dob
    email
    id
    image
    userType
    username
    isLocked
  }
}
`;

export const createUser = `
mutation createUser($input: UserInfo) {
  createUser(input: $input) {
    id
    name
    company
    createdAt
    description
    dob
    email
    id
    image
    userType
    username
    password
    isLocked
  }
}
`;

export const updateUser = `
mutation UpdateUser ($id: String, $input: UserInfo) {
  updateUser(id: $id, input: $input) {
    id
    userType
    image
    name
    username
    email
    dob
    company
    description
    createdAt
    lastLogin
    isEmailVerified
    isLocked
    ownedBadges
    badgesAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
    draftsAuthored {
      id
      authorId
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
  }
}
`;

export const updatePassword = `
mutation UpdatePassword ($id: String, $password: String) {
  updatePassword(id: $id, password: $password) {
    id
    password
  }
}
`;


export const deleteUser = `
mutation DeleteUser ($id: String) {
  deleteUser(id: $id)
}
`;