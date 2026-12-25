import { handleError, ref } from 'vue';
import { defineStore } from 'pinia';
import { useUserStore } from './user.js';
import axios from 'axios';

const { VITE_POST_URL } = import.meta.env;

export const useSessionStore = defineStore('session', () => {

    const userStore = useUserStore();

    const toggleLoginModal = ref(false);
    const toggleRegisterModal = ref(false);
    const toggleForgotModal = ref(false);

    const loginErr = ref(null);
    const registerErr = ref(null);

    async function _callServer(query, params = null) {
        loginErr.value = null;
        registerErr.value = null;
        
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
                endpoint += '/session';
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
            $cookies.set('badgeyLoginSession', loginData.session, '12h');

            return loginData.user;
        }
        catch(e) {
            console.log(' - [session] login error: ', e);
            return null;
        }
    };

    async function get() {
        const sessionCookie = $cookies.get('badgeyLoginSession');
        if (sessionCookie) {
            const userId = sessionCookie.userId;

            const sessionData = await _callServer('session', { userId });
            console.log('[getSession] data returned: ', sessionData);

            return sessionData;
        }
        return null;
    };

    async function checkSession() {

        let sessionCookie = $cookies.get('badgeyLoginSession');
        let sessionQuery = await get();

        let cookieExist = !!sessionCookie;
        let sessionExist = !!(sessionQuery && sessionQuery.session && sessionQuery.session.length > 0);

        if (!cookieExist && !sessionExist)
            return null;
        else if (cookieExist && sessionExist) {
            $cookies.set('badgeyLoginSession', sessionQuery.session[0], '12h');
            return 'yes';
        }
        else {
            userStore.resetAll();
            $cookies.remove('badgeyLoginSession');
            return 'expired';
        }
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
        const sessionData = $cookies.get('badgeyLoginSession');

        if (sessionData) {

            //Call logout
            const logoutData = await _callServer('logout', { sessionId: sessionData.id });
            console.log('[logout] data returned: ', logoutData);

            //Delete cookie
            $cookies.remove('badgeyLoginSession');
        }
    };

    async function handleError(query, error) {
        console.log(' - [handleError] error: ', error);

        if (query === 'login')
            loginErr.value = error.response.data;

        if (query === 'register')
            registerErr.value = error.response.data;
    }


return { toggleLoginModal, toggleRegisterModal, toggleForgotModal, loginErr, registerErr, fetchAll, register, login, get, checkSession, refresh, logout };
}, { persist: true });