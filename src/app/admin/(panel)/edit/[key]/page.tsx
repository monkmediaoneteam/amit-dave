import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { Editor } from "@/components/admin/Editor";
import { docInfo, isDocKey } from "@/content/defaults";
import { requireAdmin } from "@/lib/auth";
import { getDoc, schemaFor } from "@/lib/content";
import { hasDb } from "@/lib/db";

type Props = { params: Promise<{ key: string }> };

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const { key } = await params;
  return { title: isDocKey(key) ? docInfo[key].title : "Not found" };
}

export default async function EditPage({ params }: Props) {
  await requireAdmin();
  const { key } = await params;
  if (!isDocKey(key)) notFound();
  const info = docInfo[key];
  // Functions cannot cross to the browser; the documents are plain data.
  const initial = JSON.parse(JSON.stringify(await getDoc(key)));

  return (
    <>
      <h1>{info.title}</h1>
      <p className="ad-lede">{info.about}</p>
      <Editor key={key} docKey={key} schema={schemaFor(key)} initial={initial} viewPath={info.path} canSave={hasDb} />
    </>
  );
}
