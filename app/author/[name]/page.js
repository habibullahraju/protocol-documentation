import ContentDisplay from '@/components/ContentDisplay';
import { getDocuments } from '@/lib/doc'
import { getDocumentByAuthor } from '@/utils/docs-utils';
import React from 'react'

export default function AuthorPage({params: {name}}) {
    const docs = getDocuments();
    const matchedAuthor = getDocumentByAuthor(docs, name);
  return (
    <div><ContentDisplay id={matchedAuthor[0].id} /></div>
  )
}
