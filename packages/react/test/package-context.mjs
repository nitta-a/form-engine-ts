import assert from "node:assert/strict";
import { createRequire } from "node:module";
import { createElement } from "react";
import { renderToStaticMarkup } from "react-dom/server";

const require = createRequire(import.meta.url);
const schema = {
  id: "package-context",
  version: 1,
  title: "お問い合わせ",
  fields: [{ id: "name", type: "text", title: "お名前", required: true }]
};
const translator = { translate: (key) => key };

function checkPair(format, provider, renderer) {
  const label = `${format}: ${provider.entry} provider + ${renderer.entry} renderer`;
  const form = createElement(
    provider.FormProvider,
    { schema, locale: "ja", translator },
    createElement(renderer.FormRenderer)
  );
  // No schema on the renderer: it must read the provider's context from the built package.
  let html;
  assert.doesNotThrow(() => {
    html = renderToStaticMarkup(form);
  }, label);
  assert.match(html, /お名前/, label);
  assert.match(html, /<input\b/, label);
}

export async function checkReactPackageContext() {
  const [esmRoot, esmContext, esmRenderer] = await Promise.all([
    import("@form-engine-ts/react"),
    import("@form-engine-ts/react/context"),
    import("@form-engine-ts/react/renderer")
  ]);
  const cjsRoot = require("@form-engine-ts/react");
  const cjsContext = require("@form-engine-ts/react/context");
  const cjsRenderer = require("@form-engine-ts/react/renderer");

  for (const [format, root, context, renderer] of [
    ["ESM", esmRoot, esmContext, esmRenderer],
    ["CommonJS", cjsRoot, cjsContext, cjsRenderer]
  ]) {
    const providers = [
      { entry: "root", FormProvider: root.FormProvider },
      { entry: "/context", FormProvider: context.FormProvider }
    ];
    const renderers = [
      { entry: "root", FormRenderer: root.FormRenderer },
      { entry: "/renderer", FormRenderer: renderer.FormRenderer }
    ];
    for (const provider of providers) {
      for (const component of renderers) {
        checkPair(format, provider, component);
      }
    }
  }
}
