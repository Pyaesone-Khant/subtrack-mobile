import { queryClient } from "@/constants/query-client";
import { supabase } from "@/services/supabase";
import { createXuiClient, deleteXuiClient, generateClientEmail } from "@/services/xui";
import { useMutation, useQuery } from "@tanstack/react-query";
import dayjs, { Dayjs } from "dayjs";

export function useGetSubscriptions(month: Dayjs) {
    return useQuery({
        queryKey: ["subscriptions", month],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("subscriptions")
                .select("*")
                .gte("start_date", dayjs(month).startOf("M").format("YYYY-MM-DD"))
                .lte("start_date", dayjs(month).endOf("M").format("YYYY-MM-DD"))
                .order("start_date", { ascending: false });

            if (error) throw error;
            return data as Subscription[];
        },
        staleTime: 60 * 60 * 1000,
    });
}

export function useSaveSubscription() {

    return useMutation({
        mutationKey: ["save-subscription"],
        mutationFn: async (data: { server?: Server | null } & Pick<Subscription, 'id' | 'username' | 'start_date' | 'end_date' | 'fee' | 'discount' | 'duration_months' | 'payment_method' | 'inbound_id'>) => {

            const { id, server, inbound_id, username, start_date, end_date, payment_method, duration_months, fee, discount } = data;

            // update sub
            if (id) {
                const { error, data } = await supabase
                    .from("subscriptions")
                    .update({
                        username,
                        start_date,
                        end_date,
                        duration_months,
                        payment_method,
                        fee,
                        discount: discount || 0,
                        updated_at: new Date().toISOString(),
                    })
                    .eq("id", id)
                    .select("*")
                    .single()
                if (error) throw error;
                return data as Subscription;
            } else {
                if (!server || !inbound_id) {
                    throw new Error("Server and inbound are required for new subscriptions");
                }

                const xuiServer: XuiServer = {
                    hostname: server.hostname,
                    port: server.port,
                };

                const clientEmail = generateClientEmail(username!, start_date!);

                // 1. Create the 3x-ui client and get the ss:// key
                let ssKey: string | null = null;
                try {
                    ssKey = await createXuiClient(end_date, xuiServer, inbound_id, clientEmail);
                } catch (err) {
                    console.error("3x-ui client creation failed:", err);
                    throw err;
                }

                // 2. Insert the subscription record
                const { error, data } = await supabase.from("subscriptions").insert({
                    username,
                    start_date,
                    end_date,
                    duration_months,
                    payment_method,
                    key_domain: server.hostname,
                    inbound_id,
                    fee,
                    discount: discount || 0,
                    ss_key: ssKey,
                    client_email: clientEmail,
                }).select("*").single();
                if (error) throw error;

                return data as Subscription;
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["subscriptions"]
            });
            queryClient.invalidateQueries({
                queryKey: ["get-dashboard-stats"]
            });
        }
    })

}

export function useDeleteSubscription() {

    return useMutation({
        mutationKey: ["delete-subscription"],
        mutationFn: async (data: Pick<Subscription, 'id' | 'username' | 'start_date' | 'key_domain' | 'client_email' | 'inbound_id'>) => {
            const { id, username, start_date, key_domain, client_email, inbound_id } = data;

            const { error } = await supabase
                .from("subscriptions")
                .delete()
                .eq("id", id);
            if (error) throw error;

            // 2. Remove client from 3x-ui (non-blocking)
            if (key_domain && inbound_id) {
                try {
                    // Look up the port for this hostname from the servers table
                    const { data: serverRow } = await supabase
                        .from("servers")
                        .select("port")
                        .eq("hostname", key_domain)
                        .single();

                    if (serverRow?.port) {
                        const xuiServer: XuiServer = {
                            hostname: key_domain,
                            port: serverRow.port,
                        };
                        const emailToDelete = client_email || `${username}-${start_date}`;
                        await deleteXuiClient(emailToDelete, xuiServer);
                    }
                } catch (err) {
                    console.error("3x-ui delClient failed (ignored):", err);
                }
            }
        },
        onSuccess: () => {
            queryClient.invalidateQueries({
                queryKey: ["subscriptions"]
            });
            queryClient.invalidateQueries({
                queryKey: ["get-dashboard-stats"]
            });
        },
    })

}