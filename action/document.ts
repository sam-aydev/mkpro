"use server";

import { prisma } from "@/lib/prisma/prisma";
import { createClient } from "@/lib/supabase/server";
import { revalidatePath } from "next/cache";
import { redirect } from "next/navigation";

export async function createBlankDocument() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");
  const newDoc = await prisma.document.create({
    data: {
      userId: user.id,
      content: "# New project\n\nStart typing...",
    },
  });

  return newDoc;
}

export async function saveDoc(docId: string, content: string, title: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("unauthorized");

  await prisma.document.update({
    where: {
      id: docId,
      userId: user.id,
    },
    data: { content, title },
  });

  return { success: true };
}

export async function getUserDocuments() {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("unauthorized");

  const documents = await prisma.document.findMany();
  revalidatePath("/app");
  return documents;
}

export async function getDocumentById(id: string) {
  const supabase = await createClient();
  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("unauthorized");
  const document = await prisma.document.findUnique({
    where: { id },
  });
  revalidatePath(`/app/editor/${id}`);
  return document;
}

export async function deleteDocumentById(docId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();

  if (!user) throw new Error("unauthorized");

  await prisma.document.delete({
    where: {
      id: docId,
      userId: user.id,
    },
  });
  return { success: true };
}

