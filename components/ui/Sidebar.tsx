"use client";
import { signOut } from "@/action/auth";
import { createBlankDocument } from "@/action/document";
import { useMutation } from "@tanstack/react-query";
import {
  FileEdit,
  Loader,
  LogOut,
  Menu,
  Plus,
  Settings,
  X,
} from "lucide-react";
import Link from "next/link";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { toast } from "sonner";

export default function Sidebar() {
  const [isOpen, setIsOpen] = useState(false);
  const [isLoggingOut, setIsLoggingOut] = useState(false);
  const router = useRouter();

  const createMutation = useMutation({
    mutationFn: createBlankDocument,
    onSuccess: (newDoc) => {
      toast.success("Workspace created!");
      router.push(`/app/editor/${newDoc.id}`);
    },
    onError: () => toast.error("Could not create workspace/document."),
  });

  async function handleSignOut() {
    try {
      setIsLoggingOut(true);
      await signOut();
      router.push("/login");
    } catch (error) {
      toast.error("Could not log out!");
      console.log(error);
    } finally {
      setIsLoggingOut(false);
    }
  }
  return (
    <>
      <aside
        className={`fixed inset-y-0 left-0 z-50 w-72 bg-brand-gray border-r border-white/5 p-6 flex flex-col transition-transform duration-300 ease-in-out md:relative md:translate-x-0 md:w-64 md:bg-transparent ${isOpen ? "translate-x-0" : "-translate-x-full"}`}
      >
        <div className="mb-12 text-2xl font-black tracking-tighter flex items-center gap-2">
          <div className="w-fit text-black px-3 bg-brand-orange rounded-lg rotate-3">
            MKPRO
          </div>{" "}
        </div>{" "}
        <nav className="space-y-6 flex-1">
          <Link
            href={"/app"}
            className="cursor-pointer flex  w-full items-center gap-3 bg-brand-orange/10 text-brand-orange p-3 rounded-xl font-bold"
          >
            <FileEdit size={18} /> My Documents
          </Link>

          <button
            onClick={() => createMutation.mutate()}
            className="cursor-pointer flex w-full items-center gap-3 bg-brand-orange/10 text-brand-orange p-3 rounded-xl font-bold"
          >
            <Plus size={18} /> Create
          </button>

          <Link
            href={"/app/settings"}
            className="cursor-pointer flex w-full items-center gap-3 bg-brand-orange/10 text-brand-orange p-3 rounded-xl font-bold"
          >
            <Settings size={18} /> Settings
          </Link>

          <div className="mt-32 size-10 flex cursor-pointer items-center justify-center rounded-xl p-2 bg-brand-orange">
            {isLoggingOut ? (
              <Loader className="animate-spin  " />
            ) : (
              <LogOut onClick={handleSignOut} />
            )}
          </div>
        </nav>
      </aside>

      <div className="md:hidden relative">
        {!isOpen && (
          <button
            onClick={() => setIsOpen(true)}
            className="md:hidden absolute z-50 top-3 left-3 cursor-pointer p-2 bg-white/5 rounded-lg hover:bg-white/10 "
          >
            <Menu className="text-white" size={24} />
          </button>
        )}
        {isOpen && (
          <button
            onClick={() => setIsOpen(false)}
            className="md:hidden absolute z-50 top-3 left-56 cursor-pointer p-2 bg-white/5 rounded-lg hover:bg-white/10 "
          >
            <X className="text-white" size={24} />
          </button>
        )}
      </div>
    </>
  );
}
