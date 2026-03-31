"use client";
import { Github, Loader, Zap } from "lucide-react";
import NavBar from "../ui/NavBar";
import { githubOauth } from "@/action/auth";
import { toast } from "sonner";
import { useState } from "react";

export default function SignUpPage() {
  const [isLoading, setIsLoading] = useState<boolean>(false);
  async function handleGithubOAuth() {
    try {
      setIsLoading(true);
      await githubOauth();
      toast.success("Signup success!");
    } catch (error: any) {
      console.log(error);
    } finally {
      setIsLoading(false);
    }
  }
  return (
    <div className="min-h-screen bg-brand-dark ">
      <NavBar />
      <div className="flex items-center justify-center pt-24">
        <div className="w-full max-w-md bg-brand-gray border border-white/5 p-12 rounded-[2.5rem] text-center">
          <div className="size-16 bg-brand-orange rounded-2xl mx-auto mb-8 flex items-center justify-center shadow-lg shadow-brand-orange/20">
            <Zap size={32} className="text-white" />
          </div>
          <h2 className="text-3xl font-bold mb-2">
            Create An Account With Us!
          </h2>
          <p className="text-slate-500 mb-10 font-medium">
            Create documents at the speed of light.{" "}
          </p>

          <div>
            <button
              onClick={handleGithubOAuth}
              className="w-full py-4 bg-white text-black font-bold rounded-2xl flex items-center justify-center gap-3 hover:bg-brand-orange hover:text-white transition-all cursor-pointer"
            >
              {isLoading ? (
                <>
                  <Loader size={20} className="animate-spin" />{" "}
                </>
              ) : (
                <>
                  <Github className="size-6 " /> Continue with Github
                </>
              )}
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
