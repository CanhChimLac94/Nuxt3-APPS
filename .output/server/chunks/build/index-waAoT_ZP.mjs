import { defineComponent, ref, mergeProps, computed, unref, withCtx, createVNode, useSSRContext } from 'vue';
import { ssrRenderAttrs, ssrRenderComponent, ssrRenderStyle, ssrIncludeBooleanAttr, ssrRenderList, ssrRenderAttr, ssrInterpolate, ssrRenderClass } from 'vue/server-renderer';
import { VueFlow, getSmoothStepPath, BaseEdge, Handle, Position } from '@vue-flow/core';
import { Background } from '@vue-flow/background';
import { Controls } from '@vue-flow/controls';
import { MiniMap } from '@vue-flow/minimap';
import { d as useMindmapStore, g as getHiddenNodeIds } from './server.mjs';
import { _ as _export_sfc } from './_plugin-vue_export-helper-1tPrXgE0.mjs';
import '../_/nitro.mjs';
import 'node:http';
import 'node:https';
import 'node:events';
import 'node:buffer';
import 'node:fs';
import 'node:path';
import 'node:crypto';
import 'node:url';
import '../routes/renderer.mjs';
import 'vue-bundle-renderer/runtime';
import 'unhead/server';
import 'devalue';
import 'unhead/utils';
import 'unhead/plugins';
import 'vue-router';

