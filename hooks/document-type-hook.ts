import axios from "axios";
import { IDocumentsTypeHook } from "@daap/integration/core/i-hooks";

export const useDocumentsTypeHook = (): IDocumentsTypeHook => {
  const getDocumentTypeTree = (): Promise<{ documents: Document[] }> => {
    return axios
      .get(`/api/v1/generator/documents-type-tree`)
      .then((response) => response.data)
      .catch(console.log);
  };

  return {
    getDocumentTypeTree,
  };
};
