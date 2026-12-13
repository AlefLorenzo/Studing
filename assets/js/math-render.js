(function () {
  "use strict";

  function escapeHtml(value) {
    return String(value == null ? "" : value)
      .replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;").replace(/'/g, "&#039;");
  }

  function matchingClose(source, start) {
    const pairs = { "(": ")", "[": "]", "{": "}" };
    const stack = [];
    for (let i = start; i < source.length; i++) {
      const char = source[i];
      if (pairs[char]) stack.push(pairs[char]);
      else if (char === ")" || char === "]" || char === "}") {
        if (stack.pop() !== char) return -1;
        if (!stack.length) return i;
      }
    }
    return -1;
  }

  function splitTopLevel(source, separator) {
    const pieces = [];
    const stack = [];
    let start = 0;
    const pairs = { "(": ")", "[": "]", "{": "}" };
    for (let i = 0; i < source.length; i++) {
      const char = source[i];
      if (pairs[char]) stack.push(pairs[char]);
      else if (char === ")" || char === "]" || char === "}") {
        if (stack.length && stack[stack.length - 1] === char) stack.pop();
      } else if (!stack.length && char === separator) {
        pieces.push(source.slice(start, i));
        start = i + 1;
      }
    }
    pieces.push(source.slice(start));
    return pieces;
  }

  function renderGrouped(source) {
    let html = "";
    let plain = "";
    const flush = () => {
      if (plain) {
        html += escapeHtml(plain);
        plain = "";
      }
    };

    for (let i = 0; i < source.length; i++) {
      const char = source[i];
      if (char === "(" || char === "[" || char === "{") {
        const end = matchingClose(source, i);
        if (end > i) {
          flush();
          html += '<span class="math-group"><span class="math-delimiter">' + escapeHtml(char) +
            '</span>' + renderLevel(source.slice(i + 1, end)) +
            '<span class="math-delimiter">' + escapeHtml(source[end]) + '</span></span>';
          i = end;
          continue;
        }
      }
      if (char === "_" || char === "^") {
        flush();
        const tag = char === "_" ? "sub" : "sup";
        let value = "";
        if (source[i + 1] === "{") {
          const end = matchingClose(source, i + 1);
          if (end > i + 1) { value = source.slice(i + 2, end); i = end; }
        } else if (i + 1 < source.length) {
          value = source[i + 1];
          i++;
        }
        if (value) html += "<" + tag + ">" + renderLevel(value) + "</" + tag + ">";
        else plain += char;
        continue;
      }
      plain += char;
    }
    flush();
    return html;
  }

  function renderFraction(source) {
    const parts = splitTopLevel(source, "/");
    if (parts.length < 2) return renderGrouped(source);
    const numerator = parts.shift().trim();
    const denominator = parts.join("/").trim();
    if (!numerator || !denominator) return renderGrouped(source);
    return '<span class="math-fraction"><span class="math-numerator">' +
      renderLevel(numerator) + '</span><span class="math-denominator">' +
      renderLevel(denominator) + '</span></span>';
  }

  function renderLevel(source) {
    const tokens = [];
    const stack = [];
    const pairs = { "(": ")", "[": "]", "{": "}" };
    let start = 0;
    const operators = new Set(["=", "+", "−", "-", "±", "·", "×", "÷"]);
    for (let i = 0; i < source.length; i++) {
      const char = source[i];
      if (pairs[char]) stack.push(pairs[char]);
      else if (char === ")" || char === "]" || char === "}") {
        if (stack.length && stack[stack.length - 1] === char) stack.pop();
      } else if (!stack.length && operators.has(char)) {
        tokens.push({ type: "term", value: source.slice(start, i) });
        tokens.push({ type: "operator", value: char });
        start = i + 1;
      }
    }
    tokens.push({ type: "term", value: source.slice(start) });

    return tokens.map(token => token.type === "operator"
      ? '<span class="math-operator">' + escapeHtml(token.value) + '</span>'
      : renderFraction(token.value)
    ).join("");
  }

  function render(expression) {
    const source = String(expression == null ? "" : expression).trim();
    if (!source) return "";
    const rows = splitTopLevel(source, ";");
    const content = rows.map(row => '<span class="math-line">' + renderLevel(row.trim()) + '</span>').join("");
    return '<span class="math-display" role="math" aria-label="' + escapeHtml(source) + '">' + content + '</span>';
  }

  window.UNEB_MATH_RENDERER = { render };
})();