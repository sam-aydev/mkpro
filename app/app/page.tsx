"use client";
import { Loader, Plus, Search } from "lucide-react";
import DefaultCard from "@/components/ui/DocumentCard";
import Sidebar from "@/components/ui/Sidebar";
import { useRouter } from "next/navigation";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import {
  createBlankDocument,
  deleteDocumentById,
  getUserDocuments,
} from "@/action/document";
import { toast } from "sonner";
import Link from "next/link";
import { useState } from "react";

export default function App() {
  const [searchQuery, setSearchQuery] = useState("");

  const router = useRouter();
  const queryClient = useQueryClient();

  const createMutation = useMutation({
    mutationFn: createBlankDocument,
    onSuccess: (newDoc) => {
      toast.success("Workspace created!");
      router.push(`/app/editor/${newDoc.id}`);
    },
    onError: () => toast.error("Could not create workspace/document."),
  });

  const deleteMutation = useMutation({
    mutationFn: deleteDocumentById,
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["documents"] });
      toast.success("Workspace deleted!");
    },
    onError: () => toast.error("Could not delete workspace/document."),
  });

  const { data: docs, isLoading } = useQuery({
    queryKey: ["documents"],
    queryFn: () => getUserDocuments(),
  });

  const filteredDocs = docs?.filter((doc) =>
    doc.title.toLowerCase().includes(searchQuery.toLowerCase()),
  );

  const documentId = docs?.map((doc) => doc.id);

  return (
    <div className="min-h-screen bg-brand-dark flex">
      {/* Sidebar */}
      <Sidebar />

      {/* Main Content */}

      <main className="flex-1 p-10 mt-4">
        <div className="flex justify-between space-x-3 items-center mb-10">
          <div className="relative">
            <Search
              className="absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 "
              size={18}
            />
            <input
              type="text"
              placeholder="Search projects..."
              value={searchQuery}
              onChange={(e) => {
                setSearchQuery(e.target.value);
              }}
              className="w-full bg-brand-gray border border-white/5 rounded-2xl py-3 pl-12 focus:border-brand-orange outline-none transition"
            />
          </div>
          <div className="">
            <button
              disabled={createMutation.isPending}
              onClick={() => createMutation.mutate()}
              className="bg-brand-orange p-2 text-xs sm:text-lg sm:px-6 sm:py-3 rounded-2xl font-bold flex items-center gap-2"
            >
              {createMutation.isPending ? (
                <Loader className="animate-spin" />
              ) : (
                <>
                  <Plus size={20} />
                  Create New
                </>
              )}
            </button>
          </div>
        </div>

        {isLoading ? (
          <div className="flex justify-center py-20">
            <Loader className="animate-spin" />
          </div>
        ) : (
          <div className="grid grid-cols-1 mb-2 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {filteredDocs && filteredDocs.length > 0 ? (
              filteredDocs?.map((doc) => (
                <div key={doc.id}>
                  <DefaultCard
                    title={doc.title}
                    id={doc.id}
                    isPending={
                      deleteMutation.isPending &&
                      deleteMutation.variables === doc.id
                    }
                    onClick={() => deleteMutation.mutate(doc.id)}
                    date={new Date(doc.updatedAt).toLocaleDateString()}
                  />
                </div>
              ))
            ) : (
              <>
                <p>
                  {searchQuery
                    ? `No results found for ${searchQuery}`
                    : "You have not created any document yet!"}
                </p>
              </>
            )}
          </div>
        )}
      </main>
    </div>
  );
}
