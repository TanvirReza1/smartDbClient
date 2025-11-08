import axios from "axios";
import useAuth from "./useAuth";
import { useEffect } from "react";
import { useNavigate } from "react-router";

const instace = axios.create({
  baseURL: "http://localhost:3000/",
});
const useAxiosSecure = () => {
  const { user, signOutUser } = useAuth();
  const navigate = useNavigate();
  // set token in the header for all api call using axiosSecure hook

  // request interceptor
  useEffect(() => {
    const requestInterceptor = instace.interceptors.request.use((config) => {
      const token = user.accessToken;
      if (token) {
        config.headers.Authorization = `Bearer ${token}`;
      }
      return config;
    });

    // response interceptor
    const responeInterceptor = instace.interceptors.response.use(
      (res) => {
        return res;
      },
      (err) => {
        // console.log(err);
        const status = err.status;
        if (status === 401 || status === 403) {
          console.log("log out the user for bad requent");
          signOutUser().then(() => {
            // navigate user to the logIn page
            navigate("/register");
          });
        }
      }
    );

    return () => {
      instace.interceptors.request.eject(requestInterceptor);
      instace.interceptors.response.eject(responeInterceptor);
    };
  }, [user, signOutUser, navigate]);

  return instace;
};

export default useAxiosSecure;
