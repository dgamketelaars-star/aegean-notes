import { useEffect } from "react";
import { SITE_NAME } from "@/data/posts";

export const useDocumentTitle = (title?: string) => {
  useEffect(() => {
    document.title = title ? `${title} · ${SITE_NAME}` : `${SITE_NAME} · Stories about living in Greece`;
  }, [title]);
};
