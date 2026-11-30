import { ref, toRaw } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';
import { fetchDrafts, createDraft, deleteDraft } from './../gql/draftQuery.js';
import { useCanvasStore } from './canvas.js';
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

export const useDraftStore = defineStore('draft', () => {

    const canvasStore = useCanvasStore();
    const userStore = useUserStore();

    const drafts = ref([]);
    const selectedDraft = ref(null);

    async function fetchAllDrafts() {
        console.log('-- drafts store - fetchAllDrafts triggered');

        const data = await callServer(fetchDrafts);
        drafts.value = data.drafts;
    }

    async function fetchDraft(id) {
        console.log('-- drafts store - fetchDraft triggered - id: ', id);

        let targetItem = null;
        for (let i = 0; i < drafts.value.length; i++) {
            let item = drafts.value[i];
            if (item.id === id) {
                targetItem = item;
                break;
            }
        }
        return targetItem;
    }

    async function addDraft(name) {

        //Get the background node        
        let backgroundValues = canvasStore.selectedBackgroundNode;
        let canvas = {
            type: canvasStore.selectedCanvas,
            konvaValues: backgroundValues
        };

        const input = {
            userId: userStore.loggedInUser.id,
            name: name,
            canvas: JSON.stringify(canvas),
            nodes: JSON.stringify(canvasStore.nodes),
        }

        console.log('-- drafts store - addDraft triggered - input: ', input);

        const data = await callServer(createDraft, { input });
        const targetDraft = data.createDraft;
        return targetDraft;
    }

    async function loadDraft() {
        console.log('[loadDraft] - selected draft: ', selectedDraft.value);
        await canvasStore.resetCanvas();

        if (selectedDraft.value) {
            console.log('[loadDraft] - target item: ', selectedDraft.value);

            let canvasNode = JSON.parse(selectedDraft.value.canvas);
            canvasStore.selectedCanvas = canvasNode.type;
            canvasStore.selectedBackgroundNode = canvasNode.konvaValues;
            canvasStore.selectedCanvasAngle = canvasNode.konvaValues.rotation;
            canvasStore.selectedCanvasSides = canvasNode.konvaValues.sides;
            canvasStore.selectedCanvasBorder = {
                fill: canvasNode.konvaValues.fill,
                stroke: canvasNode.konvaValues.stroke,
                strokeWidth: canvasNode.konvaValues.strokeWidth,
            };

            canvasStore.loadNodesFromDraft(JSON.parse(selectedDraft.value.nodes));
        }
    }

    async function removeDraft() {
        console.log('-- drafts store - removeDraft triggered - id: ', selectedDraft.value.id);
        const data = await callServer(deleteDraft, { id: selectedDraft.value.id });
        selectedDraft.value = null;
        fetchAllDrafts();
        return data.deleteDraft;
    }

    return { 
        drafts, 
        selectedDraft,
        fetchAllDrafts, 
        fetchDraft, 
        addDraft, 
        loadDraft,
        removeDraft 
    };
}, { persist: true });