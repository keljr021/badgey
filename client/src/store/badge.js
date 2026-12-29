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

    return { badges, pendingBadges, fetchAllBadges, getMultipleBadges, fetchBadge, addBadge, modifyBadge, removeBadge };
  },
  { persist: true }
);