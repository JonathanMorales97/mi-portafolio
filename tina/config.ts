import { defineConfig } from 'tinacms';

const branch =
  process.env.GITHUB_BRANCH ||
  process.env.VERCEL_GIT_COMMIT_REF ||
  process.env.HEAD ||
  'main';

export default defineConfig({
  branch,
  clientId: process.env.NEXT_PUBLIC_TINA_CLIENT_ID,
  token: process.env.TINA_TOKEN,
  build: {
    outputFolder: 'admin',
    publicFolder: 'public',
  },
  media: {
    tina: {
      mediaRoot: '',
      publicFolder: 'public',
    },
  },
  schema: {
    collections: [
      {
        name: 'proyectos',
        label: 'Proyectos',
        path: 'content/proyectos',
        format: 'md',
        fields: [
          { type: 'string', name: 'titulo', label: 'Título', isTitle: true, required: true },
          { type: 'string', name: 'descripcion', label: 'Descripción', required: true },
          { type: 'string', name: 'tecnologias', label: 'Tecnologías' },
          { type: 'string', name: 'resultado', label: 'Resultado' },
          { type: 'image', name: 'imagen', label: 'Imagen' },
          { type: 'datetime', name: 'fecha', label: 'Fecha' },
          { type: 'boolean', name: 'destacado', label: 'Destacado' },
        ],
      },
      {
        name: 'blog',
        label: 'Blog',
        path: 'content/blog',
        format: 'md',
        fields: [
          { type: 'string', name: 'titulo', label: 'Título', isTitle: true, required: true },
          { type: 'string', name: 'resumen', label: 'Resumen', required: true },
          { type: 'datetime', name: 'fecha', label: 'Fecha' },
          {
            type: 'string',
            name: 'contenido',
            label: 'Contenido',
            ui: { component: 'textarea' },
          },
        ],
      },
    ],

  },


});