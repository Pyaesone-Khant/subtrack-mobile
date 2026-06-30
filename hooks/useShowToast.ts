import { useEffect } from "react";
import Toast from "react-native-toast-message";

type Props = {
    isSuccess: boolean;
    successMsg: string | undefined;
    isError: boolean;
    errorMsg: string | undefined
};

export function useShowToast(props: Props) {
    const { isSuccess, successMsg, isError, errorMsg } = props;

    useEffect(() => {
        if (isSuccess && successMsg) {
            Toast.show({
                type: "success",
                text2: successMsg
            })
        }

        if (isError && errorMsg) {
            Toast.show({
                type: "error",
                text2: errorMsg
            })
        }

    }, [isSuccess, successMsg, isError, errorMsg])

    return null;
}