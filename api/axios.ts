import axios from "axios";

export const axiosInstance = axios.create({
  baseURL: "https://stapubox.com/trial",
  headers: {
    "X-Api-Token": "trial_33936315_c2df1aba4e86c876721d10e83d0adb99",
  },
  timeout: 3000,
});

export interface IResData<D> {
  status: string;
  msg: string;
  err: null | string;
  data: D;
}

// axiosInstance.interceptors.request.use((req) => {
// 	const cookies = authClient.getCookie();
// 	if (cookies) {
// 		req.headers.set("Cookie", cookies);
// 	}
// 	return req;
// });
