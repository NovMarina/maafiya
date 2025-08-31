import {useNavigate} from "react-router-dom";
import {Paths} from "../utils/paths.ts";
import {useEffect} from "react";

const ErrorPage = () => {
        const navigate = useNavigate();

        useEffect(() => {
            const onErrorPage = sessionStorage.getItem("onErrorPage");
            if (onErrorPage === "true") {
                sessionStorage.removeItem("onErrorPage");
                navigate(Paths.HOME, {replace: true});
                return;
            }
            sessionStorage.setItem("onErrorPage", "true");

            return () => {
                sessionStorage.removeItem("onErrorPage");
            };
        }, [navigate]);


        return (
            <div>
                <h1>ERROR PAGE!</h1>
            </div>
        );
    }
;

export default ErrorPage;