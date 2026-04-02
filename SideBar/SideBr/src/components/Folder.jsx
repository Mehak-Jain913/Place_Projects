import React, { useState } from "react";
import { FolderIcon, FileIcon, ChevronRight } from "lucide-react";

export default function Folder({ explorerData }) {
  const [isOpen, setIsOpen] = useState(false);

  // FILE
  if (!explorerData.isFolder) {
    return (
      <div className="flex items-center gap-2 ml-6 mt-1 text-gray-600 hover:text-gray-900 cursor-pointer">
        <FileIcon size={16} />
        <span>{explorerData.name}</span>
      </div>
    );
  }

  // FOLDER
  return (
    <div className="mt-2 ml-4">
      <div
        className="flex items-center gap-2 cursor-pointer text-gray-700 hover:text-blue-600"
        onClick={() => setIsOpen(!isOpen)}
      >
        <ChevronRight
          size={16}
          className={`transition-transform duration-200 ${
            isOpen ? "rotate-90" : ""
          }`}
        />
        <FolderIcon size={18} className="text-yellow-500" />
        <span className="font-semibold">{explorerData.name}</span>
      </div>

      {isOpen && (
        <div className="ml-4">
          {explorerData.items.map((item) => (
            <Folder key={item.id} explorerData={item} />
          ))}
        </div>
      )}
    </div>
  );
}
