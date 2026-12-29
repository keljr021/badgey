import { ref, reactive, computed, toRaw } from 'vue';
import { defineStore, storeToRefs } from 'pinia';
import axios from 'axios';
import { useSessionStore } from './session.js';
import { fetchUsers, findUser, loginUser, searchUsers, queryUsers, createUser, updateUser, updatePassword, deleteUser } from './../gql/userQuery.js';
import { createFollower, deleteFollower, checkIfFollowing } from './../gql/followerQuery.js';

const { VITE_POST_URL } = import.meta.env;

const callServer = async (query, variables = null) => {
    return await axios.post(`${VITE_POST_URL}/graphql`, {
        query,
        variables,
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        },
    })
    .then(response => {
        return response.data.data;
    })
    .catch(error => {
        console.log('-- callServer error: ', error);
    });
}

export const useUserStore = defineStore('user', () => {

    const sessionStore = useSessionStore();

    const users = ref([]);
    const loggedInUser = ref(null);
    const passwordModal = ref(false);

    const allUsers = computed(() => users.value);

    async function fetchAllUsers() {
        const data = await callServer(fetchUsers);
        users.value = data.users;
    }

    async function fetchUser(id) {
        const findUserCall = await callServer(findUser, { id: id });
        if (findUserCall && findUserCall.user) {
            return findUserCall.user;
        }
        return null;
    }

    async function refreshLoggedInUser() {
        if (!loggedInUser.value || !loggedInUser.value.id) {
            return null;
        }

        const user = await fetchUser(loggedInUser.value.id);
        if (!user) {
            console.error(`Unable to refresh logged-in user ${loggedInUser.value.id}`);
            return null;
        }

        loggedInUser.value = user;
        return user;
    }

    async function queryUser(key, val) {
        const queryUserCall = await callServer(queryUsers, { key: key, value: val });
        if (queryUserCall && queryUserCall.queryUsers) {
            return queryUserCall.queryUsers;
        }
        return null;
    }

    async function addUser(input) {
        const data = await callServer(createUser, { input });
        return data.createUser;
    }

    async function modifyUser(id, input) {
        const data = await callServer(updateUser, { id, input });
        return data && data.updateUser;
    }

    async function removeUser(id) {
        const data = await callServer(deleteUser, { id });
        return data.deleteUser;
    }

    async function handleLogin(username, password) {
        try {
            const sessionData = await sessionStore.login({ username: username, password: password });

            if (sessionData) {
                const user = await fetchUser(sessionData.id);
                if (!user) {
                    throw new Error(`Unable to load user ${sessionData.id} after login`);
                }

                loggedInUser.value = user;
                return loggedInUser.value;
            }
        }
        catch (e) {
            console.log(' -- [user handleLogin] Error caught: ', e);
            return null;
        }
    }

    async function handleRegister(input) {
        try {
            const registerData = await sessionStore.register(input);
            if (registerData) {
                try {
                    return await handleLogin(input.username, input.password);   
                }
                catch (e) {
                    console.log(' -- [user handleRegister] Error caught during login: ', e);
                    return null;
                }
            }
        }
        catch (e) {
            console.log(' -- [user handleRegister] Error caught during register: ', e);
            return null;
        }
    }

    async function follow(followingUserId, followingUserName) {
        if (loggedInUser.value.id === followingUserId) {
            alert('Account ID matches, cannot follow your own account.');
            return null;
        } else {
            const data = await callServer(createFollower, { userId: loggedInUser.value.id, followingUserId });
            await refreshLoggedInUser();

            if (data.createFollower) {
                const toast = useToast();
                toast.add({
                    description: 'You\'re now following ' + followingUserName,
                    icon: 'i-lucide-user-plus',
                    duration: 10000,
                });
            }
            return data.createFollower;
        }
    }

    async function unfollow(followingUserId, followingUserName) {
        const data = await callServer(deleteFollower, { userId: loggedInUser.value.id, followingUserId });
        await refreshLoggedInUser();

        if (data.deleteFollower) {
            const toast = useToast();
                toast.add({
                description: 'Unfollowed ' + followingUserName,
                icon: 'i-lucide-user-minus',
                duration: 10000,
            });
        }


        return data.deleteFollower;
    }

    async function checkFollowers(followingUserId) {
        const data = await callServer(checkIfFollowing, { userId: loggedInUser.value.id, followingUserId });

        if (data.checkIfFollowing && data.checkIfFollowing.length > 0) {
            return true;
        } else {
            return false;
        }
        
    }

    async function saveSettings(updatedInfo) {
        const rawUser = loggedInUser.value ? toRaw(loggedInUser.value) : null;
        let authorId = rawUser && (rawUser.id || rawUser._id) || (loggedInUser.value && loggedInUser.value.id);

        // If id isn't available, try to resolve via username using searchUsers
        if (!authorId && loggedInUser.value && loggedInUser.value.username) {
            try {
                const found = await callServer(searchUsers, { query: `username='${loggedInUser.value.username}'` });
                if (found && Array.isArray(found.searchUsers) && found.searchUsers.length > 0) {
                    authorId = found.searchUsers[0].id || found.searchUsers[0]._id;
                    // update local store with resolved id for future calls
                    if (loggedInUser.value) loggedInUser.value.id = authorId;
                }
            } catch (err) {
                console.error('saveSettings: error resolving user by username', err);
            }
        }

        if (!authorId) {
            console.error('saveSettings: no user id available to update settings');
            return false;
        }

        const updateUserCall = await callServer(updateUser, { id: authorId, input: updatedInfo });

        if (updateUserCall && updateUserCall.updateUser) {
            loggedInUser.value = updateUserCall.updateUser;
            return true;
        }
        return false;
    }

    async function changePassword(id, password) {
        const passwordObject = {
            id: id,
            password: password
        };

        const data = await callServer(updatePassword, passwordObject);
        return data.updatePassword;
    }

    async function addObtainedBadge(badgeId) {
        const user = loggedInUser.value;
        if (!user || !user.id) {
            console.error('[addObtainedBadge] Unable to add badge: no logged-in user');
            return false;
        }

        const inputArray = Array.isArray(user.obtainedBadgeIds)
            ? user.obtainedBadgeIds
            : user.obtainedBadgeIds
                ? JSON.parse(user.obtainedBadgeIds)
                : [];
        if (!Array.isArray(inputArray)) {
            throw new TypeError('[addObtainedBadge] Expected obtainedBadgeIds to contain a JSON array');
        }
        if (inputArray.includes(badgeId)) {
            return true;
        }

        const modifiedUser = await modifyUser(user.id, {
            obtainedBadgeIds: JSON.stringify([...inputArray, badgeId])
        });
        if (!modifiedUser) {
            console.error(`[addObtainedBadge] Unable to add badge ${badgeId} to user ${user.id}`);
            return false;
        }

        user.obtainedBadgeIds = modifiedUser.obtainedBadgeIds;
        return true;
    }

    async function removeObtainedBadge(badgeId) {
        const user = loggedInUser.value;
        if (!user || !user.id) {
            console.error('[removeObtainedBadge] Unable to remove badge: no logged-in user');
            return false;
        }

        const inputArray = Array.isArray(user.obtainedBadgeIds)
            ? user.obtainedBadgeIds
            : user.obtainedBadgeIds
                ? JSON.parse(user.obtainedBadgeIds)
                : [];
        if (!Array.isArray(inputArray)) {
            throw new TypeError('[removeObtainedBadge] Expected obtainedBadgeIds to contain a JSON array');
        }
        const updatedIds = inputArray.filter(id => id !== badgeId);
        if (updatedIds.length === inputArray.length) {
            return true;
        }

        const modifiedUser = await modifyUser(user.id, {
            obtainedBadgeIds: updatedIds.length ? JSON.stringify(updatedIds) : null
        });
        if (!modifiedUser) {
            console.error(`[removeObtainedBadge] Unable to remove badge ${badgeId} from user ${user.id}`);
            return false;
        }

        user.obtainedBadgeIds = modifiedUser.obtainedBadgeIds;
        return true;
    }

    async function addTopBadge(badgeId) {
        const user = loggedInUser.value;
        if (!user || !user.id) {
            console.error('[addTopBadge] Unable to add badge: no logged-in user');
            return false;
        }

        const inputArray = Array.isArray(user.topBadgeIds)
            ? user.topBadgeIds
            : user.topBadgeIds
                ? JSON.parse(user.topBadgeIds)
                : [];
        if (!Array.isArray(inputArray)) {
            throw new TypeError('[addTopBadge] Expected topBadgeIds to contain a JSON array');
        }
        if (inputArray.includes(badgeId)) {
            return true;
        }

        const modifiedUser = await modifyUser(user.id, {
            topBadgeIds: JSON.stringify([...inputArray, badgeId])
        });
        if (!modifiedUser) {
            console.error(`[addTopBadge] Unable to add badge ${badgeId} to user ${user.id}`);
            return false;
        }

        user.topBadgeIds = modifiedUser.topBadgeIds;
        return true;
    }

    async function removeTopBadge(badgeId) {
        const user = loggedInUser.value;

        if (!user || !user.id) {
            console.error('[removeTopBadge] Unable to remove badge: no logged-in user');
            return false;
        }

        const inputArray = Array.isArray(user.topBadgeIds)
            ? user.topBadgeIds
            : user.topBadgeIds
                ? JSON.parse(user.topBadgeIds)
                : [];
        if (!Array.isArray(inputArray)) {
            throw new TypeError('[removeTopBadge] Expected topBadgeIds to contain a JSON array');
        }
        const updatedIds = inputArray.filter(id => id !== badgeId);
        if (updatedIds.length === inputArray.length) {
            return true;
        }

        const modifiedUser = await modifyUser(user.id, {
            topBadgeIds: updatedIds.length ? JSON.stringify(updatedIds) : null
        });
        if (!modifiedUser) {
            console.error(`[removeTopBadge] Unable to remove badge ${badgeId} from user ${user.id}`);
            return false;
        }

        user.topBadgeIds = modifiedUser.topBadgeIds;
        return true;
    }

    async function handleLogout() {
        const sessionData = await sessionStore.logout();
        console.log('- [handleLogout] session data: ', sessionData);
        loggedInUser.value = null;
    }

    async function resetAll() {
        loggedInUser.value = null;
        users.value = [];
    }

    return { users, loggedInUser, allUsers, fetchAllUsers, fetchUser, refreshLoggedInUser, queryUser, addUser, modifyUser, removeUser, handleLogin, handleRegister, follow, unfollow, checkFollowers, saveSettings, changePassword, addObtainedBadge, removeObtainedBadge, addTopBadge, removeTopBadge, handleLogout, resetAll };
}, { persist: true });