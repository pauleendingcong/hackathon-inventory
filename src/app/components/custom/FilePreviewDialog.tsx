"use client";

import { Download, FileText } from "lucide-react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/src/app/components/ui/dialog";
import { Button } from "@/components/custom/button";
import Image from "next/image";

interface FilePreviewDialogProps {
  open: boolean;
  onOpenChange: (open: boolean) => void;
  fileUrl: string;
  fileName?: string;
}

export function FilePreviewDialog({
  open,
  onOpenChange,
  fileUrl,
  fileName = "attachment",
}: Readonly<FilePreviewDialogProps>) {
  const handleDownload = async () => {
    try {
      const response = await fetch(fileUrl);
      const blob = await response.blob();
      const url = globalThis.URL.createObjectURL(blob);
      const a = document.createElement("a");
      a.href = url;
      a.download = fileName;
      document.body.append(a);
      a.click();
      globalThis.URL.revokeObjectURL(url);
      a.remove();
    } catch (error) {
      console.error("File download failed:", error);
    }
  };

  const getFileType = () => {
    const extension = fileUrl.split(".").pop()?.toLowerCase();
    if (["jpg", "jpeg", "png"].includes(extension ?? "")) {
      return "image";
    }
    if (["pdf"].includes(extension ?? "")) {
      return "pdf";
    }
    return "other";
  };

  const fileType = getFileType();

  return (
    <Dialog open={open} onOpenChange={onOpenChange}>
      <DialogContent className="max-h-[90vh] max-w-4xl p-0">
        <DialogHeader className="mb-5 border-b px-6 pt-6 pb-4">
          <div className="flex items-center justify-between">
            <DialogTitle className="flex items-center gap-2">
              <FileText className="h-5 w-5" />
              File Preview
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="max-h-[calc(90vh-100px)] overflow-auto px-6 pb-6">
          {fileType === "image" && (
            <div className="relative flex h-[70vh] w-full items-center justify-center rounded-lg bg-gray-50 p-4">
              <Image src={fileUrl} fill alt="Attachment Preview" unoptimized />
            </div>
          )}

          {fileType === "pdf" && (
            <iframe
              src={fileUrl}
              className="h-[70vh] w-full rounded-lg border"
              title="PDF Preview"
            />
          )}

          {fileType === "other" && (
            <div className="flex flex-col items-center justify-center py-12 text-center">
              <FileText className="mb-4 h-16 w-16 text-gray-400" />
              <p className="mb-4 text-gray-600">
                Preview not available for this file type
              </p>
              <Button
                preset="b"
                onClick={handleDownload}
                startIcon={<Download className="h-4 w-4" />}
              >
                Download File
              </Button>
            </div>
          )}
        </div>
      </DialogContent>
    </Dialog>
  );
}
