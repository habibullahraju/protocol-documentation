import ContentDisplay from "@/components/ContentDisplay";
import { getDocuments } from "@/lib/doc";
import { getDocumentByCategories } from "@/utils/docs-utils";

export default function CategoriesPage({ params: { name } }) {
  const docs = getDocuments();
  const matchedDocuments = getDocumentByCategories(docs, name);
  return (
    <div>
      <ContentDisplay id={matchedDocuments[0].id} />
    </div>
  );
}
