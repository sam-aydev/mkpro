import { getDocumentById } from "@/action/document";
import { useQuery } from "@tanstack/react-query";
import { FileText, Loader, Trash } from "lucide-react";
import { useRouter } from "next/navigation";

export default function DefaultCard({
  title,
  date,
  onClick,
  id,
  isPending,
}: {
  title: string;
  date: string;
  onClick: () => void;
  id: string;
  isPending: boolean | undefined;
}) {
  const router = useRouter();

  return (
    <div className="bg-brand-gray border border-white/5 p-6 rounded-3xl hover:border-brand-orange/40 transition group relative">
      <div className="w-full flex items-center justify-between  transition">
        <div
          onClick={() => router.push(`/app/editor/${id}`)}
          className="cursor-pointer bg-white/5 rounded-xl p-2"
        >
          <FileText
            size={24}
            className="text-slate-400 group-hover:text-brand-orange"
          />
        </div>
        <div className="bg-white/5 absolute right-4 rounded-xl p-2">
          {isPending ? (
            <Loader className="animate-spin" />
          ) : (
            <Trash
              onClick={onClick}
              className="text-brand-orange hover:text-red-700"
            />
          )}
        </div>
      </div>
      <h4 className="text-lg font-bold mb-1">{title}</h4>
      <p className="text-sm text-slate-500 font-medium">Edited {date}</p>
    </div>
  );
}
