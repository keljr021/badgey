export const fetchBadges = `
query Badges {
    badges {
        id
        authorId
        name
        description
        createdAt
        updatedAt
        isDraft
        status
        rejectReason
        canvas
        nodes
        author {
            id
            name
            username
        }
    }
}
`;

export const fetchMultipleBadges = `
query getBadges($input: String) {
    badges(input: $input) {
        id
        authorId
        name
        description
        createdAt
        updatedAt
        isDraft
        status
        rejectReason
        canvas
        nodes
        author {
            id
            name
            username
        }
    }
}
`;

export const findBadge = `
query badge($id: String) {
    badge(id: $id) {
        id
        authorId
        name
        description
        createdAt
        updatedAt
        isDraft
        status
        rejectReason
        canvas
        nodes
        author {
            id
            name
            username
        }
    }
}
`;

export const createBadge = `
mutation createBadge($input: BadgeInfo) {
    createBadge(input: $input) {
        id
        authorId
        name
        description
        createdAt
        updatedAt
        isDraft
        status
        rejectReason
        canvas
        nodes
    }
}
`;

export const updateBadge = `
mutation updateBadge($id: String, $input: BadgeInfo) {
    updateBadge(id: $id, input: $input) {
        id
        authorId
        name
        description
        createdAt
        updatedAt
        isDraft
        status
        rejectReason
        canvas
        nodes
    }
}
`;

export const deleteBadge = `
mutation deleteBadge($id: String) {
    deleteBadge(id: $id)
}
`;