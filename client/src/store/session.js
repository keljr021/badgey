import { handleError, ref } from 'vue';
import { defineStore } from 'pinia';
import axios from 'axios';

const { VITE_POST_URL } = import.meta.env;

export const useSessionStore = defineStore('session', () => {

    const toggleLoginModal = ref(false);
    const toggleRegisterModal = ref(false);
    const toggleForgotModal = ref(false);

    const loginErr = ref(null);
    const registerErr = ref(null);

    async function _callServer(query, params = null) {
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

        try {
            return await axios.post(endpoint, params, {
                headers: {
                    "Content-Type": "application/json",
                    "Access-Control-Allow-Origin": "*",
                    "Cache-Control": "no-cache"
                },
            })
            .then(response => {
                console.log('-[sessions.js] response data: ', response.data);
                loginErr.value = null;
                registerErr.value = null;
                return response.data;
            });
        }
        catch(e) {
            console.log(' -- [session - callServer] error caught: ', e);
            await handleError(query, e);
            return null;
        }
    }

    async function fetchAll() {
        //Call register and get data
        const fetchAllData = await callServer('all');

        return fetchAllData;
    }

    async function register(input) {
        try {
            //Call register and get data
            const registerData = await _callServer('register', input);

            //Set a cookie
            $cookies.set('loginSession', registerData.session, '12h');

            return registerData.user;
        }
        catch(e) {
            console.log(' - [session] register error: ', e);
            return null;
        }
    };

    async function login(input) {
        try {

            //Call register and get data
            const loginData = await _callServer('login', input);

            //Set a cookie
            $cookies.set('loginSession', loginData.session, '12h');

            return loginData.user;
        }
        catch(e) {
            console.log(' - [session] login error: ', e);
            return null;
        }
    };

    async function get(input) {
        //Call session and get data if it exists
        const sessionData = await _callServer('session', input);

        console.log('[getSession] data returned: ', sessionData);

            //If so return session

            //Else return null
    };


    async function refresh(input) {
        //Call session and get data if it exists
        const sessionData = await _callServer('refresh', input);

        console.log('[refreshSession] data returned: ', sessionData);

            //If so return session

            //Else return null
    };



    async function logout() {

        //Get the session cookie
        const sessionData = $cookies.get('loginSession');

        if (sessionData) {

            //Call logout
            const logoutData = await _callServer('logout', { sessionId: sessionData.id });
            console.log('[logout] data returned: ', logoutData);

            //Delete cookie
            $cookies.remove('loginSession');
        }
    };

    async function handleError(query, error) {
        console.log(' - [handleError] error: ', error);

        if (query === 'login')
            loginErr.value = error.response.data;

        if (query === 'register')
            registerErr.value = error.response.data;
    }


return { toggleLoginModal, toggleRegisterModal, toggleForgotModal, loginErr, registerErr, fetchAll, register, login, get, refresh, logout };
}, { persist: true });