"use client";

import Sidebar from "@/components/ui/Sidebar";
import ReactMarkdown from "react-markdown";
import Link from "next/link";

import {
  Book,
  ChevronLeft,
  Download,
  LayoutTemplate,
  Loader,
  Presentation,
} from "lucide-react";
import { Editor } from "@monaco-editor/react";
import { useCallback, useEffect, useState } from "react";
import { generatePDF, getMarpRender } from "@/action/export";
import { useMutation, useQuery } from "@tanstack/react-query";
import { getDocumentById, saveDoc } from "@/action/document";
import { useParams } from "next/navigation";
import { toast } from "sonner";
import debounce from "lodash.debounce";

export default function page() {
  const [content, setContent] = useState(
    "# New Project\n\nStart typing your proposal...",
  );
  const [title, setTitle] = useState("Untitled Proposal");
  const [viewMode, setViewMode] = useState<"proposal" | "slides">("proposal");
  const [marpData, setMarpData] = useState<{
    html: string;
    css: string;
  } | null>(null);
  const [isRendering, setIsRendering] = useState(false);
  const [isLoadingExport, setIsLoadingExport] = useState(false);
  const params = useParams();

  const { data: initialDoc, isLoading } = useQuery({
    queryKey: ["document", params.id],
    queryFn: () => getDocumentById(params.id as string),
  });

  useEffect(() => {
    if (initialDoc) {
      setContent(initialDoc.content as string);
      setTitle(initialDoc.title);
    }
  }, [initialDoc]);

  const saveMutation = useMutation({
    mutationFn: (data: { content: string; title: string }) =>
      saveDoc(params.id as string, data.content, data.title),
    onSuccess: () => toast.success("Synced to cloud", { duration: 1000 }),
  });

  const debouncedSave = useCallback(
    debounce(
      (c: string, t: string) => saveMutation.mutate({ content: c, title: t }),
      1500,
    ),
    [],
  );
  function handleContentChange(val: string | undefined) {
    const newcontent = val || "";
    setContent(newcontent);
    debouncedSave(newcontent, title);
  }

  async function handleExport() {
    if (viewMode === "slides") {
      try {
        setIsLoadingExport(true);
        const { base64String } = await getMarpRender(params.id as string);
        const byteChar = atob(base64String);
        const byteNum = new Array(byteChar.length);
        for (let i = 0; i < byteChar.length; i++) {
          byteNum[i] = byteChar.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNum);
        const blob = new Blob([byteArray], { type: "application/pdf" });
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${title || "MKPRO"}.pdf`);
        document.body.appendChild(link);
        link.click();

        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(url);
        toast.success("Download started!");
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoadingExport(false);
      }
    } else {
      try {
        setIsLoadingExport(true);
        const base64Data = await generatePDF(params.id as string);

        const byteChar = atob(base64Data);
        const byteNum = new Array(byteChar.length);
        for (let i = 0; i < byteChar.length; i++) {
          byteNum[i] = byteChar.charCodeAt(i);
        }
        const byteArray = new Uint8Array(byteNum);
        const blob = new Blob([byteArray], { type: "application/pdf" });
        const url = window.URL.createObjectURL(blob);

        const link = document.createElement("a");
        link.href = url;
        link.setAttribute("download", `${title || "MKPRO"}.pdf`);
        document.body.appendChild(link);
        link.click();

        link.parentNode?.removeChild(link);
        window.URL.revokeObjectURL(url);
        toast.success("Download started!");
      } catch (error) {
        console.log(error);
      } finally {
        setIsLoadingExport(false);
      }
    }
  }

  async function toggleMode(mode: "proposal" | "slides") {
    setViewMode(mode);
    if (mode === "slides") {
      try {
        setIsRendering(true);
        const { html, css } = await getMarpRender(params.id as string);
        setMarpData({ html, css });
      } catch (error) {
        console.error(error);
      } finally {
        setIsRendering(false);
      }
    }

  }
  return (
    <div className="bg-brand-dark h-screen flex  overflow-hidden">
      <Sidebar />
      <div className="flex-1">
        <header className=" h-16 border-b border-white/5 flex items-center justify-between px-6 pl-20 bg-brand-gray/50 backdrop-blur-md md:pl-0">
          <div className="fle items-center gap-4">
            <Link href={"/app"}>
              <ChevronLeft
                size={20}
                className="hover:bg-white hover:text-black text-slate-400 rounded-lg"
              />
            </Link>
            <input
              type="text"
              value={title || "Untitled Proposal"}
              onChange={(e) => {
                setTitle(e.target.value);
                debouncedSave(content, e.target.value);
              }}
              className="bg-transparent text-white font-bold text-lg outline-none focus:text-brand-orange transition"
            />
            {saveMutation.isPending && (
              <span className="text-[10px] text-brand-orange animate-pulse uppercase font-black">
                Saving...
              </span>
            )}
          </div>

          <div className="flex items-center gap-3">
            <button
              onClick={() => toggleMode("slides")}
              className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition"
            >
              <Presentation
                size={16}
                className={
                  viewMode === "slides" ? "text-brand-orange" : "text-white"
                }
              />
            </button>
            <button
              onClick={() => toggleMode("proposal")}
              className="cursor-pointer flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition"
            >
              <Book
                size={16}
                className={
                  viewMode === "slides" ? "text-white" : "text-brand-orange"
                }
              />
            </button>
            <button
              onClick={handleExport}
              className="flex items-center gap-2 px-4 py-2 bg-white/5 hover:bg-white/10 rounded-xl text-sm font-bold transition cursor-pointer"
            >
              {isLoadingExport ? (
                <Loader size={16} className="animate-spin" />
              ) : (
                <Download size={16} />
              )}{" "}
              Export
            </button>
          </div>
        </header>

        {isLoading ? (
          <div className="h-screen flex items-center justify-center bg-brand-dark">
            <Loader className="animate-spin text-brand-orange" />
          </div>
        ) : (
          <main className="md:flex-1 flex overflow-hidden">
            <div className="w-full md:w-1/2 border-r border-white/5">
              <div className="px-2 py-1 bg-brand-orange/10 rounded text-[10px] font-black text-brand-orange uppercase tracking-widest">
                Editor
              </div>
              <Editor
                height="100%"
                defaultLanguage="markdown"
                theme="vs-dark"
                value={content}
                onChange={handleContentChange}
                options={{
                  minimap: { enabled: false },
                  fontSize: 16,
                  lineNumbers: "off",
                  padding: { top: 40 },
                  cursorStyle: "block",
                  cursorBlinking: "smooth",
                }}
              />
            </div>

            <div className="w-1/2 border-r border-white/5">
              <div className="px-2 py-1 bg-brand-orange/10 rounded text-[10px] font-black text-brand-orange uppercase tracking-widest">
                Preview
              </div>
              {viewMode === "proposal" ? (
                <article className="prose prose-slate max-w-none prose-headings:text-white prose-a:text-brand-orange">
                  <ReactMarkdown>{content}</ReactMarkdown>
                </article>
              ) : (
                <div className="p-8 flex flex-col items-center gap-8">
                  {isRendering ? (
                    <Loader className="animate-spin text-brand-orange mt-20" />
                  ) : (
                    <>
                      <style>{marpData?.css}</style>
                      <div
                        className="marpit-container text-white w-full max-w-4xl shadow-2xl "
                        dangerouslySetInnerHTML={{
                          __html: marpData?.html || "",
                        }}
                      />
                    </>
                  )}
                </div>
              )}
            </div>
          </main>
        )}
      </div>
    </div>
  );
}
