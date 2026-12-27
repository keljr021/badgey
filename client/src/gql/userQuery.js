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
    badgesCreated {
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
    draftsCreated {
      id
      authorId
      name
      canvas
      nodes
      createdAt
      updatedAt
    }
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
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
    badgesCreated {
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
    draftsCreated {
      id
      authorId
      name
      canvas
      nodes
      createdAt
      updatedAt
    }
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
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
    badgesCreated {
      id
      name
      description
      image
      createdAt
      isDraft
      status
      rejectReason
    }
    draftsCreated {
      id
      authorId
      name
      canvas
      nodes
      createdAt
      updatedAt
    }
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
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
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
  }
}
`;

export const queryUsers = `
query queryUsers($key: String, $value: String) {
  queryUsers(key: $key, value: $value) {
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
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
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
    followingYou {
      id
      name
      company
      description
      dob
      email
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      image
      username
      lastLogin
      ownedBadges
    }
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
    badgesCreated {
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
    draftsCreated {
      id
      authorId
      name
      canvas
      nodes
      createdAt
      updatedAt
    }
    followingYou {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
    youreFollowing {
      id
      name
      company
      description
      dob
      email
      id
      image
      username
      lastLogin
      ownedBadges
    }
  }
}
`;

export const updatePassword = `
mutation UpdatePassword ($id: String, $password: String) {
  updatePassword(id: $id, password: $password) {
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
    badgesCreated {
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
    draftsCreated {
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


export const deleteUser = `
mutation DeleteUser ($id: String) {
  deleteUser(id: $id)
}
`;