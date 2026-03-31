"use server";

import { createClient } from "@/lib/supabase/server";
import { redirect } from "next/navigation";

export async function githubOauth() {
  const supabase = await createClient();

  const { data, error } = await supabase.auth.signInWithOAuth({
    provider: "github",
    options: {
      redirectTo: `${process.env.NEXT_PUBLIC_URL}auth/callback`,
    },
  });
  console.error(error);
  if (data.url) {
    redirect(data.url);
  }
}

export async function signOut() {
  const supabase = await createClient();

  await supabase.auth.signOut();
}
