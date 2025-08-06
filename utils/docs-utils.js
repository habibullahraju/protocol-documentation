export function getDocumentByCategories(docs, category) {
  return docs.filter((doc) => doc.category === category);
}

export function getDocumentByAuthor(docs, author) {
    return docs.filter(doc => encodeURI(doc.author) === author);
}

export function getDocumentByTags(docs, tags) {
  return docs.filter((doc) => doc.tags.some((inputTag) => inputTag === tags));
}
