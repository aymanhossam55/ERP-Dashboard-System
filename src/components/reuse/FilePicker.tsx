import { InboxOutlined } from "@ant-design/icons";
import { Upload } from "antd";
import type { UploadFile } from "antd/es/upload/interface";
import { useState } from "react";

const { Dragger } = Upload;

interface FilePickerProps {
    onFilesChange: (files: File[]) => void;
    multiple?: boolean; // ✅ Add this
}

const FilePicker = ({ onFilesChange, multiple = true }: FilePickerProps) => {
    const [fileList, setFileList] = useState<UploadFile[]>([]);

    const handleChange = (info: any) => {
        let newFileList = info.fileList;

        // ✅ If multiple is false, allow only the last selected file
        if (!multiple && newFileList.length > 1) {
            newFileList = [newFileList[newFileList.length - 1]];
        }

        setFileList(newFileList);

        const files = newFileList.filter((file: UploadFile) => file.originFileObj).map((file: UploadFile) => file.originFileObj as File);

        onFilesChange(files);
    };

    return (
        <Dragger
            multiple={multiple} // ✅ Dynamic
            fileList={fileList}
            beforeUpload={() => false} // Prevent auto upload
            onChange={handleChange}
        >
            <p className="ant-upload-drag-icon">
                <InboxOutlined />
            </p>
            <p className="ant-upload-text">Click or drag file to this area to select file{multiple ? "s" : ""}</p>
            <p className="ant-upload-hint">
                Support for {multiple ? "single or bulk" : "single"} upload. Strictly prohibited from uploading company data or other banned files.
            </p>
        </Dragger>
    );
};

export default FilePicker;
