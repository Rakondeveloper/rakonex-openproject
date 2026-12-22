import { Skeleton } from '@mantine/core';
import { Suspense, forwardRef, lazy } from 'react';

const RichTextEditorCore = lazy(() => import('./RichTextEditorCore'));

const RichTextEditor = forwardRef(function RichTextEditor(props, ref) {
  return (
    <Suspense fallback={<Skeleton height={props.height ?? 140} radius='sm' />}>
      <RichTextEditorCore
        ref={ref}
        {...props}
      />
    </Suspense>
  );
});

export default RichTextEditor;
