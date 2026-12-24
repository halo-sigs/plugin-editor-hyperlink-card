<script lang="ts" setup>
import { VPopover } from "@halo-dev/components";
import { BubbleButton, type BubbleItemComponentProps, Input } from "@halo-dev/richtext-editor";
import { computed } from "vue";
import MingcuteLinkLine from "~icons/mingcute/link-line";

const props = defineProps<BubbleItemComponentProps & { name: string }>();

const href = computed({
  get() {
    const attrs = props.editor.getAttributes(props.name);
    return attrs?.href;
  },
  set(value) {
    const { selection } = props.editor.state;
    if (!selection) {
      return;
    }
    const pos = selection.$anchor.pos;
    props.editor
      .chain()
      .updateAttributes(props.name, {
        href: value,
        target: target.value ? "_blank" : "_self",
      })
      .setNodeSelection(pos)
      .run();
  },
});

const target = computed({
  get() {
    const attrs = props.editor.getAttributes(props.name);
    return attrs?.target === "_blank";
  },
  set(value) {
    const { selection } = props.editor.state;
    if (!selection) {
      return;
    }
    const pos = selection.$anchor.pos;
    props.editor
      .chain()
      .updateAttributes(props.name, {
        href: href.value,
        target: value ? "_blank" : "_self",
      })
      .setNodeSelection(pos)
      .run();
  },
});
</script>

<template>
  <VPopover :offset="10">
    <div class=":uno: inline-flex">
      <BubbleButton title="编辑链接">
        <template #icon>
          <MingcuteLinkLine />
        </template>
      </BubbleButton>
    </div>

    <template #content>
      <div class=":uno: editor-hyperlink-card-ui w-80">
        <Input v-model="href" auto-focus label="链接地址" />
        <label class=":uno: mt-2 inline-flex items-center">
          <input v-model="target" type="checkbox" />
          <span class=":uno: ml-2 text-control-md text-foreground-muted">在新窗口中打开</span>
        </label>
      </div>
    </template>
  </VPopover>
</template>
