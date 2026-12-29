import { ref, toRaw } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';
import { fetchBadges, findBadge, createBadge, updateBadge, deleteBadge, fetchMultipleBadges } from './../gql/badgeQuery.js'
import { useUserStore } from './user.js';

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
        console.log(response.data);
        return response.data.data;
    })
    .catch(error => {
        console.log('-- callServer error: ', error);
    });
}

const uploadNewBadge = async (formData) => {
    try {
        const response = await axios.post(`${VITE_POST_URL}/upload`, formData, {
            headers: {
                "Cache-Control": "no-cache"
            }
        });
        return response.data;
    } catch (error) {
        console.error('-- [uploadNewBadge] error: ', error);
        throw error;
    }
};

export const useBadgeStore = defineStore('badge', () =>{

    const userStore = useUserStore();

    const badges = ref([]);
    const pendingBadges = ref([]);

    function _getBadgeImage(id) {
        if (!id) {
            return getImageSrc('custom_badge1.png');
        }
        return `${VITE_POST_URL}/image/${id}`;
    }

    async function fetchAllBadges() {
        const data = await callServer(fetchBadges);

        //Add imageSrc property to each badge object for easier access in the UI
        let formattedBadges = data.badges.map(badge => {
            return {
                ...badge,
                imageSrc: _getBadgeImage(badge.id),
            };
        });

        badges.value = formattedBadges;

        // filter pending badges (status 'P' and isDraft is false or null/undefined)
        pendingBadges.value = badges.value.filter(badge => badge.status === 'P' && !badge.isDraft);
    }

    async function fetchBadge(id) {
        const findBadgeCall = await callServer(findBadge, { id: id });
        if (findBadgeCall && findBadgeCall.badge !== null) {
            findBadgeCall.badge.imageSrc = _getBadgeImage(findBadgeCall.badge.id);
            return findBadgeCall.badge;
        }
        return null;
    }

    async function addBadge(input) {
        input.append('authorId', userStore.loggedInUser.id);
        const data = await uploadNewBadge(input);
        const targetBadge = data.createBadge;
        return targetBadge;
    }

    async function modifyBadge(id, input) {
        const data = await callServer(updateBadge, { id, input });
        const targetBadge = data.updateBadge;
        return targetBadge;
    }

    async function removeBadge(id) {
        const data = await callServer(deleteBadge, { id });
        return data.deleteBadge;
    }

    async function getMultipleBadges(input) {
        const data = await callServer(fetchMultipleBadges, { input });
    }

    async function addObtainedBadge(badgeId) {
        const user = userStore.loggedInUser;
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

        const modifiedUser = await userStore.modifyUser(user.id, {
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
        const user = userStore.loggedInUser;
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

        const modifiedUser = await userStore.modifyUser(user.id, {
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
        const user = userStore.loggedInUser;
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

        const modifiedUser = await userStore.modifyUser(user.id, {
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
        const user = userStore.loggedInUser;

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

        const modifiedUser = await userStore.modifyUser(user.id, {
            topBadgeIds: updatedIds.length ? JSON.stringify(updatedIds) : null
        });
        if (!modifiedUser) {
            console.error(`[removeTopBadge] Unable to remove badge ${badgeId} from user ${user.id}`);
            return false;
        }

        user.topBadgeIds = modifiedUser.topBadgeIds;
        return true;
    }

    return { badges, pendingBadges, fetchAllBadges, getMultipleBadges, fetchBadge, addBadge, modifyBadge, removeBadge, addObtainedBadge, removeObtainedBadge, addTopBadge, removeTopBadge, };
  },
  { persist: true }
);