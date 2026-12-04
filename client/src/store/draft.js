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
        let backgroundBorder = canvasStore.selectedCanvasBorder;
        let canvas = {
            type: canvasStore.selectedCanvas,
            konvaValues: { ...backgroundValues, ...backgroundBorder }
        };

        const input = {
            authorId: userStore.loggedInUser.id,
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
            if (canvasNode) {
                if (canvasNode.type) canvasStore.selectedCanvas = canvasNode.type;

                if (canvasNode.konvaValues) {
                    if (canvasNode.konvaValues.type) await canvasStore.changeCanvas(canvasNode.konvaValues.type);
                    if (canvasNode.konvaValues.sides) await canvasStore.changeCanvasSides(canvasNode.konvaValues.sides);
                    if (canvasNode.konvaValues.rotation) await canvasStore.changeCanvasAngle(canvasNode.konvaValues.rotation);
                    if (canvasNode.konvaValues.fill) await canvasStore.changeCanvasFill(canvasNode.konvaValues.fill);

                    let setBorderConfig = {};
                    if (canvasNode.konvaValues.fill) setBorderConfig.fill = canvasNode.konvaValues.fill;
                    if (canvasNode.konvaValues.stroke) setBorderConfig.stroke = canvasNode.konvaValues.stroke;
                    if (canvasNode.konvaValues.strokeWidth) setBorderConfig.strokeWidth = canvasNode.konvaValues.strokeWidth;
                    
                    if (setBorderConfig)
                        await canvasStore.changeCanvasBorder(setBorderConfig);
                }

                let loadedNodes = JSON.parse(selectedDraft.value.nodes);
                if (loadedNodes.length > 0) await canvasStore.loadNodesFromDraft(loadedNodes);
            }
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