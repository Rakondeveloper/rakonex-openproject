import { defineConfig } from 'vite';
import laravel from 'laravel-vite-plugin';
import react from '@vitejs/plugin-react';

export default defineConfig({
    plugins: [
        laravel({
            input: 'resources/js/app.jsx',
            refresh: true,
        }),
        react(),
    ],
    build: {
        rolldownOptions: {
            output: {
                manualChunks(id) {
                    if (!id.includes('node_modules')) return;
                    if (id.includes('@tiptap') || id.includes('prosemirror') || id.includes('@mantine/tiptap')) {
                        return 'vendor-tiptap';
                    }
                    if (id.includes('@mantine/')) {
                        return 'vendor-mantine';
                    }
                    if (id.includes('@tabler/icons-react')) {
                        return 'vendor-icons';
                    }
                    if (id.includes('react') || id.includes('@inertiajs')) {
                        return 'vendor-react';
                    }
                },
            },
        },
    },
});
