import type { Meta, StoryObj } from "@storybook/react-vite";
import {
  DocumentEditorWithRef,
  LiteTextEditorWithRef,
  RichTextEditorWithRef,
} from "@plane/editor";
import type { EditorRefApi, TFileHandler, TMentionHandler } from "@plane/editor";
import { IssueCommentToolbar } from "@/components/editor/lite-text/toolbar";
import { Section, Surface } from "../helpers/story-layout";

const meta = {
  title: "Editor/Componentes del editor",
  tags: ["autodocs"],
  parameters: {
    docs: {
      description: {
        component:
          "Editores reales de Plane (`@plane/editor` sobre Tiptap): documento de página, texto enriquecido y texto ligero con barra de comandos, enlaces y proveedores sintéticos sin servicios de red.",
      },
    },
  },
} satisfies Meta;

export default meta;
type Story = StoryObj<typeof meta>;

const fileHandler: TFileHandler = {
  assetsUploadStatus: {},
  cancel: () => {},
  checkIfAssetExists: async () => false,
  delete: async () => {},
  getAssetDownloadSrc: async (path) => path,
  getAssetSrc: async (path) => path,
  restore: async () => {},
  upload: async () => "",
  duplicate: async (assetId) => assetId,
  validation: { maxFileSize: 5 * 1024 * 1024 },
};

const mentionHandler: TMentionHandler = {
  renderComponent: () => null,
  getMentionedEntityDetails: () => undefined,
  searchCallback: async () => [],
};

const getEditorMetaData = () => ({ file_assets: [], user_mentions: [] });

const commonProps = {
  disabledExtensions: [],
  flaggedExtensions: [],
  editable: true,
  fileHandler,
  mentionHandler,
  getEditorMetaData,
  extendedEditorProps: {},
};

const DOCUMENT_HTML = `
<h1>Documentación del proyecto</h1>
<p>Contexto del proyecto y objetivos del periodo. Este documento usa el editor de páginas real de Plane.</p>
<h2>Alcance</h2>
<ul>
  <li>Planificación y seguimiento de entregables.</li>
  <li>Responsables y fechas comprometidas.</li>
</ul>
<blockquote><p>Revisa los acuerdos antes de publicar la página.</p></blockquote>
`;

const RICH_TEXT_HTML = `
<p>Coordina proyectos, ciclos y módulos en un solo lugar.</p>
<p>Puedes aplicar <strong>negrita</strong>, <em>cursiva</em> y <a href="https://plane.so">enlaces</a> sobre el texto seleccionado.</p>
<ul>
  <li>Elemento de trabajo con etiqueta</li>
  <li>Comentario con mención</li>
</ul>
`;

const LITE_TEXT_HTML = `<p>Escribe un comentario para el equipo…</p>`;

const commentToolbarProps = {
  editorRef: null as EditorRefApi | null,
  executeCommand: () => {},
  handleAccessChange: () => {},
  handleSubmit: (event: React.MouseEvent<HTMLButtonElement, MouseEvent>) => {
    event.preventDefault();
  },
  isCommentEmpty: false,
  isSubmitting: false,
  showAccessSpecifier: true,
  showSubmitButton: false,
  submitButtonText: "Comentar",
};

export const Documento: Story = {
  name: "Documento",
  render: () => (
    <div className="max-w-4xl space-y-6">
      <Section
        title="DocumentEditorWithRef"
        description="Editor de documentos de página con encabezados, listas, citas, menú lateral y barra contextual."
      >
        <Surface className="min-h-[420px] p-4">
          <DocumentEditorWithRef
            {...commonProps}
            id="storybook-document-editor"
            value={DOCUMENT_HTML}
            editorClassName="min-h-[320px]"
          />
        </Surface>
      </Section>
    </div>
  ),
};

export const TextoEnriquecido: Story = {
  name: "Texto enriquecido",
  render: () => (
    <div className="max-w-4xl space-y-6">
      <Section
        title="RichTextEditorWithRef"
        description="Editor enriquecido para descripciones con formato, enlaces y menú de bloque."
      >
        <Surface className="min-h-[340px] p-4">
          <RichTextEditorWithRef
            {...commonProps}
            id="storybook-rich-text-editor"
            initialValue={RICH_TEXT_HTML}
            placeholder="Describe el trabajo…"
            containerClassName="rounded-md border border-subtle bg-surface-1 p-3"
            editorClassName="min-h-[220px]"
          />
        </Surface>
      </Section>
    </div>
  ),
};

export const MenusYEnlaces: Story = {
  name: "Menús y enlaces",
  render: () => (
    <div className="max-w-4xl space-y-6">
      <Section
        title="LiteTextEditorWithRef e IssueCommentToolbar"
        description="Editor ligero de comentarios con barra de formato, acceso privado/público, comando de enlace y selector de emoji."
      >
        <Surface className="space-y-4 p-4">
          <LiteTextEditorWithRef
            {...commonProps}
            id="storybook-lite-text-editor"
            initialValue={LITE_TEXT_HTML}
            placeholder="Escribe un comentario…"
            containerClassName="rounded-md border border-subtle bg-surface-1 p-3"
            editorClassName="min-h-[120px]"
          />
          <IssueCommentToolbar {...commentToolbarProps} />
        </Surface>
      </Section>
      <Section
        title="RichTextEditorWithRef · burbuja y enlaces"
        description="Selecciona texto para abrir la barra contextual con formato, enlaces y selector de color."
      >
        <Surface className="min-h-[300px] p-4">
          <RichTextEditorWithRef
            {...commonProps}
            id="storybook-rich-text-links"
            initialValue={RICH_TEXT_HTML}
            bubbleMenuEnabled
            containerClassName="rounded-md border border-subtle bg-surface-1 p-3"
            editorClassName="min-h-[180px]"
          />
        </Surface>
      </Section>
    </div>
  ),
};
