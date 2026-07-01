import { useSubstituteKey } from "@/hooks/query-hooks/useSubscription";
import { router } from "expo-router";
import { useEffect, useMemo } from "react";
import { useForm } from "react-hook-form";
import Toast from "react-native-toast-message";
import { useGetServers, useXuiInbounds } from "./query-hooks/useServer";
import { useShowToast } from "./useShowToast";

type SubstituteFormType = {
    server_id: string,
} & Pick<
    Subscription,
    | "inbound_id"
>;

export function useSubstituteKeyLogic(
    defaultValues: Subscription
) {
    const { setValue, watch, handleSubmit
    } = useForm<SubstituteFormType>({
        defaultValues: {
            inbound_id: defaultValues?.inbound_id,
        }
    })

    const { data: servers = [], isLoading: loadingServers } = useGetServers();

    const server_id = watch("server_id");
    const inbound_id = watch("inbound_id");

    // Derive the selected server dynamically during rendering
    const server = useMemo(() => {
        return servers?.find(s => s.id === server_id) || null;
    }, [servers, server_id]);

    const {
        data: inbounds = [],
        isLoading: loadingInbounds,
        isFetching: fetchingInbounds,
    } = useXuiInbounds(server);


    useEffect(() => {
        if (inbounds.length > 0) {
            const hasExisting = inbounds.find(ib => ib.id === defaultValues?.inbound_id);
            setValue("inbound_id", hasExisting ? hasExisting.id : inbounds[0].id);
        }
    }, [inbounds, defaultValues, setValue]);

    useEffect(() => {
        if (!server_id && (defaultValues?.key_domain || servers?.length)) {
            const defaultServer = servers?.find(it => it.hostname === defaultValues?.key_domain) || servers[0]
            if (defaultServer) {
                setValue("server_id", defaultServer.id);
            }
        }
    }, [defaultValues, servers, server_id, setValue]);

    const isLoading = loadingServers || loadingInbounds || fetchingInbounds;

    const { mutate, isPending, isError, isSuccess, error } = useSubstituteKey();

    useShowToast({
        isError,
        isSuccess,
        errorMsg: error?.message,
        successMsg: "New key generated!"
    })

    const onSubmit = (data: SubstituteFormType) => {
        const isUnchanged = server?.hostname === defaultValues?.key_domain && data.inbound_id === defaultValues?.inbound_id;

        if (isUnchanged) {
            Toast.show({
                type: "warning",
                text2: "Data unchanged!"
            });
            return;
        }

        const payload = {
            ...defaultValues,
            inbound_id,
            old_client_email: defaultValues?.client_email,
            old_inbound_id: defaultValues?.inbound_id,
            old_key_domain: defaultValues?.key_domain,
            server: server!
        };

        mutate(payload, {
            onSuccess: (data) => {
                setTimeout(() => {
                    router.replace({
                        pathname: `/subscriptions/detail`,
                        params: {
                            subscription: JSON.stringify(data)
                        }
                    })
                }, 300);
            }
        })
    }

    return {
        state: {
            servers,
            inbounds,
            server_id,
            inbound_id,
            isLoading,
            isKeyGenerating: isPending,
        },
        actions: {
            onGenerateKey: handleSubmit(onSubmit),
            setValue
        }
    }
}