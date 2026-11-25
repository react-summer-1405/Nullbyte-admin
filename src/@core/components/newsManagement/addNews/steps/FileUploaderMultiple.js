
import { useEffect, useState } from "react";
import { useDropzone } from "react-dropzone";
import { DownloadCloud, X } from "react-feather";
import { Button } from "reactstrap";
import { useSkin } from "@hooks/useSkin";

const FileUploaderMultiple = ({ onFilesChange, initialImage }) => {
  const { skin } = useSkin();

  const [selectedFile, setSelectedFile] = useState(null);
  const [preview, setPreview] = useState("");

  useEffect(() => {
    if (!selectedFile) {
      setPreview("");
      return;
    }

    const imageUrl = URL.createObjectURL(selectedFile);
    setPreview(imageUrl);

    return () => URL.revokeObjectURL(imageUrl);
  }, [selectedFile]);

  const { getRootProps, getInputProps, isDragActive } = useDropzone({
    accept: {
      "image/*": [".png", ".jpg", ".jpeg", ".webp", ".svg"],
    },
    multiple: false,
    onDrop: (acceptedFiles) => {
      if (acceptedFiles.length > 0) {
        const file = acceptedFiles[0];

        setSelectedFile(file);
        onFilesChange?.(file);
      }
    },
  });

  const handleRemoveImage = () => {
    setSelectedFile(null);
    setPreview("");
    onFilesChange?.(null);
  };

  const cardBackground = skin === "dark" ? "#161d318d" : "#fff";
  const textColor = skin === "dark" ? "#d0d2d6" : "#5e5873";
  const borderColor = skin === "dark" ? "#3b4253" : "#ebe9f1";

  const imageSource = selectedFile ? preview : initialImage;

  return (
    <div>
      <div
        {...getRootProps()}
        className="dropzone"
        style={{
          border: "1px dashed #7367f0",
          borderRadius: "8px",
          padding: "30px 15px",
          cursor: "pointer",
          textAlign: "center",
          transition: "all 0.2s ease",
          backgroundColor: cardBackground,
        }}
      >
        <input {...getInputProps()} />

        <DownloadCloud
          size={40}
          className="mb-1"
          color="#7367f0"
        />

        <h5 className="mb-1" style={{ color: textColor }}>
          {isDragActive
            ? "تصویر را اینجا رها کنید"
            : "فایل را اینجا بکشید یا کلیک کنید"}
        </h5>

        <p className="mb-0 text-muted">
          برای انتخاب تصویر کلیک کنید
        </p>
      </div>

      {imageSource && (
        <div
          className="d-flex align-items-center justify-content-between rounded p-1 mt-2"
          style={{
            backgroundColor: cardBackground,
            border: `1px solid ${borderColor}`,
          }}
        >
          <div className="d-flex align-items-center gap-1 overflow-hidden">
            <img
              src={imageSource}
              alt="کاور مقاله"
              width="60"
              height="60"
              className="rounded"
              style={{
                width: "60px",
                height: "60px",
                objectFit: "cover",
                borderRadius: "8px",
              }}
            />

            <span
              className="text-truncate"
              style={{ color: textColor }}
            >
              {selectedFile?.name || "تصویر انتخاب‌شده"}
            </span>
          </div>

          <Button
            color="danger"
            outline
            size="sm"
            className="btn-icon"
            type="button"
            onClick={handleRemoveImage}
          >
            <X size={14} />
          </Button>
        </div>
      )}
    </div>
  );
};

export default FileUploaderMultiple;
