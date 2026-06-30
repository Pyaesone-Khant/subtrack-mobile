import { supabase } from "@/services/supabase";
import { xuiListInbounds } from "@/services/xui";
import { useQuery } from "@tanstack/react-query";

export const useGetServers = () => {
    return useQuery({
        queryKey: ['servers'],
        queryFn: async () => {
            const { data, error } = await supabase
                .from("servers")
                .select("id, label, hostname, port")
                .not("opened", "is", false)
                .order("label");
            if (error) throw error;
            return data as Server[];
        },
        staleTime: 10 * 60 * 1000, // 10 min — server list rarely changes
    })
}

export const useXuiInbounds = (server: Server | null) => {
    return useQuery({
        queryKey: ["xuiInbounds", server?.hostname],
        queryFn: async (): Promise<XuiInbound[]> => {
            if (!server) return [];
            return xuiListInbounds({ hostname: server.hostname, port: server.port });
        },
        enabled: !!server,
        staleTime: 2 * 60 * 1000, // 2 min
        retry: 1,
    });
}
