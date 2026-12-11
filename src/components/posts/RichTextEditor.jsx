// ---------------------------------------------------------------------------
// components/posts/RichTextEditor.jsx   (was "RTE.jsx")
// ---------------------------------------------------------------------------
// TinyMCE rich-text editor connected to react-hook-form.
//
// `Controller` bridges a component that is not a plain <input> (like TinyMCE)
// and react-hook-form: every time the editor changes, we call `field.onChange`
// so the form always holds the latest HTML under the field called `name`.
//
// Needs VITE_TINYMCE_API_KEY in .env (free key from https://www.tiny.cloud).
// Without a key TinyMCE opens in read-only mode.
// ---------------------------------------------------------------------------

import { Editor } from "@tinymce/tinymce-react";
import { Controller } from "react-hook-form";
import env from "../../config/env.js";

// Editor features. (The old list repeated "image", "code" and "anchor".)
const EDITOR_PLUGINS = [
  "advlist", "autolink", "lists", "link", "image", "charmap", "preview",
  "anchor", "searchreplace", "visualblocks", "code", "fullscreen",
  "insertdatetime", "media", "table", "help", "wordcount",
];

const EDITOR_TOOLBAR =
  "undo redo | blocks | bold italic forecolor | " +
  "alignleft aligncenter alignright alignjustify | " +
  "bullist numlist outdent indent | link image | removeformat | help";

function RichTextEditor({ name = "content", control, label, defaultValue = "" }) {
  return (
    <div className="w-full">
      {label && <label className="inline-block mb-1 pl-1">{label}</label>}

      <Controller
        name={name}
        control={control}
        render={({ field: { onChange } }) => (
          <Editor
            apiKey={env.tinymceApiKey}
            initialValue={defaultValue} // text shown when the editor first loads
            onEditorChange={onChange} //   send every change to react-hook-form
            init={{
              height: 500,
              menubar: true,
              plugins: EDITOR_PLUGINS,
              toolbar: EDITOR_TOOLBAR,
              content_style:
                "body { font-family:Helvetica,Arial,sans-serif; font-size:14px }",
            }}
          />
        )}
      />
    </div>
  );
}

export default RichTextEditor;
