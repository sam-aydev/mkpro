"use client";
import { getBrandKit, uploadLogoAndSaveBrand } from "@/action/brand-kit";
import Sidebar from "@/components/ui/Sidebar";
import { Loader, Palette, Upload } from "lucide-react";
import { Kite_One } from "next/font/google";
import Image from "next/image";
import { useEffect, useState } from "react";
import { toast } from "sonner";

export default function SettingsPage() {
  const [loading, setLoading] = useState(false);
  const [kit, setKit] = useState({
    primaryColor: "#ff6b00",
    logoUrl: "",
    fontFamily: "Inter",
  });
  useEffect(() => {
    getBrandKit().then((data) => {
      if (data) {
        setKit({
          primaryColor: data.primaryColor,
          fontFamily: data.fontFamily,
          logoUrl: data.logoUrl || "",
        });
      }
    });
  }, []);

  async function handleSubmit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setLoading(true);
    const formData = new FormData(e.currentTarget);
    formData.append("currentLogoUrl", kit.logoUrl);

    try {
      await uploadLogoAndSaveBrand(formData);
      toast.success("Brand kit updated!");
    } catch (error) {
      toast.error("Could not update brand kit.");
      console.log(error);
    } finally {
      setLoading(false);
    }
  }

  return (
    <div className="min-h-screen bg-brand-dark flex">
      {/* Sidebar */}
      <Sidebar />
      <div className="max-w-5xl mx-auto py-10 px-6">
        <h1 className="text-3xl font-bold mb-2">Brand Kit</h1>
        <p className="text-slate-600 mb-10">
          Configure your global styles for all exports.
        </p>

        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
          <form
            onSubmit={handleSubmit}
            className="space-y-8 bg-brand-gray p-8 rounded-[2.5rem] border border-white/5"
          >
            <div>
              <label
                htmlFor=""
                className="flex items-center gap-2 text-sm font-bold text-slate-400 mb-4"
              >
                <Palette size={16} />
              </label>
              <div>
                <input
                  onChange={(e) =>
                    setKit({ ...kit, primaryColor: e.target.value })
                  }
                  type="color"
                  name="primaryColor"
                  value={kit.primaryColor}
                  className="size-16 rounded-xl bg-transparent bordernone cursor-pointer"
                />
                <input
                  type="text"
                  value={kit.primaryColor}
                  className="flex-1  bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm"
                  readOnly
                />
              </div>
            </div>

            <div>
              <label
                htmlFor=""
                className="flex items-center gap-2 text-sm font-bold text-slate-400 mb-4"
              >
                <Upload size={16} /> COMPANY LOGO
              </label>
              <input
                type="file"
                name="logo"
                className=" w-full text-slate-400 file:mr-4 file:py-2 file:px-4 file:rounded-full file:border-0  file:text-sm file:bg-brand-orange/10 file:text-brand-orange hover:file:bg-brand-orange/20 cursor-pointer  bg-white/5 border border-white/10 rounded-xl px-4 py-3 font-mono text-sm"
              />
            </div>

            <button
              type="submit"
              className="w-full bg-brand-orange py-4 rounded-2xl font-black flex items-center justify-center gap-2 hover:bg-orange-600 transition disabled:opacity-50"
            >
              {loading ? (
                <Loader className="animate-spin" />
              ) : (
                "Save Brand Identity"
              )}
            </button>
          </form>

          <div className="space-y-6">
            <h2 className="text-sm font-black text-slate-500  uppercase tracking-widest">
              Live Export Preview
            </h2>
            <div className="bg-white rounded-4xl p-8 shadow-2xl min-h-100 text-black ">
              {kit.logoUrl && (
                <Image
                  src={kit.logoUrl}
                  alt="Live Export Preview"
                  className="h-10 mb-8 object-contain"
                  width={500}
                  height={500}
                />
              )}
              <h1
                style={{ backgroundColor: kit.primaryColor }}
                className="mb-4 text-3xl font-bold "
              >
                Project proposal
              </h1>
              <div
                style={{ backgroundColor: kit.primaryColor }}
                className="h-1 w-20 mb-6"
              />
              <p className="text-slate-600 leading-relaxed">
                This is a preview of how your branded documents will look. The
                headers and accent will automatically use your brand colors.
              </p>
              <div className="mt-10 grid grid-cols-2 gap-4">
                <div className="h-20 bg-slate-100 rounded-xl" />
                <div className="h-20 bg-slate-100 rounded-xl" />
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