const _sfc_main$7 = /* @__PURE__ */ defineComponent({
  __name: "MindmapNode",
  __ssrInlineRender: true,
  props: {
    id: {},
    type: {},
    selected: { type: Boolean },
    connectable: { type: [Boolean, Number, String, Function] },
    position: {},
    dimensions: {},
    label: {},
    isValidTargetPos: { type: Function },
    isValidSourcePos: { type: Function },
    parent: {},
    parentNodeId: {},
    dragging: { type: Boolean },
    resizing: { type: Boolean },
    zIndex: {},
    targetPosition: {},
    sourcePosition: {},
    dragHandle: {},
    data: {},
    events: {}
  },
  setup(__props) {
    const props = __props;
    const store = useMindmapStore();
    const editing = ref(false);
    const draft = ref(props.data.label);
    const isHovered = ref(false);
    ref(null);
    const style = computed(() => props.data.style);
    const borderRadius = computed(() => {
      if (style.value.shape === "ellipse") return "50%";
      if (style.value.shape === "diamond") return "4px";
      if (style.value.shape === "rectangle") return "4px";
      return "12px";
    });
    const transform = computed(() => style.value.shape === "diamond" ? "rotate(45deg)" : void 0);
    const nodeStyle = computed(() => ({
      backgroundColor: "#6366f1",
      // backgroundColor: style.value.backgroundColor,
      borderColor: props.selected ? "#f59e0b" : style.value.borderColor,
      borderWidth: `${props.selected ? 3 : style.value.borderWidth}px`,
      borderStyle: style.value.borderStyle,
      borderRadius: borderRadius.value,
      color: style.value.textColor,
      fontSize: `${style.value.fontSize}px`,
      fontWeight: style.value.fontWeight,
      transform: transform.value,
      minWidth: "80px",
      maxWidth: "200px",
      padding: style.value.shape === "ellipse" ? "12px 20px" : "8px 16px",
      cursor: "pointer",
      display: "flex",
      alignItems: "center",
      justifyContent: "center",
      flexDirection: "column",
      gap: "2px",
      userSelect: "none",
      boxShadow: props.selected ? "0 0 0 3px rgba(245, 158, 11, 0.4), 0 4px 20px rgba(0,0,0,0.4)" : "0 4px 16px rgba(0,0,0,0.3)",
      transition: "box-shadow 0.2s, border-color 0.2s",
      position: "relative"
    }));
    const innerStyle = computed(
      () => style.value.shape === "diamond" ? { transform: "rotate(-45deg)", textAlign: "center" } : { textAlign: "center" }
    );
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        style: nodeStyle.value,
        class: "node-container"
      }, _attrs))} data-v-fcba702d>`);
      _push(ssrRenderComponent(unref(Handle), {
        type: "target",
        position: unref(Position).Left,
        style: { "opacity": "0" }
      }, null, _parent));
      _push(ssrRenderComponent(unref(Handle), {
        type: "source",
        position: unref(Position).Right,
        style: { "opacity": "0" }
      }, null, _parent));
      _push(`<div style="${ssrRenderStyle(innerStyle.value)}" data-v-fcba702d>`);
      if (style.value.emoji || style.value.icon) {
        _push(`<div style="${ssrRenderStyle({ "font-size": "18px", "line-height": "1" })}" data-v-fcba702d>${ssrInterpolate(style.value.emoji || style.value.icon)}</div>`);
      } else {
        _push(`<!---->`);
      }
      if (editing.value) {
        _push(`<input${ssrRenderAttr("value", draft.value)} autofocus style="${ssrRenderStyle({ "background": "transparent", "border": "none", "outline": "none", "color": "inherit", "font-size": "inherit", "font-weight": "inherit", "text-align": "center", "width": "100%", "min-width": "60px" })}" data-v-fcba702d>`);
      } else {
        _push(`<span style="${ssrRenderStyle({ "word-break": "break-word", "line-height": "1.4" })}" data-v-fcba702d>${ssrInterpolate(__props.data.label)}</span>`);
      }
      _push(`</div>`);
      if (isHovered.value && !editing.value) {
        _push(`<div style="${ssrRenderStyle({
          position: "absolute",
          top: "-32px",
          left: "50%",
          transform: "translateX(-50%)",
          display: "flex",
          gap: "2px",
          background: unref(store).theme === "dark" ? "#1e293b" : "#ffffff",
          border: `1px solid ${unref(store).theme === "dark" ? "#334155" : "#e2e8f0"}`,
          padding: "2px",
          borderRadius: "6px",
          boxShadow: "0 4px 12px rgba(0,0,0,0.15)",
          zIndex: 50
        })}" data-v-fcba702d><button class="action-btn" title="Add Sibling" style="${ssrRenderStyle({ color: unref(store).theme === "dark" ? "#f1f5f9" : "#1e293b" })}" data-v-fcba702d> \u21B2 </button><button class="action-btn" title="Duplicate" style="${ssrRenderStyle({ color: unref(store).theme === "dark" ? "#f1f5f9" : "#1e293b" })}" data-v-fcba702d> \u29C9 </button>`);
        if (__props.id !== "root") {
          _push(`<button class="action-btn" title="Delete" style="${ssrRenderStyle({ color: unref(store).theme === "dark" ? "#f1f5f9" : "#1e293b" })}" data-v-fcba702d> \u{1F5D9} </button>`);
        } else {
          _push(`<!---->`);
        }
        _push(`</div>`);
      } else {
        _push(`<!---->`);
      }
      if (isHovered.value && !editing.value) {
        _push(`<button style="${ssrRenderStyle({
          position: "absolute",
          right: "-12px",
          top: "50%",
          transform: "translateY(-50%)",
          width: "20px",
          height: "20px",
          borderRadius: "50%",
          background: "#6366f1",
          border: "none",
          color: "#fff",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          cursor: "pointer",
          zIndex: 20,
          boxShadow: "0 2px 8px rgba(0,0,0,0.2)",
          fontSize: "16px",
          lineHeight: 1
        })}" title="Add Child" data-v-fcba702d> + </button>`);
      } else {
        _push(`<!---->`);
      }
      if (__props.data.collapsed !== void 0) {
        _push(`<button style="${ssrRenderStyle({
          position: "absolute",
          bottom: "-10px",
          right: "-10px",
          width: "18px",
          height: "18px",
          borderRadius: "50%",
          background: "#6366f1",
          border: "none",
          color: "#fff",
          fontSize: "10px",
          cursor: "pointer",
          display: "flex",
          alignItems: "center",
          justifyContent: "center",
          zIndex: 10,
          opacity: 0.8
        })}"${ssrRenderAttr("title", __props.data.collapsed ? "Expand" : "Collapse")} data-v-fcba702d>`);
        if (__props.data.collapsed) {
          _push(`<span data-v-fcba702d>\u{1F441}</span>`);
        } else {
          _push(`<span data-v-fcba702d>\u{1F512}</span>`);
        }
        _push(`</button>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div>`);
    };
  }
});
const _sfc_setup$7 = _sfc_main$7.setup;
_sfc_main$7.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/MindmapNode.vue");
  return _sfc_setup$7 ? _sfc_setup$7(props, ctx) : void 0;
};
const MindmapNodeComponent = /* @__PURE__ */ _export_sfc(_sfc_main$7, [["__scopeId", "data-v-fcba702d"]]);
const _sfc_main$6 = /* @__PURE__ */ defineComponent({
  __name: "MindmapEdge",
  __ssrInlineRender: true,
  props: {
    id: {},
    sourceNode: {},
    targetNode: {},
    source: {},
    target: {},
    type: {},
    label: { type: [String, Object, Function] },
    style: {},
    selected: { type: Boolean },
    sourcePosition: {},
    targetPosition: {},
    sourceHandleId: {},
    targetHandleId: {},
    animated: { type: Boolean },
    updatable: { type: Boolean },
    markerStart: {},
    markerEnd: {},
    curvature: {},
    interactionWidth: {},
    data: {},
    events: {},
    labelStyle: {},
    labelShowBg: { type: Boolean },
    labelBgStyle: {},
    labelBgPadding: {},
    labelBgBorderRadius: {},
    sourceX: {},
    sourceY: {},
    targetX: {},
    targetY: {}
  },
  setup(__props) {
    const props = __props;
    const path = computed(() => getSmoothStepPath({
      sourceX: props.sourceX,
      sourceY: props.sourceY,
      targetX: props.targetX,
      targetY: props.targetY,
      sourcePosition: props.sourcePosition,
      targetPosition: props.targetPosition,
      borderRadius: 16
    }));
    return (_ctx, _push, _parent, _attrs) => {
      _push(ssrRenderComponent(unref(BaseEdge), mergeProps({
        id: __props.id,
        path: path.value[0],
        style: { stroke: "#6366f1", strokeWidth: 2, strokeOpacity: 0.7, fill: "none" }
      }, _attrs), null, _parent));
    };
  }
});
const _sfc_setup$6 = _sfc_main$6.setup;
_sfc_main$6.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/MindmapEdge.vue");
  return _sfc_setup$6 ? _sfc_setup$6(props, ctx) : void 0;
};
const _sfc_main$5 = /* @__PURE__ */ defineComponent({
  __name: "MindmapCanvas",
  __ssrInlineRender: true,
  props: {
    containerRef: {}
  },
  setup(__props) {
    const store = useMindmapStore();
    const hiddenIds = computed(() => getHiddenNodeIds(store.nodes));
    const visibleNodes = computed(
      () => store.nodes.filter((n) => !hiddenIds.value.has(n.id)).map((n) => ({
        ...n,
        selected: n.id === store.selectedNodeId
      }))
    );
    const visibleEdges = computed(
      () => store.edges.filter((e) => !hiddenIds.value.has(e.source) && !hiddenIds.value.has(e.target))
    );
    const handlePaneClick = () => {
      store.selectNode(null);
    };
    const handleNodeClick = (e) => {
      store.selectNode(e.node.id);
    };
    const onNodeDragStop = (e) => {
      e.nodes.forEach((n) => {
        store.moveNode(n.id, n.position);
      });
    };
    const isDark = computed(() => store.theme === "dark");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        ref: __props.containerRef,
        style: {
          width: "100%",
          height: "100%",
          background: isDark.value ? "#0f172a" : "#f8fafc"
        }
      }, _attrs))}>`);
      _push(ssrRenderComponent(unref(VueFlow), {
        nodes: visibleNodes.value,
        edges: visibleEdges.value,
        onPaneClick: handlePaneClick,
        onNodeClick: handleNodeClick,
        onNodeDragStop,
        "fit-view-on-init": true,
        "min-zoom": 0.1,
        "max-zoom": 4,
        "delete-key-code": null,
        "pan-on-scroll": true,
        "selection-on-drag": false,
        class: "mindmap-flow"
      }, {
        "node-mindmapNode": withCtx((nodeProps, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(MindmapNodeComponent, nodeProps, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(MindmapNodeComponent, nodeProps, null, 16)
            ];
          }
        }),
        "edge-mindmapEdge": withCtx((edgeProps, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(_sfc_main$6, edgeProps, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(_sfc_main$6, edgeProps, null, 16)
            ];
          }
        }),
        default: withCtx((_, _push2, _parent2, _scopeId) => {
          if (_push2) {
            _push2(ssrRenderComponent(unref(Background), {
              variant: "dots",
              gap: 24,
              size: 1,
              "pattern-color": isDark.value ? "#1e293b" : "#e2e8f0"
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(Controls), {
              style: {
                background: isDark.value ? "#1e293b" : "#ffffff",
                border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}`,
                borderRadius: "8px"
              }
            }, null, _parent2, _scopeId));
            _push2(ssrRenderComponent(unref(MiniMap), {
              style: {
                background: isDark.value ? "#1e293b" : "#f1f5f9",
                border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}`,
                borderRadius: "8px"
              },
              "node-stroke-color": "#6366f1",
              "node-color": (n) => {
                var _a, _b;
                return ((_b = (_a = n.data) == null ? void 0 : _a.style) == null ? void 0 : _b.backgroundColor) || "#6366f1";
              }
            }, null, _parent2, _scopeId));
          } else {
            return [
              createVNode(unref(Background), {
                variant: "dots",
                gap: 24,
                size: 1,
                "pattern-color": isDark.value ? "#1e293b" : "#e2e8f0"
              }, null, 8, ["pattern-color"]),
              createVNode(unref(Controls), {
                style: {
                  background: isDark.value ? "#1e293b" : "#ffffff",
                  border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}`,
                  borderRadius: "8px"
                }
              }, null, 8, ["style"]),
              createVNode(unref(MiniMap), {
                style: {
                  background: isDark.value ? "#1e293b" : "#f1f5f9",
                  border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}`,
                  borderRadius: "8px"
                },
                "node-stroke-color": "#6366f1",
                "node-color": (n) => {
                  var _a, _b;
                  return ((_b = (_a = n.data) == null ? void 0 : _a.style) == null ? void 0 : _b.backgroundColor) || "#6366f1";
                }
              }, null, 8, ["style", "node-color"])
            ];
          }
        }),
        _: 1
      }, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup$5 = _sfc_main$5.setup;
_sfc_main$5.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/MindmapCanvas.vue");
  return _sfc_setup$5 ? _sfc_setup$5(props, ctx) : void 0;
};
const _sfc_main$4 = /* @__PURE__ */ defineComponent({
  __name: "Toolbar",
  __ssrInlineRender: true,
  props: {
    canvasEl: {}
  },
  setup(__props) {
    const store = useMindmapStore();
    const LAYOUTS = [
      { key: "radial", label: "Radial", icon: "\u25CE" },
      { key: "tree", label: "Tree", icon: "\u{1F333}" },
      { key: "horizontal", label: "Horizontal", icon: "\u27F6" }
    ];
    const exporting = ref(false);
    const showExport = ref(false);
    ref(null);
    const isDark = computed(() => store.theme === "dark");
    const bg = computed(() => isDark.value ? "#1e293b" : "#ffffff");
    const text = computed(() => isDark.value ? "#f1f5f9" : "#1e293b");
    const border = computed(() => isDark.value ? "#334155" : "#e2e8f0");
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({
        style: {
          position: "fixed",
          top: "12px",
          left: "50%",
          transform: "translateX(-50%)",
          zIndex: 100,
          display: "flex",
          alignItems: "center",
          gap: "8px",
          background: bg.value,
          border: `1px solid ${border.value}`,
          borderRadius: "12px",
          padding: "8px 16px",
          boxShadow: "0 8px 32px rgba(0,0,0,0.25)",
          backdropFilter: "blur(12px)"
        }
      }, _attrs))} data-v-73d71ebe><div style="${ssrRenderStyle({ fontWeight: 700, fontSize: "16px", color: "#6366f1", marginRight: "8px", letterSpacing: "-0.5px" })}" data-v-73d71ebe> \u{1F9E0} MindFlow </div><div style="${ssrRenderStyle({ width: "1px", height: "24px", background: border.value })}" data-v-73d71ebe></div><button class="toolbar-btn" title="Add root-level node" data-v-73d71ebe><span style="${ssrRenderStyle({ "font-size": "16px" })}" data-v-73d71ebe>+</span> Add Node </button><button class="toolbar-btn icon-btn" style="${ssrRenderStyle({ opacity: unref(store).past.length === 0 ? 0.4 : 1 })}"${ssrIncludeBooleanAttr(unref(store).past.length === 0) ? " disabled" : ""} title="Undo (Ctrl+Z)" data-v-73d71ebe> \u21A9 </button><button class="toolbar-btn icon-btn" style="${ssrRenderStyle({ opacity: unref(store).future.length === 0 ? 0.4 : 1 })}"${ssrIncludeBooleanAttr(unref(store).future.length === 0) ? " disabled" : ""} title="Redo (Ctrl+Shift+Z)" data-v-73d71ebe> \u21AA </button><div style="${ssrRenderStyle({ width: "1px", height: "24px", background: border.value })}" data-v-73d71ebe></div><!--[-->`);
      ssrRenderList(LAYOUTS, (l) => {
        _push(`<button class="toolbar-btn" style="${ssrRenderStyle({
          background: unref(store).layout === l.key ? "#6366f1" : "transparent",
          color: unref(store).layout === l.key ? "#fff" : text.value,
          borderColor: unref(store).layout === l.key ? "#6366f1" : border.value
        })}"${ssrRenderAttr("title", `${l.label} layout`)} data-v-73d71ebe>${ssrInterpolate(l.icon)} ${ssrInterpolate(l.label)}</button>`);
      });
      _push(`<!--]--><div style="${ssrRenderStyle({ width: "1px", height: "24px", background: border.value })}" data-v-73d71ebe></div><div style="${ssrRenderStyle({ "position": "relative" })}" data-v-73d71ebe><button class="toolbar-btn"${ssrIncludeBooleanAttr(exporting.value) ? " disabled" : ""} data-v-73d71ebe>${ssrInterpolate(exporting.value ? "\u23F3" : "\u{1F4E4}")} Export </button>`);
      if (showExport.value) {
        _push(`<div style="${ssrRenderStyle({
          position: "absolute",
          top: "100%",
          right: 0,
          marginTop: "4px",
          background: bg.value,
          border: `1px solid ${border.value}`,
          borderRadius: "8px",
          overflow: "hidden",
          boxShadow: "0 8px 24px rgba(0,0,0,0.3)",
          minWidth: "100px"
        })}" data-v-73d71ebe><!--[-->`);
        ssrRenderList(["json", "png", "svg", "pdf"], (f) => {
          _push(`<button class="dropdown-btn" style="${ssrRenderStyle({ color: text.value })}" data-v-73d71ebe>${ssrInterpolate(f.toUpperCase())}</button>`);
        });
        _push(`<!--]--></div>`);
      } else {
        _push(`<!---->`);
      }
      _push(`</div><button class="toolbar-btn" data-v-73d71ebe> \u{1F4E5} Import </button><input type="file" accept=".json,.md,.txt" style="${ssrRenderStyle({ "display": "none" })}" data-v-73d71ebe><button class="toolbar-btn text-red-400 border-red-400" title="Delete selected node (Delete)" data-v-73d71ebe> \u{1F5D1} Delete </button><div style="${ssrRenderStyle({ width: "1px", height: "24px", background: border.value })}" data-v-73d71ebe></div><button class="toolbar-btn icon-btn" title="Toggle theme" data-v-73d71ebe>${ssrInterpolate(isDark.value ? "\u2600\uFE0F" : "\u{1F319}")}</button></div>`);
    };
  }
});
const _sfc_setup$4 = _sfc_main$4.setup;
_sfc_main$4.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/Toolbar.vue");
  return _sfc_setup$4 ? _sfc_setup$4(props, ctx) : void 0;
};
const Toolbar = /* @__PURE__ */ _export_sfc(_sfc_main$4, [["__scopeId", "data-v-73d71ebe"]]);
const _sfc_main$3 = /* @__PURE__ */ defineComponent({
  __name: "Sidebar",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useMindmapStore();
    const COLORS = [
      "#6366f1",
      "#ec4899",
      "#f59e0b",
      "#10b981",
      "#3b82f6",
      "#8b5cf6",
      "#06b6d4",
      "#ef4444",
      "#84cc16",
      "#1e293b",
      "#ffffff"
    ];
    const SHAPES = [
      { key: "rounded", label: "\u25A2 Rounded" },
      { key: "rectangle", label: "\u25AD Rect" },
      { key: "ellipse", label: "\u2B2D Ellipse" },
      { key: "diamond", label: "\u25C7 Diamond" }
    ];
    const EMOJIS = ["\u{1F31F}", "\u{1F4A1}", "\u{1F680}", "\u26A1", "\u{1F3AF}", "\u{1F525}", "\u{1F308}", "\u{1F48E}", "\u{1F3A8}", "\u{1F9E0}", "\u{1F4CC}", "\u2705"];
    const FONT_SIZES = [10, 12, 14, 16, 18, 20, 24];
    const FONT_WEIGHTS = ["normal", "bold"];
    const BORDER_STYLES = ["solid", "dashed", "dotted"];
    const selectedNode = computed(() => store.nodes.find((n) => n.id === store.selectedNodeId));
    const style = computed(() => {
      var _a;
      return (_a = selectedNode.value) == null ? void 0 : _a.data.style;
    });
    const isDark = computed(() => store.theme === "dark");
    return (_ctx, _push, _parent, _attrs) => {
      if (!selectedNode.value || !style.value) {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: [
            "fixed right-0 top-0 bottom-0 w-[240px] flex flex-col items-center justify-center p-6 text-[13px] text-center gap-2 border-l z-[90]",
            isDark.value ? "bg-slate-900 border-slate-700 text-slate-400" : "bg-slate-50 border-slate-200 text-slate-500"
          ]
        }, _attrs))} data-v-5a590f0f><div class="text-[32px]" data-v-5a590f0f>\u{1F5B1}\uFE0F</div><div data-v-5a590f0f>Select a node to<br data-v-5a590f0f>customize its style</div></div>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({
          class: [
            "fixed right-0 top-0 bottom-0 w-[240px] overflow-y-auto p-4 flex flex-col border-l z-[90]",
            isDark.value ? "bg-slate-900 border-slate-700 text-slate-100" : "bg-slate-50 border-slate-200 text-slate-800"
          ]
        }, _attrs))} data-v-5a590f0f><div class="font-bold text-[15px] mb-3 text-indigo-500" data-v-5a590f0f>Node Style</div><div class="flex gap-1.5 flex-wrap mb-3" data-v-5a590f0f><button class="${ssrRenderClass([isDark.value ? "bg-slate-800 border-slate-700" : "bg-slate-100 border-slate-200", "action-btn"])}" data-v-5a590f0f>+ Child</button><button class="${ssrRenderClass([isDark.value ? "bg-slate-800 border-slate-700" : "bg-slate-100 border-slate-200", "action-btn"])}" data-v-5a590f0f>+ Sibling</button><button class="${ssrRenderClass([isDark.value ? "bg-slate-800 border-slate-700" : "bg-slate-100 border-slate-200", "action-btn"])}" data-v-5a590f0f>\u29C9 Dup</button></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Shape</div><div class="grid grid-cols-2 gap-1" data-v-5a590f0f><!--[-->`);
        ssrRenderList(SHAPES, (s) => {
          _push(`<button class="${ssrRenderClass([[
            style.value.shape === s.key ? "bg-indigo-500 text-white border-indigo-500" : isDark.value ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-100 border-slate-200 text-slate-800"
          ], "shape-btn"])}" data-v-5a590f0f>${ssrInterpolate(s.label)}</button>`);
        });
        _push(`<!--]--></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Background</div><div class="flex flex-wrap gap-[5px]" data-v-5a590f0f><!--[-->`);
        ssrRenderList(COLORS, (c) => {
          _push(`<button class="color-btn" style="${ssrRenderStyle({ background: c, border: style.value.backgroundColor === c ? "2px solid #6366f1" : `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f></button>`);
        });
        _push(`<!--]--><input type="color"${ssrRenderAttr("value", style.value.backgroundColor)} class="color-input" data-v-5a590f0f></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Text Color</div><div class="flex flex-wrap gap-[5px]" data-v-5a590f0f><!--[-->`);
        ssrRenderList(["#ffffff", "#1e293b", "#f59e0b", "#10b981", "#ec4899", "#6366f1"], (c) => {
          _push(`<button class="color-btn" style="${ssrRenderStyle({ background: c, border: style.value.textColor === c ? "2px solid #6366f1" : `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f></button>`);
        });
        _push(`<!--]--><input type="color"${ssrRenderAttr("value", style.value.textColor)} class="color-input" data-v-5a590f0f></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Font Size</div><div class="flex flex-wrap gap-1" data-v-5a590f0f><!--[-->`);
        ssrRenderList(FONT_SIZES, (s) => {
          _push(`<button class="${ssrRenderClass([[
            style.value.fontSize === s ? "bg-indigo-500 text-white border-indigo-500" : isDark.value ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-100 border-slate-200 text-slate-800"
          ], "font-size-btn"])}" data-v-5a590f0f>${ssrInterpolate(s)}</button>`);
        });
        _push(`<!--]--></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Font Weight</div><div class="flex gap-1.5" data-v-5a590f0f><!--[-->`);
        ssrRenderList(FONT_WEIGHTS, (w) => {
          _push(`<button class="${ssrRenderClass([[
            style.value.fontWeight === w ? "bg-indigo-500 text-white border-indigo-500" : isDark.value ? "bg-slate-800 border-slate-700 text-slate-100" : "bg-slate-100 border-slate-200 text-slate-800"
          ], "font-weight-btn"])}" style="${ssrRenderStyle({ fontWeight: w })}" data-v-5a590f0f>${ssrInterpolate(w.charAt(0).toUpperCase() + w.slice(1))}</button>`);
        });
        _push(`<!--]--></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Border</div><div class="flex gap-1.5" data-v-5a590f0f><!--[-->`);
        ssrRenderList(BORDER_STYLES, (b) => {
          _push(`<button class="${ssrRenderClass([[
            style.value.borderStyle === b ? "bg-indigo-500 text-white" : isDark.value ? "bg-slate-800 text-slate-100" : "bg-slate-100 text-slate-800"
          ], "border-style-btn"])}" style="${ssrRenderStyle({ border: `2px ${b} ${style.value.borderStyle === b ? "#6366f1" : isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f>${ssrInterpolate(b)}</button>`);
        });
        _push(`<!--]--></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Border Color</div><div class="flex flex-wrap gap-[5px]" data-v-5a590f0f><!--[-->`);
        ssrRenderList(COLORS.slice(0, 8), (c) => {
          _push(`<button class="color-btn" style="${ssrRenderStyle({ background: c, border: style.value.borderColor === c ? "2px solid #f59e0b" : `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f></button>`);
        });
        _push(`<!--]--><input type="color"${ssrRenderAttr("value", style.value.borderColor)} class="color-input" data-v-5a590f0f></div><div class="${ssrRenderClass([isDark.value ? "text-slate-400" : "text-slate-500", "section-label"])}" data-v-5a590f0f>Emoji</div><div class="flex flex-wrap gap-1" data-v-5a590f0f><button class="${ssrRenderClass([[
          !style.value.emoji ? "bg-indigo-500 text-white" : isDark.value ? "bg-slate-800 text-slate-100" : "bg-slate-100 text-slate-800"
        ], "emoji-btn text-[11px]"])}" style="${ssrRenderStyle({ border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f> None </button><!--[-->`);
        ssrRenderList(EMOJIS, (emoji) => {
          _push(`<button class="${ssrRenderClass([[
            style.value.emoji === emoji ? "bg-indigo-500 text-white" : isDark.value ? "bg-slate-800" : "bg-slate-100"
          ], "emoji-btn text-[16px]"])}" style="${ssrRenderStyle({ border: `1px solid ${isDark.value ? "#334155" : "#e2e8f0"}` })}" data-v-5a590f0f>${ssrInterpolate(emoji)}</button>`);
        });
        _push(`<!--]--></div></div>`);
      }
    };
  }
});
const _sfc_setup$3 = _sfc_main$3.setup;
_sfc_main$3.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/Sidebar.vue");
  return _sfc_setup$3 ? _sfc_setup$3(props, ctx) : void 0;
};
const Sidebar = /* @__PURE__ */ _export_sfc(_sfc_main$3, [["__scopeId", "data-v-5a590f0f"]]);
const _sfc_main$2 = /* @__PURE__ */ defineComponent({
  __name: "SearchPanel",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useMindmapStore();
    const query = ref("");
    const open = ref(false);
    const results = computed(() => {
      const t = query.value.trim().toLowerCase();
      if (!t) return [];
      return store.nodes.filter((n) => n.data.label.toLowerCase().includes(t));
    });
    const isDark = computed(() => store.theme === "dark");
    const bg = computed(() => isDark.value ? "#1e293b" : "#ffffff");
    const text = computed(() => isDark.value ? "#f1f5f9" : "#1e293b");
    const border = computed(() => isDark.value ? "#334155" : "#e2e8f0");
    const subText = computed(() => isDark.value ? "#94a3b8" : "#64748b");
    return (_ctx, _push, _parent, _attrs) => {
      if (!open.value) {
        _push(`<button${ssrRenderAttrs(mergeProps({
          style: {
            position: "fixed",
            bottom: "80px",
            left: "50px",
            background: bg.value,
            border: `1px solid ${border.value}`,
            borderRadius: "8px",
            padding: "8px 12px",
            color: text.value,
            cursor: "pointer",
            fontSize: "13px",
            boxShadow: "0 4px 12px rgba(0,0,0,0.2)",
            zIndex: 50
          },
          title: "Search nodes (Ctrl+F)"
        }, _attrs))} data-v-13c596d5> \u{1F50D} Search </button>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({
          style: {
            position: "fixed",
            bottom: "80px",
            left: "16px",
            width: "260px",
            background: bg.value,
            border: `1px solid ${border.value}`,
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.3)",
            zIndex: 50,
            overflow: "hidden"
          }
        }, _attrs))} data-v-13c596d5><div style="${ssrRenderStyle({ padding: "8px 12px", display: "flex", gap: "8px", alignItems: "center", borderBottom: `1px solid ${border.value}` })}" data-v-13c596d5><span data-v-13c596d5>\u{1F50D}</span><input${ssrRenderAttr("value", query.value)} autofocus placeholder="Search nodes..." style="${ssrRenderStyle({
          flex: 1,
          background: "transparent",
          border: "none",
          outline: "none",
          color: text.value,
          fontSize: "14px"
        })}" data-v-13c596d5><button style="${ssrRenderStyle({ background: "none", border: "none", color: subText.value, cursor: "pointer", fontSize: "16px" })}" data-v-13c596d5>\u2715</button></div><div style="${ssrRenderStyle({ maxHeight: "240px", overflowY: "auto" })}" data-v-13c596d5>`);
        if (results.value.length === 0 && query.value.trim()) {
          _push(`<div style="${ssrRenderStyle({ padding: "12px 16px", color: subText.value, fontSize: "13px" })}" data-v-13c596d5> No matches found </div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<!--[-->`);
        ssrRenderList(results.value, (n) => {
          _push(`<button class="result-btn" style="${ssrRenderStyle({ color: text.value, borderBottom: `1px solid ${border.value}` })}" data-v-13c596d5><span style="${ssrRenderStyle({ marginRight: "8px" })}" data-v-13c596d5>${ssrInterpolate(n.data.style.emoji || "\u25CB")}</span> ${ssrInterpolate(n.data.label)}</button>`);
        });
        _push(`<!--]--></div></div>`);
      }
    };
  }
});
const _sfc_setup$2 = _sfc_main$2.setup;
_sfc_main$2.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/SearchPanel.vue");
  return _sfc_setup$2 ? _sfc_setup$2(props, ctx) : void 0;
};
const SearchPanel = /* @__PURE__ */ _export_sfc(_sfc_main$2, [["__scopeId", "data-v-13c596d5"]]);
const _sfc_main$1 = /* @__PURE__ */ defineComponent({
  __name: "AIPanel",
  __ssrInlineRender: true,
  setup(__props) {
    const store = useMindmapStore();
    const topic = ref("");
    const loading = ref(false);
    const open = ref(false);
    const error = ref("");
    const isDark = computed(() => store.theme === "dark");
    const bg = computed(() => isDark.value ? "#1e293b" : "#ffffff");
    const text = computed(() => isDark.value ? "#f1f5f9" : "#1e293b");
    const border = computed(() => isDark.value ? "#334155" : "#e2e8f0");
    const subText = computed(() => isDark.value ? "#94a3b8" : "#64748b");
    return (_ctx, _push, _parent, _attrs) => {
      if (!open.value) {
        _push(`<button${ssrRenderAttrs(mergeProps({
          style: {
            position: "fixed",
            bottom: "16px",
            left: "50px",
            background: "linear-gradient(135deg, #6366f1, #8b5cf6)",
            border: "none",
            borderRadius: "8px",
            padding: "10px 16px",
            color: "#fff",
            cursor: "pointer",
            fontSize: "13px",
            fontWeight: 600,
            boxShadow: "0 4px 16px rgba(99,102,241,0.4)",
            zIndex: 50,
            display: "flex",
            alignItems: "center",
            gap: "6px"
          },
          title: "Generate mindmap with AI"
        }, _attrs))} data-v-3e160b6b> \u2728 AI Generate </button>`);
      } else {
        _push(`<div${ssrRenderAttrs(mergeProps({
          style: {
            position: "fixed",
            bottom: "16px",
            left: "16px",
            width: "300px",
            background: bg.value,
            border: `1px solid ${border.value}`,
            borderRadius: "12px",
            boxShadow: "0 8px 32px rgba(0,0,0,0.4)",
            zIndex: 50,
            overflow: "hidden"
          }
        }, _attrs))} data-v-3e160b6b><div style="${ssrRenderStyle({
          padding: "12px 16px",
          borderBottom: `1px solid ${border.value}`,
          display: "flex",
          alignItems: "center",
          justifyContent: "space-between",
          background: "linear-gradient(135deg, #6366f1, #8b5cf6)"
        })}" data-v-3e160b6b><div style="${ssrRenderStyle({ color: "#fff", fontWeight: 700, fontSize: "14px" })}" data-v-3e160b6b>\u2728 AI Mindmap Generator</div><button style="${ssrRenderStyle({ background: "none", border: "none", color: "#fff", cursor: "pointer", fontSize: "16px" })}" data-v-3e160b6b>\u2715</button></div><div style="${ssrRenderStyle({ padding: "16px" })}" data-v-3e160b6b><div style="${ssrRenderStyle({ fontSize: "12px", color: subText.value, marginBottom: "10px" })}" data-v-3e160b6b> Enter a topic and AI will generate a mindmap structure for you. </div><input${ssrRenderAttr("value", topic.value)} autofocus placeholder="e.g. &quot;Startup ideas&quot;, &quot;Machine Learning&quot;" style="${ssrRenderStyle({
          width: "100%",
          padding: "8px 12px",
          borderRadius: "8px",
          border: `1px solid ${border.value}`,
          background: isDark.value ? "#0f172a" : "#f8fafc",
          color: text.value,
          fontSize: "13px",
          outline: "none",
          boxSizing: "border-box"
        })}" data-v-3e160b6b>`);
        if (error.value) {
          _push(`<div style="${ssrRenderStyle({ color: "#f87171", fontSize: "12px", marginTop: "6px" })}" data-v-3e160b6b>${ssrInterpolate(error.value)}</div>`);
        } else {
          _push(`<!---->`);
        }
        _push(`<div style="${ssrRenderStyle({ display: "flex", gap: "8px", marginTop: "10px" })}" data-v-3e160b6b><button${ssrIncludeBooleanAttr(loading.value || !topic.value.trim()) ? " disabled" : ""} style="${ssrRenderStyle({
          flex: 1,
          padding: "8px 0",
          background: loading.value || !topic.value.trim() ? "#334155" : "linear-gradient(135deg, #6366f1, #8b5cf6)",
          border: "none",
          borderRadius: "8px",
          color: "#fff",
          cursor: loading.value || !topic.value.trim() ? "not-allowed" : "pointer",
          fontSize: "13px",
          fontWeight: 600
        })}" data-v-3e160b6b>${ssrInterpolate(loading.value ? "\u23F3 Generating..." : "\u2728 Generate")}</button></div><div style="${ssrRenderStyle({ marginTop: "12px", fontSize: "11px", color: subText.value })}" data-v-3e160b6b><div style="${ssrRenderStyle({ fontWeight: 600, marginBottom: "4px" })}" data-v-3e160b6b>Try these topics:</div><!--[-->`);
        ssrRenderList(["Startup ideas", "Machine Learning", "Personal goals", "Project planning"], (t) => {
          _push(`<button class="topic-btn" style="${ssrRenderStyle({
            background: isDark.value ? "#0f172a" : "#f1f5f9",
            border: `1px solid ${border.value}`,
            color: subText.value
          })}" data-v-3e160b6b>${ssrInterpolate(t)}</button>`);
        });
        _push(`<!--]--></div></div></div>`);
      }
    };
  }
});
const _sfc_setup$1 = _sfc_main$1.setup;
_sfc_main$1.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("components/mindmap/AIPanel.vue");
  return _sfc_setup$1 ? _sfc_setup$1(props, ctx) : void 0;
};
const AIPanel = /* @__PURE__ */ _export_sfc(_sfc_main$1, [["__scopeId", "data-v-3e160b6b"]]);
function useMindmapKeyboard() {
  useMindmapStore();
}
const _sfc_main = /* @__PURE__ */ defineComponent({
  __name: "index",
  __ssrInlineRender: true,
  setup(__props) {
    useMindmapKeyboard();
    const canvasContainerRef = ref(null);
    return (_ctx, _push, _parent, _attrs) => {
      _push(`<div${ssrRenderAttrs(mergeProps({ class: "w-full h-screen relative overflow-hidden" }, _attrs))}>`);
      _push(ssrRenderComponent(_sfc_main$5, { containerRef: canvasContainerRef.value }, null, _parent));
      _push(ssrRenderComponent(Toolbar, { canvasEl: canvasContainerRef.value }, null, _parent));
      _push(ssrRenderComponent(Sidebar, null, null, _parent));
      _push(ssrRenderComponent(SearchPanel, null, null, _parent));
      _push(ssrRenderComponent(AIPanel, null, null, _parent));
      _push(`</div>`);
    };
  }
});
const _sfc_setup = _sfc_main.setup;
_sfc_main.setup = (props, ctx) => {
  const ssrContext = useSSRContext();
  (ssrContext.modules || (ssrContext.modules = /* @__PURE__ */ new Set())).add("pages/index.vue");
  return _sfc_setup ? _sfc_setup(props, ctx) : void 0;
};

export { _sfc_main as default };
//# sourceMappingURL=index-waAoT_ZP.mjs.map
