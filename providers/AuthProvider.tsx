import { AuthContext } from "@/hooks/useAuthContext";
import { supabase } from "@/services/supabase";
import { AuthSession } from "@supabase/supabase-js";
import { PropsWithChildren, useEffect, useState } from "react";

export function AuthProvider({ children }: PropsWithChildren) {
	const [profile, setProfile] = useState<any>();
	const [isLoading, setIsLoading] = useState<boolean>(true);
	const [session, setSession] = useState<AuthSession | null>(null);

	useEffect(() => {
		setIsLoading(true);

		// 1. Get initial session. getSession() automatically awaits the asynchronous 
		// restoration of the session from AsyncStorage/SecureStore.
		supabase.auth.getSession().then(({ data: { session: initialSession } }) => {
			setSession(initialSession);
			if (initialSession?.user) {
				setProfile(initialSession.user.user_metadata);
			} else {
				setProfile(null);
			}
			setIsLoading(false);
		});

		// 2. Subscribe to subsequent auth state changes
		const {
			data: { subscription },
		} = supabase.auth.onAuthStateChange(async (_event, currentSession) => {
			setSession(currentSession);
			if (currentSession?.user) {
				setProfile(currentSession.user.user_metadata);
			} else {
				setProfile(null);
			}
			setIsLoading(false);
		});

		return () => {
			subscription.unsubscribe();
		};
	}, []);

	return (
		<AuthContext.Provider
			value={{
				isLoading,
				profile,
				session,
				isLoggedIn: !!session, // More reliable than relying on profile or claims
			}}
		>
			{children}
		</AuthContext.Provider>
	);
}
