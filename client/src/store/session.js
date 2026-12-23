import { ref } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';

const { VITE_POST_URL } = import.meta.env;

const callServer = async (query, params = null) => {
    let endpoint = VITE_POST_URL;

    switch(query) {
        case 'all':
            endpoint += '/all';
            break;
        case 'register':
            endpoint += '/register';
            break;
        case 'login':
            endpoint += '/login';
            break;
        case 'session':
            endpoint += '/get-session';
            break;
        case 'logout':
            endpoint += '/logout';
            break;
        default:
            endpoint += '/get-session';
            break; 
    };

    return await axios.post(endpoint, params, {
        headers: {
            "Content-Type": "application/json",
            "Access-Control-Allow-Origin": "*",
            "Cache-Control": "no-cache"
        },
    })
    .then(response => {
        console.log('-[sessions.js] response data: ', response.data);
        return response.data;
    })
    .catch(error => {
        console.log('-- [session] callServer: - ' + query + ' - error: ', error);
    });
}

export const useSessionStore = defineStore('session', () => {

    const toggleLoginModal = ref(false);
    const toggleRegisterModal = ref(false);
    const toggleForgotModal = ref(false);

    async function fetchAll() {
        //Call register and get data
        const fetchAllData = await callServer('all');

        return fetchAllData;
    }

    async function register(input) {
        //Call register and get data
        const registerData = await callServer('register', input);

        //Set a cookie
        console.log('[register] data returned: ', registerData);
    };

    async function login(input) {
        //Call register and get data
        const loginData = await callServer('login', input);

        //Set a cookie
        $cookies.set('loginSession', loginData.session, '12h');

        return loginData.user;
    };

    async function get(input) {
        //Call session and get data if it exists
        const sessionData = await callServer('session', input);

        console.log('[getSession] data returned: ', sessionData);

            //If so return session

            //Else return null
    };


    async function refresh(input) {
        //Call session and get data if it exists
        const sessionData = await callServer('refresh', input);

        console.log('[refreshSession] data returned: ', sessionData);

            //If so return session

            //Else return null
    };



    async function logout() {

        //Get the session cookie
        const sessionData = $cookies.get('loginSession');

        //Call logout
        const logoutData = await callServer('logout', { sessionId: sessionData.id });

        console.log('[logout] data returned: ', logoutData);

        //Delete cookie
        $cookies.remove('loginSession');
    };


return { toggleLoginModal, toggleRegisterModal, toggleForgotModal, fetchAll, register, login, get, refresh, logout };
}, { persist: true });