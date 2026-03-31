"use server";

import { prisma } from "@/lib/prisma/prisma";
import { createClient } from "@/lib/supabase/server";
import Marp from "@marp-team/marp-core";
import { marked } from "marked";
import puppeteer from "puppeteer";

export async function generatePDF(docId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const doc: any = await prisma.document.findUnique({
    where: { id: docId, userId: user.id },
  });

  const brand = await prisma.brandKit.findUnique({
    where: { userId: user.id },
  });

  if (!doc) throw new Error("Document not found!");

  const htmlContent = await marked.parse(doc?.content);
  const color = brand?.primaryColor || "#ffb600";
  const logoHtml = brand?.logoUrl
    ? `<img src = "${brand.logoUrl}" style="mac-width: 150px; margin-bottom: 2rem"/>`
    : "";

  const fullHtml = `
  <html>
  <head>
  <style>

    body { font-family: '${brand?.fontFamily}', sans-serif; padding: 60px; color: #0a0a0a;}
    h1, h2 { color: ${color};}
    h1 { border-bottom: 3px solid ${color}; padding-bottom: 10px;}
    a {color: ${color}; text-decoration: none;}
    code{ background: #f4f5f7; padding: 4px 8px; border-radius: 4px;}
    </style>
    </head>
  <body>
  ${logoHtml}
  ${htmlContent}
  </body>
  </html>
`;

  const browser = await puppeteer.launch({ headless: true });
  const page = await browser.newPage();
  await page.setContent(fullHtml, { waitUntil: "networkidle0" });
  const pdfBuffer = await page.pdf({
    format: "A4",
    printBackground: true,
    margin: { top: "40px", bottom: "40px" },
  });
  await browser.close();
  const base64String = Buffer.from(pdfBuffer).toString("base64");
  return base64String;
}

export async function getMarpRender(docId: string) {
  const supabase = await createClient();

  const {
    data: { user },
  } = await supabase.auth.getUser();
  if (!user) throw new Error("Unauthorized");

  const doc = await prisma.document.findUnique({ where: { id: docId } });
  const brand = await prisma.brandKit.findUnique({
    where: { userId: user.id },
  });

  const marp = new Marp({
    container: false,
    inlineSVG: true,
    html: true,
  });

  const theme = `
   /* @theme mkpro-orange */
    section {
    background-color: #0a0a0a;
    color: #ffffff;
    font-family: "${brand?.fontFamily || "Inter"}, sans-serif";
    font-size: 30px;
    padding: 50px;

    }
    h1 {
    color: ${brand?.primaryColor || "#ff6b00"}; 
    font-size: 60px;  
    }
    h2 {
    color: ${brand?.primaryColor || "#ff6b00"}; 
    }
    code{
    background: #1a1a1a; color: #ff6b00;
    }
    footer{
    font-size: 15px; color: #444;
    }
  `;

  marp.themeSet.add(theme);

  const { html, css } = marp.render(doc?.content || "");

  // return { html, css };
    const fullHtml = `
    <!DOCTYPE html>
    <html>
      <head>
        <style>${css}</style>
      </head>
      <body>${html}</body>
    </html>
  `;

    const browser = await puppeteer.launch({ headless: true });
    const page = await browser.newPage();
    await page.setContent(fullHtml, { waitUntil: "networkidle0" });
    const pdfBuffer = await page.pdf({
      width: "1280px",
      height: "720px",
      printBackground: true,
     landscape: true
    });
    await browser.close();
    const base64String = Buffer.from(pdfBuffer).toString("base64");
    return {html, css, base64String};
}
