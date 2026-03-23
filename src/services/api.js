import axios from "axios";

const createApiInstance = (baseURL, options = {}) => {
    const instance = axios.create({
        baseURL,
        //timeout: 15000,
    });

    instance.interceptors.response.use(
        (response) => response,
        (error) => {
            const status = error.response?.status;

            if (status === 401) {
                window.location.href = "/";
            }

            if (!error.response) {
                console.error(`[API ${baseURL}] Network error — server unreachable.`);
            }

            return Promise.reject(error);
        }
    );

    return instance;
};

const authApi = createApiInstance(
    "http://localhost:8080/api"
);

const staffingApi = createApiInstance(
    "http://localhost:8081/api"
);

export { authApi, staffingApi };