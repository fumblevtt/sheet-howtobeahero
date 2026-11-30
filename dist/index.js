var Ks = Object.defineProperty;
var Ls = (r) => r;
function Gs(r, t) {
  this[r] = Ls.bind(null, t);
}
var js = (r, t) => {
  for (var e in t)
    Ks(r, e, {
      get: t[e],
      enumerable: !0,
      configurable: !0,
      set: Gs.bind(t, e),
    });
};
var Wn = {};
js(Wn, {
  Any: () => It,
  Argument: () => Mo,
  Array: () => qt,
  AsyncIterator: () => Xt,
  Awaited: () => Qt,
  BigInt: () => Yt,
  Boolean: () => Ye,
  Capitalize: () => ji,
  Composite: () => si,
  Const: () => ai,
  Constructor: () => zt,
  ConstructorParameters: () => ui,
  Date: () => rn,
  Enum: () => pi,
  Exclude: () => ne,
  Extends: () => ee,
  Extract: () => oe,
  Function: () => Yr,
  Index: () => bt,
  InstanceType: () => Ui,
  Instantiate: () => Si,
  Integer: () => Ci,
  Intersect: () => rr,
  Iterator: () => Jt,
  KeyOf: () => re,
  Literal: () => O,
  Lowercase: () => $i,
  Mapped: () => ri,
  Module: () => Ji,
  Never: () => c,
  Not: () => Qi,
  Null: () => tn,
  Number: () => Rr,
  Object: () => R,
  Omit: () => yt,
  Optional: () => v,
  Parameters: () => vi,
  Partial: () => ie,
  Pick: () => gt,
  Promise: () => ve,
  Readonly: () => mr,
  ReadonlyOptional: () => pn,
  Record: () => fn,
  Recursive: () => rs,
  Ref: () => Qr,
  RegExp: () => ts,
  Required: () => se,
  Rest: () => es,
  ReturnType: () => ns,
  String: () => Vr,
  Symbol: () => en,
  TemplateLiteral: () => Je,
  Transform: () => ss,
  Tuple: () => wr,
  Uint8Array: () => on,
  Uncapitalize: () => Ei,
  Undefined: () => nn,
  Union: () => F,
  Unknown: () => xt,
  Unsafe: () => as,
  Uppercase: () => Mi,
  Void: () => us,
});
import { createContext as $s, createElement as Ge, use as Es } from "react";
var gn = $s((r) => r),
  Mt = () => Es(gn);
function io(r) {
  let t = (o) => (i) => o((p) => i(r.parse(p))),
    e = ({ data: o, onChange: i, roll: p, readOnly: f, localize: M }) =>
      Ge(
        gn,
        { value: M },
        Ge(r.Sheet, {
          data: r.parse(o),
          onChange: t(i),
          roll: p,
          readOnly: f,
          localize: M,
        }),
      ),
    { ChatRoll: n } = r;
  return {
    parse: r.parse,
    createData: r.createData,
    getName: (o) => r.getName(r.parse(o)),
    Sheet: e,
    ...(n
      ? {
          ChatRoll: ({ sheet: o, ...i }) =>
            Ge(
              gn,
              { value: i.localize },
              Ge(n, {
                ...i,
                ...(o && {
                  sheet: {
                    data: r.parse(o.data),
                    onChange: t(o.onChange),
                    roll: o.roll,
                  },
                }),
              }),
            ),
        }
      : {}),
  };
}
import { useState as Nd } from "react";
function so(r) {
  return S(r) && !D(r) && !ut(r) && Symbol.asyncIterator in r;
}
function D(r) {
  return Array.isArray(r);
}
function je(r) {
  return typeof r === "bigint";
}
function at(r) {
  return typeof r === "boolean";
}
function kt(r) {
  return r instanceof globalThis.Date;
}
function ao(r) {
  return typeof r === "function";
}
function uo(r) {
  return S(r) && !D(r) && !ut(r) && Symbol.iterator in r;
}
function po(r) {
  return r === null;
}
function dr(r) {
  return typeof r === "number";
}
function S(r) {
  return typeof r === "object" && r !== null;
}
function $e(r) {
  return r instanceof globalThis.RegExp;
}
function A(r) {
  return typeof r === "string";
}
function fo(r) {
  return typeof r === "symbol";
}
function ut(r) {
  return r instanceof globalThis.Uint8Array;
}
function U(r) {
  return r === void 0;
}
function Ms(r) {
  return r.map((t) => Ee(t));
}
function ks(r) {
  return new Date(r.getTime());
}
function Vs(r) {
  return new Uint8Array(r);
}
function Bs(r) {
  return new RegExp(r.source, r.flags);
}
function Ds(r) {
  let t = {};
  for (let e of Object.getOwnPropertyNames(r)) t[e] = Ee(r[e]);
  for (let e of Object.getOwnPropertySymbols(r)) t[e] = Ee(r[e]);
  return t;
}
function Ee(r) {
  return D(r)
    ? Ms(r)
    : kt(r)
      ? ks(r)
      : ut(r)
        ? Vs(r)
        : $e(r)
          ? Bs(r)
          : S(r)
            ? Ds(r)
            : r;
}
function C(r) {
  return Ee(r);
}
function Vt(r, t) {
  return t === void 0 ? C(r) : C({ ...t, ...r });
}
function mo(r) {
  return or(r) && globalThis.Symbol.asyncIterator in r;
}
function co(r) {
  return or(r) && globalThis.Symbol.iterator in r;
}
function lo(r) {
  return r instanceof globalThis.Promise;
}
function Bt(r) {
  return r instanceof Date && globalThis.Number.isFinite(r.getTime());
}
function Io(r) {
  return r instanceof globalThis.Map;
}
function bo(r) {
  return r instanceof globalThis.Set;
}
function xo(r) {
  return globalThis.ArrayBuffer.isView(r);
}
function Me(r) {
  return r instanceof globalThis.Uint8Array;
}
function l(r, t) {
  return t in r;
}
function or(r) {
  return r !== null && typeof r === "object";
}
function Tr(r) {
  return globalThis.Array.isArray(r) && !globalThis.ArrayBuffer.isView(r);
}
function Ft(r) {
  return r === void 0;
}
function Tt(r) {
  return r === null;
}
function fe(r) {
  return typeof r === "boolean";
}
function lr(r) {
  return typeof r === "number";
}
function ho(r) {
  return globalThis.Number.isInteger(r);
}
function me(r) {
  return typeof r === "bigint";
}
function zr(r) {
  return typeof r === "string";
}
function ke(r) {
  return typeof r === "function";
}
function ce(r) {
  return typeof r === "symbol";
}
function yo(r) {
  return me(r) || fe(r) || Tt(r) || lr(r) || zr(r) || ce(r) || Ft(r);
}
var Zr;
(function (r) {
  ((r.InstanceMode = "default"),
    (r.ExactOptionalPropertyTypes = !1),
    (r.AllowArrayObject = !1),
    (r.AllowNaN = !1),
    (r.AllowNullVoid = !1));
  function t(p, f) {
    return r.ExactOptionalPropertyTypes ? f in p : p[f] !== void 0;
  }
  r.IsExactOptionalProperty = t;
  function e(p) {
    let f = or(p);
    return r.AllowArrayObject ? f : f && !Tr(p);
  }
  r.IsObjectLike = e;
  function n(p) {
    return e(p) && !(p instanceof Date) && !(p instanceof Uint8Array);
  }
  r.IsRecordLike = n;
  function o(p) {
    return r.AllowNaN ? lr(p) : Number.isFinite(p);
  }
  r.IsNumberLike = o;
  function i(p) {
    let f = Ft(p);
    return r.AllowNullVoid ? f || p === null : f;
  }
  r.IsVoidLike = i;
})(Zr || (Zr = {}));
function _s(r) {
  return globalThis.Object.freeze(r).map((t) => de(t));
}
function qs(r) {
  return r;
}
function Xs(r) {
  return r;
}
function zs(r) {
  return r;
}
function Zs(r) {
  let t = {};
  for (let e of Object.getOwnPropertyNames(r)) t[e] = de(r[e]);
  for (let e of Object.getOwnPropertySymbols(r)) t[e] = de(r[e]);
  return globalThis.Object.freeze(t);
}
function de(r) {
  return D(r)
    ? _s(r)
    : kt(r)
      ? qs(r)
      : ut(r)
        ? Xs(r)
        : $e(r)
          ? zs(r)
          : S(r)
            ? Zs(r)
            : r;
}
function s(r, t) {
  let e = t !== void 0 ? { ...t, ...r } : r;
  switch (Zr.InstanceMode) {
    case "freeze":
      return de(e);
    case "clone":
      return C(e);
    default:
      return e;
  }
}
class K extends Error {
  constructor(r) {
    super(r);
  }
}
var _ = Symbol.for("TypeBox.Transform"),
  Hr = Symbol.for("TypeBox.Readonly"),
  H = Symbol.for("TypeBox.Optional"),
  Wr = Symbol.for("TypeBox.Hint"),
  u = Symbol.for("TypeBox.Kind");
function Dt(r) {
  return S(r) && r[Hr] === "Readonly";
}
function ur(r) {
  return S(r) && r[H] === "Optional";
}
function On(r) {
  return I(r, "Any");
}
function Fn(r) {
  return I(r, "Argument");
}
function Cr(r) {
  return I(r, "Array");
}
function Rt(r) {
  return I(r, "AsyncIterator");
}
function wt(r) {
  return I(r, "BigInt");
}
function tt(r) {
  return I(r, "Boolean");
}
function Kr(r) {
  return I(r, "Computed");
}
function Lr(r) {
  return I(r, "Constructor");
}
function Hs(r) {
  return I(r, "Date");
}
function Gr(r) {
  return I(r, "Function");
}
function jr(r) {
  return I(r, "Integer");
}
function G(r) {
  return I(r, "Intersect");
}
function Nt(r) {
  return I(r, "Iterator");
}
function I(r, t) {
  return S(r) && u in r && r[u] === t;
}
function Ve(r) {
  return at(r) || dr(r) || A(r);
}
function Ir(r) {
  return I(r, "Literal");
}
function br(r) {
  return I(r, "MappedKey");
}
function L(r) {
  return I(r, "MappedResult");
}
function pt(r) {
  return I(r, "Never");
}
function Ws(r) {
  return I(r, "Not");
}
function le(r) {
  return I(r, "Null");
}
function $r(r) {
  return I(r, "Number");
}
function B(r) {
  return I(r, "Object");
}
function At(r) {
  return I(r, "Promise");
}
function Ut(r) {
  return I(r, "Record");
}
function k(r) {
  return I(r, "Ref");
}
function Tn(r) {
  return I(r, "RegExp");
}
function et(r) {
  return I(r, "String");
}
function Ie(r) {
  return I(r, "Symbol");
}
function xr(r) {
  return I(r, "TemplateLiteral");
}
function Ys(r) {
  return I(r, "This");
}
function ft(r) {
  return S(r) && _ in r;
}
function hr(r) {
  return I(r, "Tuple");
}
function be(r) {
  return I(r, "Undefined");
}
function x(r) {
  return I(r, "Union");
}
function Js(r) {
  return I(r, "Uint8Array");
}
function Qs(r) {
  return I(r, "Unknown");
}
function vs(r) {
  return I(r, "Unsafe");
}
function ra(r) {
  return I(r, "Void");
}
function ta(r) {
  return S(r) && u in r && A(r[u]);
}
function ir(r) {
  return (
    On(r) ||
    Fn(r) ||
    Cr(r) ||
    tt(r) ||
    wt(r) ||
    Rt(r) ||
    Kr(r) ||
    Lr(r) ||
    Hs(r) ||
    Gr(r) ||
    jr(r) ||
    G(r) ||
    Nt(r) ||
    Ir(r) ||
    br(r) ||
    L(r) ||
    pt(r) ||
    Ws(r) ||
    le(r) ||
    $r(r) ||
    B(r) ||
    At(r) ||
    Ut(r) ||
    k(r) ||
    Tn(r) ||
    et(r) ||
    Ie(r) ||
    xr(r) ||
    Ys(r) ||
    hr(r) ||
    be(r) ||
    x(r) ||
    Js(r) ||
    Qs(r) ||
    vs(r) ||
    ra(r) ||
    ta(r)
  );
}
var ea = [
  "Argument",
  "Any",
  "Array",
  "AsyncIterator",
  "BigInt",
  "Boolean",
  "Computed",
  "Constructor",
  "Date",
  "Enum",
  "Function",
  "Integer",
  "Intersect",
  "Iterator",
  "Literal",
  "MappedKey",
  "MappedResult",
  "Not",
  "Null",
  "Number",
  "Object",
  "Promise",
  "Record",
  "Ref",
  "RegExp",
  "String",
  "Symbol",
  "TemplateLiteral",
  "This",
  "Tuple",
  "Undefined",
  "Union",
  "Uint8Array",
  "Unknown",
  "Void",
];
function go(r) {
  try {
    return (new RegExp(r), !0);
  } catch {
    return !1;
  }
}
function Rn(r) {
  if (!A(r)) return !1;
  for (let t = 0; t < r.length; t++) {
    let e = r.charCodeAt(t);
    if ((e >= 7 && e <= 13) || e === 27 || e === 127) return !1;
  }
  return !0;
}
function Oo(r) {
  return wn(r) || W(r);
}
function xe(r) {
  return U(r) || je(r);
}
function N(r) {
  return U(r) || dr(r);
}
function wn(r) {
  return U(r) || at(r);
}
function T(r) {
  return U(r) || A(r);
}
function na(r) {
  return U(r) || (A(r) && Rn(r) && go(r));
}
function oa(r) {
  return U(r) || (A(r) && Rn(r));
}
function Fo(r) {
  return U(r) || W(r);
}
function Be(r) {
  return S(r) && r[H] === "Optional";
}
function Er(r) {
  return b(r, "Any") && T(r.$id);
}
function ia(r) {
  return b(r, "Argument") && dr(r.index);
}
function Pt(r) {
  return (
    b(r, "Array") &&
    r.type === "array" &&
    T(r.$id) &&
    W(r.items) &&
    N(r.minItems) &&
    N(r.maxItems) &&
    wn(r.uniqueItems) &&
    Fo(r.contains) &&
    N(r.minContains) &&
    N(r.maxContains)
  );
}
function Nn(r) {
  return (
    b(r, "AsyncIterator") &&
    r.type === "AsyncIterator" &&
    T(r.$id) &&
    W(r.items)
  );
}
function De(r) {
  return (
    b(r, "BigInt") &&
    r.type === "bigint" &&
    T(r.$id) &&
    xe(r.exclusiveMaximum) &&
    xe(r.exclusiveMinimum) &&
    xe(r.maximum) &&
    xe(r.minimum) &&
    xe(r.multipleOf)
  );
}
function St(r) {
  return b(r, "Boolean") && r.type === "boolean" && T(r.$id);
}
function sa(r) {
  return (
    b(r, "Computed") &&
    A(r.target) &&
    D(r.parameters) &&
    r.parameters.every((t) => W(t))
  );
}
function _e(r) {
  return (
    b(r, "Constructor") &&
    r.type === "Constructor" &&
    T(r.$id) &&
    D(r.parameters) &&
    r.parameters.every((t) => W(t)) &&
    W(r.returns)
  );
}
function qe(r) {
  return (
    b(r, "Date") &&
    r.type === "Date" &&
    T(r.$id) &&
    N(r.exclusiveMaximumTimestamp) &&
    N(r.exclusiveMinimumTimestamp) &&
    N(r.maximumTimestamp) &&
    N(r.minimumTimestamp) &&
    N(r.multipleOfTimestamp)
  );
}
function Xe(r) {
  return (
    b(r, "Function") &&
    r.type === "Function" &&
    T(r.$id) &&
    D(r.parameters) &&
    r.parameters.every((t) => W(t)) &&
    W(r.returns)
  );
}
function ot(r) {
  return (
    b(r, "Integer") &&
    r.type === "integer" &&
    T(r.$id) &&
    N(r.exclusiveMaximum) &&
    N(r.exclusiveMinimum) &&
    N(r.maximum) &&
    N(r.minimum) &&
    N(r.multipleOf)
  );
}
function To(r) {
  return S(r) && Object.entries(r).every(([t, e]) => Rn(t) && W(e));
}
function Ct(r) {
  return (
    b(r, "Intersect") &&
    (A(r.type) && r.type !== "object" ? !1 : !0) &&
    D(r.allOf) &&
    r.allOf.every((t) => W(t) && !ca(t)) &&
    T(r.type) &&
    (wn(r.unevaluatedProperties) || Fo(r.unevaluatedProperties)) &&
    T(r.$id)
  );
}
function An(r) {
  return b(r, "Iterator") && r.type === "Iterator" && T(r.$id) && W(r.items);
}
function b(r, t) {
  return S(r) && u in r && r[u] === t;
}
function Ro(r) {
  return mt(r) && A(r.const);
}
function wo(r) {
  return mt(r) && dr(r.const);
}
function No(r) {
  return mt(r) && at(r.const);
}
function mt(r) {
  return b(r, "Literal") && T(r.$id) && aa(r.const);
}
function aa(r) {
  return at(r) || dr(r) || A(r);
}
function ua(r) {
  return b(r, "MappedKey") && D(r.keys) && r.keys.every((t) => dr(t) || A(t));
}
function pa(r) {
  return b(r, "MappedResult") && To(r.properties);
}
function ct(r) {
  return (
    b(r, "Never") && S(r.not) && Object.getOwnPropertyNames(r.not).length === 0
  );
}
function _t(r) {
  return b(r, "Not") && W(r.not);
}
function Un(r) {
  return b(r, "Null") && r.type === "null" && T(r.$id);
}
function pr(r) {
  return (
    b(r, "Number") &&
    r.type === "number" &&
    T(r.$id) &&
    N(r.exclusiveMaximum) &&
    N(r.exclusiveMinimum) &&
    N(r.maximum) &&
    N(r.minimum) &&
    N(r.multipleOf)
  );
}
function j(r) {
  return (
    b(r, "Object") &&
    r.type === "object" &&
    T(r.$id) &&
    To(r.properties) &&
    Oo(r.additionalProperties) &&
    N(r.minProperties) &&
    N(r.maxProperties)
  );
}
function Pn(r) {
  return b(r, "Promise") && r.type === "Promise" && T(r.$id) && W(r.item);
}
function Y(r) {
  return (
    b(r, "Record") &&
    r.type === "object" &&
    T(r.$id) &&
    Oo(r.additionalProperties) &&
    S(r.patternProperties) &&
    ((t) => {
      let e = Object.getOwnPropertyNames(t.patternProperties);
      return (
        e.length === 1 &&
        go(e[0]) &&
        S(t.patternProperties) &&
        W(t.patternProperties[e[0]])
      );
    })(r)
  );
}
function fa(r) {
  return b(r, "Ref") && T(r.$id) && A(r.$ref);
}
function he(r) {
  return (
    b(r, "RegExp") &&
    T(r.$id) &&
    A(r.source) &&
    A(r.flags) &&
    N(r.maxLength) &&
    N(r.minLength)
  );
}
function Mr(r) {
  return (
    b(r, "String") &&
    r.type === "string" &&
    T(r.$id) &&
    N(r.minLength) &&
    N(r.maxLength) &&
    na(r.pattern) &&
    oa(r.format)
  );
}
function ye(r) {
  return b(r, "Symbol") && r.type === "symbol" && T(r.$id);
}
function ge(r) {
  return (
    b(r, "TemplateLiteral") &&
    r.type === "string" &&
    A(r.pattern) &&
    r.pattern[0] === "^" &&
    r.pattern[r.pattern.length - 1] === "$"
  );
}
function ma(r) {
  return b(r, "This") && T(r.$id) && A(r.$ref);
}
function ca(r) {
  return S(r) && _ in r;
}
function ze(r) {
  return (
    b(r, "Tuple") &&
    r.type === "array" &&
    T(r.$id) &&
    dr(r.minItems) &&
    dr(r.maxItems) &&
    r.minItems === r.maxItems &&
    ((U(r.items) && U(r.additionalItems) && r.minItems === 0) ||
      (D(r.items) && r.items.every((t) => W(t))))
  );
}
function Kt(r) {
  return b(r, "Undefined") && r.type === "undefined" && T(r.$id);
}
function it(r) {
  return (
    b(r, "Union") &&
    T(r.$id) &&
    S(r) &&
    D(r.anyOf) &&
    r.anyOf.every((t) => W(t))
  );
}
function Oe(r) {
  return (
    b(r, "Uint8Array") &&
    r.type === "Uint8Array" &&
    T(r.$id) &&
    N(r.minByteLength) &&
    N(r.maxByteLength)
  );
}
function kr(r) {
  return b(r, "Unknown") && T(r.$id);
}
function da(r) {
  return b(r, "Unsafe");
}
function Ze(r) {
  return b(r, "Void") && r.type === "void" && T(r.$id);
}
function la(r) {
  return S(r) && u in r && A(r[u]) && !ea.includes(r[u]);
}
function W(r) {
  return (
    S(r) &&
    (Er(r) ||
      ia(r) ||
      Pt(r) ||
      St(r) ||
      De(r) ||
      Nn(r) ||
      sa(r) ||
      _e(r) ||
      qe(r) ||
      Xe(r) ||
      ot(r) ||
      Ct(r) ||
      An(r) ||
      mt(r) ||
      ua(r) ||
      pa(r) ||
      ct(r) ||
      _t(r) ||
      Un(r) ||
      pr(r) ||
      j(r) ||
      Pn(r) ||
      Y(r) ||
      fa(r) ||
      he(r) ||
      Mr(r) ||
      ye(r) ||
      ge(r) ||
      ma(r) ||
      ze(r) ||
      Kt(r) ||
      it(r) ||
      Oe(r) ||
      kr(r) ||
      da(r) ||
      Ze(r) ||
      la(r))
  );
}
var Uo = "(true|false)",
  He = "(0|[1-9][0-9]*)",
  Po = "(.*)";
var dt = "^(0|[1-9][0-9]*)$",
  lt = "^(.*)$",
  So = "^(?!.*)$";
var Co = new Map();
function Ia(r) {
  return Co.has(r);
}
function ba(r) {
  return Co.get(r);
}
var Lo = new Map();
function Sn(r) {
  return Lo.has(r);
}
function xa(r) {
  return Lo.get(r);
}
function Go(r, t) {
  return r.includes(t);
}
function jo(r) {
  return [...new Set(r)];
}
function ha(r, t) {
  return r.filter((e) => t.includes(e));
}
function ya(r, t) {
  return r.reduce((e, n) => ha(e, n), t);
}
function $o(r) {
  return r.length === 1 ? r[0] : r.length > 1 ? ya(r.slice(1), r[0]) : [];
}
function Eo(r) {
  let t = [];
  for (let e of r) t.push(...e);
  return t;
}
function It(r) {
  return s({ [u]: "Any" }, r);
}
function qt(r, t) {
  return s({ [u]: "Array", type: "array", items: r }, t);
}
function Mo(r) {
  return s({ [u]: "Argument", index: r });
}
function Xt(r, t) {
  return s({ [u]: "AsyncIterator", type: "AsyncIterator", items: r }, t);
}
function P(r, t, e) {
  return s({ [u]: "Computed", target: r, parameters: t }, e);
}
function ga(r, t) {
  let { [t]: e, ...n } = r;
  return n;
}
function E(r, t) {
  return t.reduce((e, n) => ga(e, n), r);
}
function c(r) {
  return s({ [u]: "Never", not: {} }, r);
}
function y(r) {
  return s({ [u]: "MappedResult", properties: r });
}
function zt(r, t, e) {
  return s(
    { [u]: "Constructor", type: "Constructor", parameters: r, returns: t },
    e,
  );
}
function Yr(r, t, e) {
  return s({ [u]: "Function", type: "Function", parameters: r, returns: t }, e);
}
function Fe(r, t) {
  return s({ [u]: "Union", anyOf: r }, t);
}
function Oa(r) {
  return r.some((t) => ur(t));
}
function ko(r) {
  return r.map((t) => (ur(t) ? Fa(t) : t));
}
function Fa(r) {
  return E(r, [H]);
}
function Ta(r, t) {
  return Oa(r) ? v(Fe(ko(r), t)) : Fe(ko(r), t);
}
function Jr(r, t) {
  return r.length === 1 ? s(r[0], t) : r.length === 0 ? c(t) : Ta(r, t);
}
function F(r, t) {
  return r.length === 0 ? c(t) : r.length === 1 ? s(r[0], t) : Fe(r, t);
}
class Kn extends K {}
function Ra(r) {
  return r
    .replace(/\\\$/g, "$")
    .replace(/\\\*/g, "*")
    .replace(/\\\^/g, "^")
    .replace(/\\\|/g, "|")
    .replace(/\\\(/g, "(")
    .replace(/\\\)/g, ")");
}
function Ln(r, t, e) {
  return r[t] === e && r.charCodeAt(t - 1) !== 92;
}
function st(r, t) {
  return Ln(r, t, "(");
}
function Te(r, t) {
  return Ln(r, t, ")");
}
function Vo(r, t) {
  return Ln(r, t, "|");
}
function wa(r) {
  if (!(st(r, 0) && Te(r, r.length - 1))) return !1;
  let t = 0;
  for (let e = 0; e < r.length; e++) {
    if (st(r, e)) t += 1;
    if (Te(r, e)) t -= 1;
    if (t === 0 && e !== r.length - 1) return !1;
  }
  return !0;
}
function Na(r) {
  return r.slice(1, r.length - 1);
}
function Aa(r) {
  let t = 0;
  for (let e = 0; e < r.length; e++) {
    if (st(r, e)) t += 1;
    if (Te(r, e)) t -= 1;
    if (Vo(r, e) && t === 0) return !0;
  }
  return !1;
}
function Ua(r) {
  for (let t = 0; t < r.length; t++) if (st(r, t)) return !0;
  return !1;
}
function Pa(r) {
  let [t, e] = [0, 0],
    n = [];
  for (let i = 0; i < r.length; i++) {
    if (st(r, i)) t += 1;
    if (Te(r, i)) t -= 1;
    if (Vo(r, i) && t === 0) {
      let p = r.slice(e, i);
      if (p.length > 0) n.push(Zt(p));
      e = i + 1;
    }
  }
  let o = r.slice(e);
  if (o.length > 0) n.push(Zt(o));
  if (n.length === 0) return { type: "const", const: "" };
  if (n.length === 1) return n[0];
  return { type: "or", expr: n };
}
function Sa(r) {
  function t(o, i) {
    if (!st(o, i))
      throw new Kn("TemplateLiteralParser: Index must point to open parens");
    let p = 0;
    for (let f = i; f < o.length; f++) {
      if (st(o, f)) p += 1;
      if (Te(o, f)) p -= 1;
      if (p === 0) return [i, f];
    }
    throw new Kn("TemplateLiteralParser: Unclosed group parens in expression");
  }
  function e(o, i) {
    for (let p = i; p < o.length; p++) if (st(o, p)) return [i, p];
    return [i, o.length];
  }
  let n = [];
  for (let o = 0; o < r.length; o++)
    if (st(r, o)) {
      let [i, p] = t(r, o),
        f = r.slice(i, p + 1);
      (n.push(Zt(f)), (o = p));
    } else {
      let [i, p] = e(r, o),
        f = r.slice(i, p);
      if (f.length > 0) n.push(Zt(f));
      o = p - 1;
    }
  return n.length === 0
    ? { type: "const", const: "" }
    : n.length === 1
      ? n[0]
      : { type: "and", expr: n };
}
function Zt(r) {
  return wa(r)
    ? Zt(Na(r))
    : Aa(r)
      ? Pa(r)
      : Ua(r)
        ? Sa(r)
        : { type: "const", const: Ra(r) };
}
function Ht(r) {
  return Zt(r.slice(1, r.length - 1));
}
class Bo extends K {}
function Ca(r) {
  return (
    r.type === "or" &&
    r.expr.length === 2 &&
    r.expr[0].type === "const" &&
    r.expr[0].const === "0" &&
    r.expr[1].type === "const" &&
    r.expr[1].const === "[1-9][0-9]*"
  );
}
function Ka(r) {
  return (
    r.type === "or" &&
    r.expr.length === 2 &&
    r.expr[0].type === "const" &&
    r.expr[0].const === "true" &&
    r.expr[1].type === "const" &&
    r.expr[1].const === "false"
  );
}
function La(r) {
  return r.type === "const" && r.const === ".*";
}
function Lt(r) {
  return Ca(r) || La(r)
    ? !1
    : Ka(r)
      ? !0
      : r.type === "and"
        ? r.expr.every((t) => Lt(t))
        : r.type === "or"
          ? r.expr.every((t) => Lt(t))
          : r.type === "const"
            ? !0
            : (() => {
                throw new Bo("Unknown expression type");
              })();
}
function We(r) {
  let t = Ht(r.pattern);
  return Lt(t);
}
class Do extends K {}
function* _o(r) {
  if (r.length === 1) return yield* r[0];
  for (let t of r[0]) for (let e of _o(r.slice(1))) yield `${t}${e}`;
}
function* Ga(r) {
  return yield* _o(r.expr.map((t) => [...Re(t)]));
}
function* ja(r) {
  for (let t of r.expr) yield* Re(t);
}
function* $a(r) {
  return yield r.const;
}
function* Re(r) {
  return r.type === "and"
    ? yield* Ga(r)
    : r.type === "or"
      ? yield* ja(r)
      : r.type === "const"
        ? yield* $a(r)
        : (() => {
            throw new Do("Unknown expression");
          })();
}
function Wt(r) {
  let t = Ht(r.pattern);
  return Lt(t) ? [...Re(t)] : [];
}
function O(r, t) {
  return s({ [u]: "Literal", const: r, type: typeof r }, t);
}
function Ye(r) {
  return s({ [u]: "Boolean", type: "boolean" }, r);
}
function Yt(r) {
  return s({ [u]: "BigInt", type: "bigint" }, r);
}
function Rr(r) {
  return s({ [u]: "Number", type: "number" }, r);
}
function Vr(r) {
  return s({ [u]: "String", type: "string" }, r);
}
function* Ea(r) {
  let t = r.trim().replace(/"|'/g, "");
  return t === "boolean"
    ? yield Ye()
    : t === "number"
      ? yield Rr()
      : t === "bigint"
        ? yield Yt()
        : t === "string"
          ? yield Vr()
          : yield (() => {
              let e = t.split("|").map((n) => O(n.trim()));
              return e.length === 0 ? c() : e.length === 1 ? e[0] : Jr(e);
            })();
}
function* Ma(r) {
  if (r[1] !== "{") {
    let t = O("$"),
      e = Gn(r.slice(1));
    return yield* [t, ...e];
  }
  for (let t = 2; t < r.length; t++)
    if (r[t] === "}") {
      let e = Ea(r.slice(2, t)),
        n = Gn(r.slice(t + 1));
      return yield* [...e, ...n];
    }
  yield O(r);
}
function* Gn(r) {
  for (let t = 0; t < r.length; t++)
    if (r[t] === "$") {
      let e = O(r.slice(0, t)),
        n = Ma(r.slice(t));
      return yield* [e, ...n];
    }
  yield O(r);
}
function qo(r) {
  return [...Gn(r)];
}
class Xo extends K {}
function ka(r) {
  return r.replace(/[.*+?^${}()|[\]\\]/g, "\\$&");
}
function zo(r, t) {
  return xr(r)
    ? r.pattern.slice(1, r.pattern.length - 1)
    : x(r)
      ? `(${r.anyOf.map((e) => zo(e, t)).join("|")})`
      : $r(r)
        ? `${t}${He}`
        : jr(r)
          ? `${t}${He}`
          : wt(r)
            ? `${t}${He}`
            : et(r)
              ? `${t}${Po}`
              : Ir(r)
                ? `${t}${ka(r.const.toString())}`
                : tt(r)
                  ? `${t}${Uo}`
                  : (() => {
                      throw new Xo(`Unexpected Kind '${r[u]}'`);
                    })();
}
function jn(r) {
  return `^${r.map((t) => zo(t, "")).join("")}$`;
}
function Gt(r) {
  let e = Wt(r).map((n) => O(n));
  return Jr(e);
}
function Je(r, t) {
  let e = A(r) ? jn(qo(r)) : jn(r);
  return s({ [u]: "TemplateLiteral", type: "string", pattern: e }, t);
}
function Va(r) {
  return Wt(r).map((e) => e.toString());
}
function Ba(r) {
  let t = [];
  for (let e of r) t.push(...fr(e));
  return t;
}
function Da(r) {
  return [r.toString()];
}
function fr(r) {
  return [
    ...new Set(
      xr(r)
        ? Va(r)
        : x(r)
          ? Ba(r.anyOf)
          : Ir(r)
            ? Da(r.const)
            : $r(r)
              ? ["[number]"]
              : jr(r)
                ? ["[number]"]
                : [],
    ),
  ];
}
function _a(r, t, e) {
  let n = {};
  for (let o of Object.getOwnPropertyNames(t)) n[o] = bt(r, fr(t[o]), e);
  return n;
}
function qa(r, t, e) {
  return _a(r, t.properties, e);
}
function Zo(r, t, e) {
  let n = qa(r, t, e);
  return y(n);
}
function Wo(r, t) {
  return r.map((e) => Yo(e, t));
}
function Xa(r) {
  return r.filter((t) => !pt(t));
}
function za(r, t) {
  return Qe(Xa(Wo(r, t)));
}
function Za(r) {
  return r.some((t) => pt(t)) ? [] : r;
}
function Ha(r, t) {
  return Jr(Za(Wo(r, t)));
}
function Wa(r, t) {
  return t in r ? r[t] : t === "[number]" ? Jr(r) : c();
}
function Ya(r, t) {
  return t === "[number]" ? r : c();
}
function Ja(r, t) {
  return t in r ? r[t] : c();
}
function Yo(r, t) {
  return G(r)
    ? za(r.allOf, t)
    : x(r)
      ? Ha(r.anyOf, t)
      : hr(r)
        ? Wa(r.items ?? [], t)
        : Cr(r)
          ? Ya(r.items, t)
          : B(r)
            ? Ja(r.properties, t)
            : c();
}
function $n(r, t) {
  return t.map((e) => Yo(r, e));
}
function Ho(r, t) {
  return Jr($n(r, t));
}
function bt(r, t, e) {
  if (k(r) || k(t)) {
    if (!ir(r) || !ir(t))
      throw new K(
        "Index types using Ref parameters require both Type and Key to be of TSchema",
      );
    return P("Index", [r, t]);
  }
  if (L(t)) return Zo(r, t, e);
  if (br(t)) return Jo(r, t, e);
  return s(ir(t) ? Ho(r, fr(t)) : Ho(r, t), e);
}
function Qa(r, t, e) {
  return { [t]: bt(r, [t], C(e)) };
}
function va(r, t, e) {
  return t.reduce((n, o) => ({ ...n, ...Qa(r, o, e) }), {});
}
function ru(r, t, e) {
  return va(r, t.keys, e);
}
function Jo(r, t, e) {
  let n = ru(r, t, e);
  return y(n);
}
function Jt(r, t) {
  return s({ [u]: "Iterator", type: "Iterator", items: r }, t);
}
function tu(r) {
  return globalThis.Object.keys(r).filter((t) => !ur(r[t]));
}
function eu(r, t) {
  let e = tu(r),
    n =
      e.length > 0
        ? { [u]: "Object", type: "object", required: e, properties: r }
        : { [u]: "Object", type: "object", properties: r };
  return s(n, t);
}
var R = eu;
function ve(r, t) {
  return s({ [u]: "Promise", type: "Promise", item: r }, t);
}
function nu(r) {
  return s(E(r, [Hr]));
}
function ou(r) {
  return s({ ...r, [Hr]: "Readonly" });
}
function iu(r, t) {
  return t === !1 ? nu(r) : ou(r);
}
function mr(r, t) {
  let e = t ?? !0;
  return L(r) ? Qo(r, e) : iu(r, e);
}
function su(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = mr(r[n], t);
  return e;
}
function au(r, t) {
  return su(r.properties, t);
}
function Qo(r, t) {
  let e = au(r, t);
  return y(e);
}
function wr(r, t) {
  return s(
    r.length > 0
      ? {
          [u]: "Tuple",
          type: "array",
          items: r,
          additionalItems: !1,
          minItems: r.length,
          maxItems: r.length,
        }
      : { [u]: "Tuple", type: "array", minItems: r.length, maxItems: r.length },
    t,
  );
}
function vo(r, t) {
  return r in t ? Nr(r, t[r]) : y(t);
}
function uu(r) {
  return { [r]: O(r) };
}
function pu(r) {
  let t = {};
  for (let e of r) t[e] = O(e);
  return t;
}
function fu(r, t) {
  return Go(t, r) ? uu(r) : pu(t);
}
function mu(r, t) {
  let e = fu(r, t);
  return vo(r, e);
}
function we(r, t) {
  return t.map((e) => Nr(r, e));
}
function cu(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(t)) e[n] = Nr(r, t[n]);
  return e;
}
function Nr(r, t) {
  let e = { ...t };
  return ur(t)
    ? v(Nr(r, E(t, [H])))
    : Dt(t)
      ? mr(Nr(r, E(t, [Hr])))
      : L(t)
        ? vo(r, t.properties)
        : br(t)
          ? mu(r, t.keys)
          : Lr(t)
            ? zt(we(r, t.parameters), Nr(r, t.returns), e)
            : Gr(t)
              ? Yr(we(r, t.parameters), Nr(r, t.returns), e)
              : Rt(t)
                ? Xt(Nr(r, t.items), e)
                : Nt(t)
                  ? Jt(Nr(r, t.items), e)
                  : G(t)
                    ? rr(we(r, t.allOf), e)
                    : x(t)
                      ? F(we(r, t.anyOf), e)
                      : hr(t)
                        ? wr(we(r, t.items ?? []), e)
                        : B(t)
                          ? R(cu(r, t.properties), e)
                          : Cr(t)
                            ? qt(Nr(r, t.items), e)
                            : At(t)
                              ? ve(Nr(r, t.item), e)
                              : t;
}
function du(r, t) {
  let e = {};
  for (let n of r) e[n] = Nr(n, t);
  return e;
}
function ri(r, t, e) {
  let n = ir(r) ? fr(r) : r,
    o = t({ [u]: "MappedKey", keys: n }),
    i = du(n, o);
  return R(i, e);
}
function lu(r) {
  return s(E(r, [H]));
}
function Iu(r) {
  return s({ ...r, [H]: "Optional" });
}
function bu(r, t) {
  return t === !1 ? lu(r) : Iu(r);
}
function v(r, t) {
  let e = t ?? !0;
  return L(r) ? ti(r, e) : bu(r, e);
}
function xu(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = v(r[n], t);
  return e;
}
function hu(r, t) {
  return xu(r.properties, t);
}
function ti(r, t) {
  let e = hu(r, t);
  return y(e);
}
function Ne(r, t = {}) {
  let e = r.every((o) => B(o)),
    n = ir(t.unevaluatedProperties)
      ? { unevaluatedProperties: t.unevaluatedProperties }
      : {};
  return s(
    t.unevaluatedProperties === !1 || ir(t.unevaluatedProperties) || e
      ? { ...n, [u]: "Intersect", type: "object", allOf: r }
      : { ...n, [u]: "Intersect", allOf: r },
    t,
  );
}
function yu(r) {
  return r.every((t) => ur(t));
}
function gu(r) {
  return E(r, [H]);
}
function ei(r) {
  return r.map((t) => (ur(t) ? gu(t) : t));
}
function Ou(r, t) {
  return yu(r) ? v(Ne(ei(r), t)) : Ne(ei(r), t);
}
function Qe(r, t = {}) {
  if (r.length === 1) return s(r[0], t);
  if (r.length === 0) return c(t);
  if (r.some((e) => ft(e))) throw Error("Cannot intersect transform types");
  return Ou(r, t);
}
function rr(r, t) {
  if (r.length === 1) return s(r[0], t);
  if (r.length === 0) return c(t);
  if (r.some((e) => ft(e))) throw Error("Cannot intersect transform types");
  return Ne(r, t);
}
function Qr(...r) {
  let [t, e] = typeof r[0] === "string" ? [r[0], r[1]] : [r[0].$id, r[1]];
  if (typeof t !== "string") throw new K("Ref: $ref must be a string");
  return s({ [u]: "Ref", $ref: t }, e);
}
function Fu(r, t) {
  return P("Awaited", [P(r, t)]);
}
function Tu(r) {
  return P("Awaited", [Qr(r)]);
}
function Ru(r) {
  return rr(ni(r));
}
function wu(r) {
  return F(ni(r));
}
function Nu(r) {
  return Qt(r);
}
function ni(r) {
  return r.map((t) => Qt(t));
}
function Qt(r, t) {
  return s(
    Kr(r)
      ? Fu(r.target, r.parameters)
      : G(r)
        ? Ru(r.allOf)
        : x(r)
          ? wu(r.anyOf)
          : At(r)
            ? Nu(r.item)
            : k(r)
              ? Tu(r.$ref)
              : r,
    t,
  );
}
function oi(r) {
  let t = [];
  for (let e of r) t.push(vt(e));
  return t;
}
function Au(r) {
  let t = oi(r);
  return Eo(t);
}
function Uu(r) {
  let t = oi(r);
  return $o(t);
}
function Pu(r) {
  return r.map((t, e) => e.toString());
}
function Su(r) {
  return ["[number]"];
}
function Cu(r) {
  return globalThis.Object.getOwnPropertyNames(r);
}
function Ku(r) {
  if (!En) return [];
  return globalThis.Object.getOwnPropertyNames(r).map((e) =>
    e[0] === "^" && e[e.length - 1] === "$" ? e.slice(1, e.length - 1) : e,
  );
}
function vt(r) {
  return G(r)
    ? Au(r.allOf)
    : x(r)
      ? Uu(r.anyOf)
      : hr(r)
        ? Pu(r.items ?? [])
        : Cr(r)
          ? Su(r.items)
          : B(r)
            ? Cu(r.properties)
            : Ut(r)
              ? Ku(r.patternProperties)
              : [];
}
var En = !1;
function Mn(r) {
  En = !0;
  let t = vt(r);
  return ((En = !1), `^(${t.map((n) => `(${n})`).join("|")})$`);
}
function Lu(r, t) {
  return P("KeyOf", [P(r, t)]);
}
function Gu(r) {
  return P("KeyOf", [Qr(r)]);
}
function ju(r, t) {
  let e = vt(r),
    n = $u(e),
    o = Jr(n);
  return s(o, t);
}
function $u(r) {
  return r.map((t) => (t === "[number]" ? Rr() : O(t)));
}
function re(r, t) {
  return Kr(r)
    ? Lu(r.target, r.parameters)
    : k(r)
      ? Gu(r.$ref)
      : L(r)
        ? ii(r, t)
        : ju(r, t);
}
function Eu(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = re(r[n], C(t));
  return e;
}
function Mu(r, t) {
  return Eu(r.properties, t);
}
function ii(r, t) {
  let e = Mu(r, t);
  return y(e);
}
function ku(r) {
  let t = [];
  for (let e of r) t.push(...vt(e));
  return jo(t);
}
function Vu(r) {
  return r.filter((t) => !pt(t));
}
function Bu(r, t) {
  let e = [];
  for (let n of r) e.push(...$n(n, [t]));
  return Vu(e);
}
function Du(r, t) {
  let e = {};
  for (let n of t) e[n] = Qe(Bu(r, n));
  return e;
}
function si(r, t) {
  let e = ku(r),
    n = Du(r, e);
  return R(n, t);
}
function rn(r) {
  return s({ [u]: "Date", type: "Date" }, r);
}
function tn(r) {
  return s({ [u]: "Null", type: "null" }, r);
}
function en(r) {
  return s({ [u]: "Symbol", type: "symbol" }, r);
}
function nn(r) {
  return s({ [u]: "Undefined", type: "undefined" }, r);
}
function on(r) {
  return s({ [u]: "Uint8Array", type: "Uint8Array" }, r);
}
function xt(r) {
  return s({ [u]: "Unknown" }, r);
}
function _u(r) {
  return r.map((t) => kn(t, !1));
}
function qu(r) {
  let t = {};
  for (let e of globalThis.Object.getOwnPropertyNames(r))
    t[e] = mr(kn(r[e], !1));
  return t;
}
function sn(r, t) {
  return t === !0 ? r : mr(r);
}
function kn(r, t) {
  return so(r)
    ? sn(It(), t)
    : uo(r)
      ? sn(It(), t)
      : D(r)
        ? mr(wr(_u(r)))
        : ut(r)
          ? on()
          : kt(r)
            ? rn()
            : S(r)
              ? sn(R(qu(r)), t)
              : ao(r)
                ? sn(Yr([], xt()), t)
                : U(r)
                  ? nn()
                  : po(r)
                    ? tn()
                    : fo(r)
                      ? en()
                      : je(r)
                        ? Yt()
                        : dr(r)
                          ? O(r)
                          : at(r)
                            ? O(r)
                            : A(r)
                              ? O(r)
                              : R({});
}
function ai(r, t) {
  return s(kn(r, !0), t);
}
function ui(r, t) {
  return Lr(r) ? wr(r.parameters, t) : c(t);
}
function pi(r, t) {
  if (U(r)) throw Error("Enum undefined or empty");
  let e = globalThis.Object.getOwnPropertyNames(r)
      .filter((i) => isNaN(i))
      .map((i) => r[i]),
    o = [...new Set(e)].map((i) => O(i));
  return F(o, { ...t, [Wr]: "Enum" });
}
class li extends K {}
var a;
(function (r) {
  ((r[(r.Union = 0)] = "Union"),
    (r[(r.True = 1)] = "True"),
    (r[(r.False = 2)] = "False"));
})(a || (a = {}));
function Ar(r) {
  return r === a.False ? r : a.True;
}
function te(r) {
  throw new li(r);
}
function q(r) {
  return ct(r) || Ct(r) || it(r) || kr(r) || Er(r);
}
function X(r, t) {
  return ct(t)
    ? xi(r, t)
    : Ct(t)
      ? an(r, t)
      : it(t)
        ? qn(r, t)
        : kr(t)
          ? Oi(r, t)
          : Er(t)
            ? _n(r, t)
            : te("StructuralRight");
}
function _n(r, t) {
  return a.True;
}
function Xu(r, t) {
  return Ct(t)
    ? an(r, t)
    : it(t) && t.anyOf.some((e) => Er(e) || kr(e))
      ? a.True
      : it(t)
        ? a.Union
        : kr(t)
          ? a.True
          : Er(t)
            ? a.True
            : a.Union;
}
function zu(r, t) {
  return kr(r) ? a.False : Er(r) ? a.Union : ct(r) ? a.True : a.False;
}
function Zu(r, t) {
  return j(t) && un(t)
    ? a.True
    : q(t)
      ? X(r, t)
      : !Pt(t)
        ? a.False
        : Ar(w(r.items, t.items));
}
function Hu(r, t) {
  return q(t) ? X(r, t) : !Nn(t) ? a.False : Ar(w(r.items, t.items));
}
function Wu(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : De(t)
          ? a.True
          : a.False;
}
function Ii(r, t) {
  return No(r) ? a.True : St(r) ? a.True : a.False;
}
function Yu(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : St(t)
          ? a.True
          : a.False;
}
function Ju(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : !_e(t)
        ? a.False
        : r.parameters.length > t.parameters.length
          ? a.False
          : !r.parameters.every((e, n) => Ar(w(t.parameters[n], e)) === a.True)
            ? a.False
            : Ar(w(r.returns, t.returns));
}
function Qu(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : qe(t)
          ? a.True
          : a.False;
}
function vu(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : !Xe(t)
        ? a.False
        : r.parameters.length > t.parameters.length
          ? a.False
          : !r.parameters.every((e, n) => Ar(w(t.parameters[n], e)) === a.True)
            ? a.False
            : Ar(w(r.returns, t.returns));
}
function bi(r, t) {
  return mt(r) && dr(r.const) ? a.True : pr(r) || ot(r) ? a.True : a.False;
}
function rp(r, t) {
  return ot(t) || pr(t)
    ? a.True
    : q(t)
      ? X(r, t)
      : j(t)
        ? tr(r, t)
        : Y(t)
          ? Ur(r, t)
          : a.False;
}
function an(r, t) {
  return t.allOf.every((e) => w(r, e) === a.True) ? a.True : a.False;
}
function tp(r, t) {
  return r.allOf.some((e) => w(e, t) === a.True) ? a.True : a.False;
}
function ep(r, t) {
  return q(t) ? X(r, t) : !An(t) ? a.False : Ar(w(r.items, t.items));
}
function np(r, t) {
  return mt(t) && t.const === r.const
    ? a.True
    : q(t)
      ? X(r, t)
      : j(t)
        ? tr(r, t)
        : Y(t)
          ? Ur(r, t)
          : Mr(t)
            ? gi(r, t)
            : pr(t)
              ? hi(r, t)
              : ot(t)
                ? bi(r, t)
                : St(t)
                  ? Ii(r, t)
                  : a.False;
}
function xi(r, t) {
  return a.False;
}
function op(r, t) {
  return a.True;
}
function fi(r) {
  let [t, e] = [r, 0];
  while (!0) {
    if (!_t(t)) break;
    ((t = t.not), (e += 1));
  }
  return e % 2 === 0 ? t : xt();
}
function ip(r, t) {
  return _t(r)
    ? w(fi(r), t)
    : _t(t)
      ? w(r, fi(t))
      : te("Invalid fallthrough for Not");
}
function sp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : Un(t)
          ? a.True
          : a.False;
}
function hi(r, t) {
  return wo(r) ? a.True : pr(r) || ot(r) ? a.True : a.False;
}
function ap(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : ot(t) || pr(t)
          ? a.True
          : a.False;
}
function cr(r, t) {
  return Object.getOwnPropertyNames(r.properties).length === t;
}
function mi(r) {
  return un(r);
}
function ci(r) {
  return (
    cr(r, 0) ||
    (cr(r, 1) &&
      "description" in r.properties &&
      it(r.properties.description) &&
      r.properties.description.anyOf.length === 2 &&
      ((Mr(r.properties.description.anyOf[0]) &&
        Kt(r.properties.description.anyOf[1])) ||
        (Mr(r.properties.description.anyOf[1]) &&
          Kt(r.properties.description.anyOf[0]))))
  );
}
function Vn(r) {
  return cr(r, 0);
}
function di(r) {
  return cr(r, 0);
}
function up(r) {
  return cr(r, 0);
}
function pp(r) {
  return cr(r, 0);
}
function fp(r) {
  return un(r);
}
function mp(r) {
  let t = Rr();
  return (
    cr(r, 0) ||
    (cr(r, 1) &&
      "length" in r.properties &&
      Ar(w(r.properties.length, t)) === a.True)
  );
}
function cp(r) {
  return cr(r, 0);
}
function un(r) {
  let t = Rr();
  return (
    cr(r, 0) ||
    (cr(r, 1) &&
      "length" in r.properties &&
      Ar(w(r.properties.length, t)) === a.True)
  );
}
function dp(r) {
  let t = Yr([It()], It());
  return (
    cr(r, 0) ||
    (cr(r, 1) &&
      "then" in r.properties &&
      Ar(w(r.properties.then, t)) === a.True)
  );
}
function yi(r, t) {
  return w(r, t) === a.False ? a.False : Be(r) && !Be(t) ? a.False : a.True;
}
function tr(r, t) {
  return kr(r)
    ? a.False
    : Er(r)
      ? a.Union
      : ct(r) ||
          (Ro(r) && mi(t)) ||
          (wo(r) && Vn(t)) ||
          (No(r) && di(t)) ||
          (ye(r) && ci(t)) ||
          (De(r) && up(t)) ||
          (Mr(r) && mi(t)) ||
          (ye(r) && ci(t)) ||
          (pr(r) && Vn(t)) ||
          (ot(r) && Vn(t)) ||
          (St(r) && di(t)) ||
          (Oe(r) && fp(t)) ||
          (qe(r) && pp(t)) ||
          (_e(r) && cp(t)) ||
          (Xe(r) && mp(t))
        ? a.True
        : Y(r) && Mr(Bn(r))
          ? (() => (t[Wr] === "Record" ? a.True : a.False))()
          : Y(r) && pr(Bn(r))
            ? (() => (cr(t, 0) ? a.True : a.False))()
            : a.False;
}
function lp(r, t) {
  return q(t)
    ? X(r, t)
    : Y(t)
      ? Ur(r, t)
      : !j(t)
        ? a.False
        : (() => {
            for (let e of Object.getOwnPropertyNames(t.properties)) {
              if (!(e in r.properties) && !Be(t.properties[e])) return a.False;
              if (Be(t.properties[e])) return a.True;
              if (yi(r.properties[e], t.properties[e]) === a.False)
                return a.False;
            }
            return a.True;
          })();
}
function Ip(r, t) {
  return q(t)
    ? X(r, t)
    : j(t) && dp(t)
      ? a.True
      : !Pn(t)
        ? a.False
        : Ar(w(r.item, t.item));
}
function Bn(r) {
  return dt in r.patternProperties
    ? Rr()
    : lt in r.patternProperties
      ? Vr()
      : te("Unknown record key pattern");
}
function Dn(r) {
  return dt in r.patternProperties
    ? r.patternProperties[dt]
    : lt in r.patternProperties
      ? r.patternProperties[lt]
      : te("Unable to get record value schema");
}
function Ur(r, t) {
  let [e, n] = [Bn(t), Dn(t)];
  return Ro(r) && pr(e) && Ar(w(r, n)) === a.True
    ? a.True
    : Oe(r) && pr(e)
      ? w(r, n)
      : Mr(r) && pr(e)
        ? w(r, n)
        : Pt(r) && pr(e)
          ? w(r, n)
          : j(r)
            ? (() => {
                for (let o of Object.getOwnPropertyNames(r.properties))
                  if (yi(n, r.properties[o]) === a.False) return a.False;
                return a.True;
              })()
            : a.False;
}
function bp(r, t) {
  return q(t) ? X(r, t) : j(t) ? tr(r, t) : !Y(t) ? a.False : w(Dn(r), Dn(t));
}
function xp(r, t) {
  let e = he(r) ? Vr() : r,
    n = he(t) ? Vr() : t;
  return w(e, n);
}
function gi(r, t) {
  return mt(r) && A(r.const) ? a.True : Mr(r) ? a.True : a.False;
}
function hp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : Mr(t)
          ? a.True
          : a.False;
}
function yp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : ye(t)
          ? a.True
          : a.False;
}
function gp(r, t) {
  return ge(r)
    ? w(Gt(r), t)
    : ge(t)
      ? w(r, Gt(t))
      : te("Invalid fallthrough for TemplateLiteral");
}
function Op(r, t) {
  return (
    Pt(t) &&
    r.items !== void 0 &&
    r.items.every((e) => w(e, t.items) === a.True)
  );
}
function Fp(r, t) {
  return ct(r) ? a.True : kr(r) ? a.False : Er(r) ? a.Union : a.False;
}
function Tp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t) && un(t)
      ? a.True
      : Pt(t) && Op(r, t)
        ? a.True
        : !ze(t)
          ? a.False
          : (U(r.items) && !U(t.items)) || (!U(r.items) && U(t.items))
            ? a.False
            : U(r.items) && !U(t.items)
              ? a.True
              : r.items.every((e, n) => w(e, t.items[n]) === a.True)
                ? a.True
                : a.False;
}
function Rp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : Oe(t)
          ? a.True
          : a.False;
}
function wp(r, t) {
  return q(t)
    ? X(r, t)
    : j(t)
      ? tr(r, t)
      : Y(t)
        ? Ur(r, t)
        : Ze(t)
          ? Up(r, t)
          : Kt(t)
            ? a.True
            : a.False;
}
function qn(r, t) {
  return t.anyOf.some((e) => w(r, e) === a.True) ? a.True : a.False;
}
function Np(r, t) {
  return r.anyOf.every((e) => w(e, t) === a.True) ? a.True : a.False;
}
function Oi(r, t) {
  return a.True;
}
function Ap(r, t) {
  return ct(t)
    ? xi(r, t)
    : Ct(t)
      ? an(r, t)
      : it(t)
        ? qn(r, t)
        : Er(t)
          ? _n(r, t)
          : Mr(t)
            ? gi(r, t)
            : pr(t)
              ? hi(r, t)
              : ot(t)
                ? bi(r, t)
                : St(t)
                  ? Ii(r, t)
                  : Pt(t)
                    ? zu(r, t)
                    : ze(t)
                      ? Fp(r, t)
                      : j(t)
                        ? tr(r, t)
                        : kr(t)
                          ? a.True
                          : a.False;
}
function Up(r, t) {
  return Kt(r) ? a.True : Kt(r) ? a.True : a.False;
}
function Pp(r, t) {
  return Ct(t)
    ? an(r, t)
    : it(t)
      ? qn(r, t)
      : kr(t)
        ? Oi(r, t)
        : Er(t)
          ? _n(r, t)
          : j(t)
            ? tr(r, t)
            : Ze(t)
              ? a.True
              : a.False;
}
function w(r, t) {
  return ge(r) || ge(t)
    ? gp(r, t)
    : he(r) || he(t)
      ? xp(r, t)
      : _t(r) || _t(t)
        ? ip(r, t)
        : Er(r)
          ? Xu(r, t)
          : Pt(r)
            ? Zu(r, t)
            : De(r)
              ? Wu(r, t)
              : St(r)
                ? Yu(r, t)
                : Nn(r)
                  ? Hu(r, t)
                  : _e(r)
                    ? Ju(r, t)
                    : qe(r)
                      ? Qu(r, t)
                      : Xe(r)
                        ? vu(r, t)
                        : ot(r)
                          ? rp(r, t)
                          : Ct(r)
                            ? tp(r, t)
                            : An(r)
                              ? ep(r, t)
                              : mt(r)
                                ? np(r, t)
                                : ct(r)
                                  ? op(r, t)
                                  : Un(r)
                                    ? sp(r, t)
                                    : pr(r)
                                      ? ap(r, t)
                                      : j(r)
                                        ? lp(r, t)
                                        : Y(r)
                                          ? bp(r, t)
                                          : Mr(r)
                                            ? hp(r, t)
                                            : ye(r)
                                              ? yp(r, t)
                                              : ze(r)
                                                ? Tp(r, t)
                                                : Pn(r)
                                                  ? Ip(r, t)
                                                  : Oe(r)
                                                    ? Rp(r, t)
                                                    : Kt(r)
                                                      ? wp(r, t)
                                                      : it(r)
                                                        ? Np(r, t)
                                                        : kr(r)
                                                          ? Ap(r, t)
                                                          : Ze(r)
                                                            ? Pp(r, t)
                                                            : te(
                                                                `Unknown left type operand '${r[u]}'`,
                                                              );
}
function ht(r, t) {
  return w(r, t);
}
function Sp(r, t, e, n, o) {
  let i = {};
  for (let p of globalThis.Object.getOwnPropertyNames(r))
    i[p] = ee(r[p], t, e, n, C(o));
  return i;
}
function Cp(r, t, e, n, o) {
  return Sp(r.properties, t, e, n, o);
}
function Fi(r, t, e, n, o) {
  let i = Cp(r, t, e, n, o);
  return y(i);
}
function Kp(r, t, e, n) {
  let o = ht(r, t);
  return o === a.Union ? F([e, n]) : o === a.True ? e : n;
}
function ee(r, t, e, n, o) {
  return L(r)
    ? Fi(r, t, e, n, o)
    : br(r)
      ? s(Ti(r, t, e, n, o))
      : s(Kp(r, t, e, n), o);
}
function Lp(r, t, e, n, o) {
  return { [r]: ee(O(r), t, e, n, C(o)) };
}
function Gp(r, t, e, n, o) {
  return r.reduce((i, p) => ({ ...i, ...Lp(p, t, e, n, o) }), {});
}
function jp(r, t, e, n, o) {
  return Gp(r.keys, t, e, n, o);
}
function Ti(r, t, e, n, o) {
  let i = jp(r, t, e, n, o);
  return y(i);
}
function $p(r) {
  return r.allOf.every((t) => Ae(t));
}
function Ep(r) {
  return r.anyOf.some((t) => Ae(t));
}
function Mp(r) {
  return !Ae(r.not);
}
function Ae(r) {
  return r[u] === "Intersect"
    ? $p(r)
    : r[u] === "Union"
      ? Ep(r)
      : r[u] === "Not"
        ? Mp(r)
        : r[u] === "Undefined"
          ? !0
          : !1;
}
function Ri(r, t) {
  return ne(Gt(r), t);
}
function kp(r, t) {
  let e = r.filter((n) => ht(n, t) === a.False);
  return e.length === 1 ? e[0] : F(e);
}
function ne(r, t, e = {}) {
  if (xr(r)) return s(Ri(r, t), e);
  if (L(r)) return s(wi(r, t), e);
  return s(x(r) ? kp(r.anyOf, t) : ht(r, t) !== a.False ? c() : r, e);
}
function Vp(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = ne(r[n], t);
  return e;
}
function Bp(r, t) {
  return Vp(r.properties, t);
}
function wi(r, t) {
  let e = Bp(r, t);
  return y(e);
}
function Ni(r, t) {
  return oe(Gt(r), t);
}
function Dp(r, t) {
  let e = r.filter((n) => ht(n, t) !== a.False);
  return e.length === 1 ? e[0] : F(e);
}
function oe(r, t, e) {
  if (xr(r)) return s(Ni(r, t), e);
  if (L(r)) return s(Ai(r, t), e);
  return s(x(r) ? Dp(r.anyOf, t) : ht(r, t) !== a.False ? r : c(), e);
}
function _p(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = oe(r[n], t);
  return e;
}
function qp(r, t) {
  return _p(r.properties, t);
}
function Ai(r, t) {
  let e = qp(r, t);
  return y(e);
}
function Ui(r, t) {
  return Lr(r) ? s(r.returns, t) : c(t);
}
function pn(r) {
  return mr(v(r));
}
function jt(r, t, e) {
  return s({ [u]: "Record", type: "object", patternProperties: { [r]: t } }, e);
}
function Xn(r, t, e) {
  let n = {};
  for (let o of r) n[o] = t;
  return R(n, { ...e, [Wr]: "Record" });
}
function Xp(r, t, e) {
  return We(r) ? Xn(fr(r), t, e) : jt(r.pattern, t, e);
}
function zp(r, t, e) {
  return Xn(fr(F(r)), t, e);
}
function Zp(r, t, e) {
  return Xn([r.toString()], t, e);
}
function Hp(r, t, e) {
  return jt(r.source, t, e);
}
function Wp(r, t, e) {
  let n = U(r.pattern) ? lt : r.pattern;
  return jt(n, t, e);
}
function Yp(r, t, e) {
  return jt(lt, t, e);
}
function Jp(r, t, e) {
  return jt(So, t, e);
}
function Qp(r, t, e) {
  return R({ true: t, false: t }, e);
}
function vp(r, t, e) {
  return jt(dt, t, e);
}
function rf(r, t, e) {
  return jt(dt, t, e);
}
function fn(r, t, e = {}) {
  return x(r)
    ? zp(r.anyOf, t, e)
    : xr(r)
      ? Xp(r, t, e)
      : Ir(r)
        ? Zp(r.const, t, e)
        : tt(r)
          ? Qp(r, t, e)
          : jr(r)
            ? vp(r, t, e)
            : $r(r)
              ? rf(r, t, e)
              : Tn(r)
                ? Hp(r, t, e)
                : et(r)
                  ? Wp(r, t, e)
                  : On(r)
                    ? Yp(r, t, e)
                    : pt(r)
                      ? Jp(r, t, e)
                      : c(e);
}
function mn(r) {
  return globalThis.Object.getOwnPropertyNames(r.patternProperties)[0];
}
function Pi(r) {
  let t = mn(r);
  return t === lt ? Vr() : t === dt ? Rr() : Vr({ pattern: t });
}
function cn(r) {
  return r.patternProperties[mn(r)];
}
function tf(r, t) {
  return (
    (t.parameters = Ue(r, t.parameters)),
    (t.returns = Br(r, t.returns)),
    t
  );
}
function ef(r, t) {
  return (
    (t.parameters = Ue(r, t.parameters)),
    (t.returns = Br(r, t.returns)),
    t
  );
}
function nf(r, t) {
  return ((t.allOf = Ue(r, t.allOf)), t);
}
function of(r, t) {
  return ((t.anyOf = Ue(r, t.anyOf)), t);
}
function sf(r, t) {
  if (U(t.items)) return t;
  return ((t.items = Ue(r, t.items)), t);
}
function af(r, t) {
  return ((t.items = Br(r, t.items)), t);
}
function uf(r, t) {
  return ((t.items = Br(r, t.items)), t);
}
function pf(r, t) {
  return ((t.items = Br(r, t.items)), t);
}
function ff(r, t) {
  return ((t.item = Br(r, t.item)), t);
}
function mf(r, t) {
  let e = If(r, t.properties);
  return { ...t, ...R(e) };
}
function cf(r, t) {
  let e = Br(r, Pi(t)),
    n = Br(r, cn(t)),
    o = fn(e, n);
  return { ...t, ...o };
}
function df(r, t) {
  return t.index in r ? r[t.index] : xt();
}
function lf(r, t) {
  let e = Dt(t),
    n = ur(t),
    o = Br(r, t);
  return e && n ? pn(o) : e && !n ? mr(o) : !e && n ? v(o) : o;
}
function If(r, t) {
  return globalThis.Object.getOwnPropertyNames(t).reduce(
    (e, n) => ({ ...e, [n]: lf(r, t[n]) }),
    {},
  );
}
function Ue(r, t) {
  return t.map((e) => Br(r, e));
}
function Br(r, t) {
  return Lr(t)
    ? tf(r, t)
    : Gr(t)
      ? ef(r, t)
      : G(t)
        ? nf(r, t)
        : x(t)
          ? of(r, t)
          : hr(t)
            ? sf(r, t)
            : Cr(t)
              ? af(r, t)
              : Rt(t)
                ? uf(r, t)
                : Nt(t)
                  ? pf(r, t)
                  : At(t)
                    ? ff(r, t)
                    : B(t)
                      ? mf(r, t)
                      : Ut(t)
                        ? cf(r, t)
                        : Fn(t)
                          ? df(r, t)
                          : t;
}
function Si(r, t) {
  return Br(t, Vt(r));
}
function Ci(r) {
  return s({ [u]: "Integer", type: "integer" }, r);
}
function bf(r, t, e) {
  return { [r]: Dr(O(r), t, C(e)) };
}
function xf(r, t, e) {
  return r.reduce((o, i) => ({ ...o, ...bf(i, t, e) }), {});
}
function hf(r, t, e) {
  return xf(r.keys, t, e);
}
function Ki(r, t, e) {
  let n = hf(r, t, e);
  return y(n);
}
function yf(r) {
  let [t, e] = [r.slice(0, 1), r.slice(1)];
  return [t.toLowerCase(), e].join("");
}
function gf(r) {
  let [t, e] = [r.slice(0, 1), r.slice(1)];
  return [t.toUpperCase(), e].join("");
}
function Of(r) {
  return r.toUpperCase();
}
function Ff(r) {
  return r.toLowerCase();
}
function Tf(r, t, e) {
  let n = Ht(r.pattern);
  if (!Lt(n)) return { ...r, pattern: Li(r.pattern, t) };
  let p = [...Re(n)].map((h) => O(h)),
    f = Gi(p, t),
    M = F(f);
  return Je([M], e);
}
function Li(r, t) {
  return typeof r === "string"
    ? t === "Uncapitalize"
      ? yf(r)
      : t === "Capitalize"
        ? gf(r)
        : t === "Uppercase"
          ? Of(r)
          : t === "Lowercase"
            ? Ff(r)
            : r
    : r.toString();
}
function Gi(r, t) {
  return r.map((e) => Dr(e, t));
}
function Dr(r, t, e = {}) {
  return br(r)
    ? Ki(r, t, e)
    : xr(r)
      ? Tf(r, t, e)
      : x(r)
        ? F(Gi(r.anyOf, t), e)
        : Ir(r)
          ? O(Li(r.const, t), e)
          : s(r, e);
}
function ji(r, t = {}) {
  return Dr(r, "Capitalize", t);
}
function $i(r, t = {}) {
  return Dr(r, "Lowercase", t);
}
function Ei(r, t = {}) {
  return Dr(r, "Uncapitalize", t);
}
function Mi(r, t = {}) {
  return Dr(r, "Uppercase", t);
}
function Rf(r, t, e) {
  let n = {};
  for (let o of globalThis.Object.getOwnPropertyNames(r))
    n[o] = yt(r[o], t, C(e));
  return n;
}
function wf(r, t, e) {
  return Rf(r.properties, t, e);
}
function ki(r, t, e) {
  let n = wf(r, t, e);
  return y(n);
}
function Nf(r, t) {
  return r.map((e) => zn(e, t));
}
function Af(r, t) {
  return r.map((e) => zn(e, t));
}
function Uf(r, t) {
  let { [t]: e, ...n } = r;
  return n;
}
function Pf(r, t) {
  return t.reduce((e, n) => Uf(e, n), r);
}
function Sf(r, t, e) {
  let n = E(r, [_, "$id", "required", "properties"]),
    o = Pf(e, t);
  return R(o, n);
}
function Cf(r) {
  let t = r.reduce((e, n) => (Ve(n) ? [...e, O(n)] : e), []);
  return F(t);
}
function zn(r, t) {
  return G(r)
    ? rr(Nf(r.allOf, t))
    : x(r)
      ? F(Af(r.anyOf, t))
      : B(r)
        ? Sf(r, t, r.properties)
        : R({});
}
function yt(r, t, e) {
  let n = D(t) ? Cf(t) : t,
    o = ir(t) ? fr(t) : t,
    i = k(r),
    p = k(t);
  return L(r)
    ? ki(r, o, e)
    : br(t)
      ? Vi(r, t, e)
      : i && p
        ? P("Omit", [r, n], e)
        : !i && p
          ? P("Omit", [r, n], e)
          : i && !p
            ? P("Omit", [r, n], e)
            : s({ ...zn(r, o), ...e });
}
function Kf(r, t, e) {
  return { [t]: yt(r, [t], C(e)) };
}
function Lf(r, t, e) {
  return t.reduce((n, o) => ({ ...n, ...Kf(r, o, e) }), {});
}
function Gf(r, t, e) {
  return Lf(r, t.keys, e);
}
function Vi(r, t, e) {
  let n = Gf(r, t, e);
  return y(n);
}
function jf(r, t, e) {
  let n = {};
  for (let o of globalThis.Object.getOwnPropertyNames(r))
    n[o] = gt(r[o], t, C(e));
  return n;
}
function $f(r, t, e) {
  return jf(r.properties, t, e);
}
function Bi(r, t, e) {
  let n = $f(r, t, e);
  return y(n);
}
function Ef(r, t) {
  return r.map((e) => Zn(e, t));
}
function Mf(r, t) {
  return r.map((e) => Zn(e, t));
}
function kf(r, t) {
  let e = {};
  for (let n of t) if (n in r) e[n] = r[n];
  return e;
}
function Vf(r, t, e) {
  let n = E(r, [_, "$id", "required", "properties"]),
    o = kf(e, t);
  return R(o, n);
}
function Bf(r) {
  let t = r.reduce((e, n) => (Ve(n) ? [...e, O(n)] : e), []);
  return F(t);
}
function Zn(r, t) {
  return G(r)
    ? rr(Ef(r.allOf, t))
    : x(r)
      ? F(Mf(r.anyOf, t))
      : B(r)
        ? Vf(r, t, r.properties)
        : R({});
}
function gt(r, t, e) {
  let n = D(t) ? Bf(t) : t,
    o = ir(t) ? fr(t) : t,
    i = k(r),
    p = k(t);
  return L(r)
    ? Bi(r, o, e)
    : br(t)
      ? Di(r, t, e)
      : i && p
        ? P("Pick", [r, n], e)
        : !i && p
          ? P("Pick", [r, n], e)
          : i && !p
            ? P("Pick", [r, n], e)
            : s({ ...Zn(r, o), ...e });
}
function Df(r, t, e) {
  return { [t]: gt(r, [t], C(e)) };
}
function _f(r, t, e) {
  return t.reduce((n, o) => ({ ...n, ...Df(r, o, e) }), {});
}
function qf(r, t, e) {
  return _f(r, t.keys, e);
}
function Di(r, t, e) {
  let n = qf(r, t, e);
  return y(n);
}
function Xf(r, t) {
  return P("Partial", [P(r, t)]);
}
function zf(r) {
  return P("Partial", [Qr(r)]);
}
function Zf(r) {
  let t = {};
  for (let e of globalThis.Object.getOwnPropertyNames(r)) t[e] = v(r[e]);
  return t;
}
function Hf(r, t) {
  let e = E(r, [_, "$id", "required", "properties"]),
    n = Zf(t);
  return R(n, e);
}
function _i(r) {
  return r.map((t) => qi(t));
}
function qi(r) {
  return Kr(r)
    ? Xf(r.target, r.parameters)
    : k(r)
      ? zf(r.$ref)
      : G(r)
        ? rr(_i(r.allOf))
        : x(r)
          ? F(_i(r.anyOf))
          : B(r)
            ? Hf(r, r.properties)
            : wt(r)
              ? r
              : tt(r)
                ? r
                : jr(r)
                  ? r
                  : Ir(r)
                    ? r
                    : le(r)
                      ? r
                      : $r(r)
                        ? r
                        : et(r)
                          ? r
                          : Ie(r)
                            ? r
                            : be(r)
                              ? r
                              : R({});
}
function ie(r, t) {
  if (L(r)) return Xi(r, t);
  else return s({ ...qi(r), ...t });
}
function Wf(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = ie(r[n], C(t));
  return e;
}
function Yf(r, t) {
  return Wf(r.properties, t);
}
function Xi(r, t) {
  let e = Yf(r, t);
  return y(e);
}
function Jf(r, t) {
  return P("Required", [P(r, t)]);
}
function Qf(r) {
  return P("Required", [Qr(r)]);
}
function vf(r) {
  let t = {};
  for (let e of globalThis.Object.getOwnPropertyNames(r)) t[e] = E(r[e], [H]);
  return t;
}
function rm(r, t) {
  let e = E(r, [_, "$id", "required", "properties"]),
    n = vf(t);
  return R(n, e);
}
function zi(r) {
  return r.map((t) => Zi(t));
}
function Zi(r) {
  return Kr(r)
    ? Jf(r.target, r.parameters)
    : k(r)
      ? Qf(r.$ref)
      : G(r)
        ? rr(zi(r.allOf))
        : x(r)
          ? F(zi(r.anyOf))
          : B(r)
            ? rm(r, r.properties)
            : wt(r)
              ? r
              : tt(r)
                ? r
                : jr(r)
                  ? r
                  : Ir(r)
                    ? r
                    : le(r)
                      ? r
                      : $r(r)
                        ? r
                        : et(r)
                          ? r
                          : Ie(r)
                            ? r
                            : be(r)
                              ? r
                              : R({});
}
function se(r, t) {
  if (L(r)) return Hi(r, t);
  else return s({ ...Zi(r), ...t });
}
function tm(r, t) {
  let e = {};
  for (let n of globalThis.Object.getOwnPropertyNames(r)) e[n] = se(r[n], t);
  return e;
}
function em(r, t) {
  return tm(r.properties, t);
}
function Hi(r, t) {
  let e = em(r, t);
  return y(e);
}
function nm(r, t) {
  return t.map((e) => (k(e) ? Hn(r, e.$ref) : yr(r, e)));
}
function Hn(r, t) {
  return t in r ? (k(r[t]) ? Hn(r, r[t].$ref) : yr(r, r[t])) : c();
}
function om(r) {
  return Qt(r[0]);
}
function im(r) {
  return bt(r[0], r[1]);
}
function sm(r) {
  return re(r[0]);
}
function am(r) {
  return ie(r[0]);
}
function um(r) {
  return yt(r[0], r[1]);
}
function pm(r) {
  return gt(r[0], r[1]);
}
function fm(r) {
  return se(r[0]);
}
function mm(r, t, e) {
  let n = nm(r, e);
  return t === "Awaited"
    ? om(n)
    : t === "Index"
      ? im(n)
      : t === "KeyOf"
        ? sm(n)
        : t === "Partial"
          ? am(n)
          : t === "Omit"
            ? um(n)
            : t === "Pick"
              ? pm(n)
              : t === "Required"
                ? fm(n)
                : c();
}
function cm(r, t) {
  return qt(yr(r, t));
}
function dm(r, t) {
  return Xt(yr(r, t));
}
function lm(r, t, e) {
  return zt(Pe(r, t), yr(r, e));
}
function Im(r, t, e) {
  return Yr(Pe(r, t), yr(r, e));
}
function bm(r, t) {
  return rr(Pe(r, t));
}
function xm(r, t) {
  return Jt(yr(r, t));
}
function hm(r, t) {
  return R(
    globalThis.Object.keys(t).reduce(
      (e, n) => ({ ...e, [n]: yr(r, t[n]) }),
      {},
    ),
  );
}
function ym(r, t) {
  let [e, n] = [yr(r, cn(t)), mn(t)],
    o = Vt(t);
  return ((o.patternProperties[n] = e), o);
}
function gm(r, t) {
  return k(t) ? { ...Hn(r, t.$ref), [_]: t[_] } : t;
}
function Om(r, t) {
  return wr(Pe(r, t));
}
function Fm(r, t) {
  return F(Pe(r, t));
}
function Pe(r, t) {
  return t.map((e) => yr(r, e));
}
function yr(r, t) {
  return ur(t)
    ? s(yr(r, E(t, [H])), t)
    : Dt(t)
      ? s(yr(r, E(t, [Hr])), t)
      : ft(t)
        ? s(gm(r, t), t)
        : Cr(t)
          ? s(cm(r, t.items), t)
          : Rt(t)
            ? s(dm(r, t.items), t)
            : Kr(t)
              ? s(mm(r, t.target, t.parameters))
              : Lr(t)
                ? s(lm(r, t.parameters, t.returns), t)
                : Gr(t)
                  ? s(Im(r, t.parameters, t.returns), t)
                  : G(t)
                    ? s(bm(r, t.allOf), t)
                    : Nt(t)
                      ? s(xm(r, t.items), t)
                      : B(t)
                        ? s(hm(r, t.properties), t)
                        : Ut(t)
                          ? s(ym(r, t))
                          : hr(t)
                            ? s(Om(r, t.items || []), t)
                            : x(t)
                              ? s(Fm(r, t.anyOf), t)
                              : t;
}
function Tm(r, t) {
  return t in r ? yr(r, r[t]) : c();
}
function Wi(r) {
  return globalThis.Object.getOwnPropertyNames(r).reduce(
    (t, e) => ({ ...t, [e]: Tm(r, e) }),
    {},
  );
}
class Yi {
  constructor(r) {
    let t = Wi(r),
      e = this.WithIdentifiers(t);
    this.$defs = e;
  }
  Import(r, t) {
    let e = { ...this.$defs, [r]: s(this.$defs[r], t) };
    return s({ [u]: "Import", $defs: e, $ref: r });
  }
  WithIdentifiers(r) {
    return globalThis.Object.getOwnPropertyNames(r).reduce(
      (t, e) => ({ ...t, [e]: { ...r[e], $id: e } }),
      {},
    );
  }
}
function Ji(r) {
  return new Yi(r);
}
function Qi(r, t) {
  return s({ [u]: "Not", not: r }, t);
}
function vi(r, t) {
  return Gr(r) ? wr(r.parameters, t) : c();
}
var Rm = 0;
function rs(r, t = {}) {
  if (U(t.$id)) t.$id = `T${Rm++}`;
  let e = Vt(r({ [u]: "This", $ref: `${t.$id}` }));
  return ((e.$id = t.$id), s({ [Wr]: "Recursive", ...e }, t));
}
function ts(r, t) {
  let e = A(r) ? new globalThis.RegExp(r) : r;
  return s(
    { [u]: "RegExp", type: "RegExp", source: e.source, flags: e.flags },
    t,
  );
}
function wm(r) {
  return G(r) ? r.allOf : x(r) ? r.anyOf : hr(r) ? (r.items ?? []) : [];
}
function es(r) {
  return wm(r);
}
function ns(r, t) {
  return Gr(r) ? s(r.returns, t) : c(t);
}
class os {
  constructor(r) {
    this.schema = r;
  }
  Decode(r) {
    return new is(this.schema, r);
  }
}
class is {
  constructor(r, t) {
    ((this.schema = r), (this.decode = t));
  }
  EncodeTransform(r, t) {
    let o = {
      Encode: (i) => t[_].Encode(r(i)),
      Decode: (i) => this.decode(t[_].Decode(i)),
    };
    return { ...t, [_]: o };
  }
  EncodeSchema(r, t) {
    let e = { Decode: this.decode, Encode: r };
    return { ...t, [_]: e };
  }
  Encode(r) {
    return ft(this.schema)
      ? this.EncodeTransform(r, this.schema)
      : this.EncodeSchema(r, this.schema);
  }
}
function ss(r) {
  return new os(r);
}
function as(r = {}) {
  return s({ [u]: r[u] ?? "Unsafe" }, r);
}
function us(r) {
  return s({ [u]: "Void", type: "void" }, r);
}
var J = Wn;
class ps extends K {
  constructor(r) {
    super(`Unable to dereference schema with $id '${r.$ref}'`);
    this.schema = r;
  }
}
function Nm(r, t) {
  let e = t.find((n) => n.$id === r.$ref);
  if (e === void 0) throw new ps(r);
  return Pr(e, t);
}
function ae(r, t) {
  if (!zr(r.$id) || t.some((e) => e.$id === r.$id)) return t;
  return (t.push(r), t);
}
function Pr(r, t) {
  return r[u] === "This" || r[u] === "Ref" ? Nm(r, t) : r;
}
class fs extends K {
  constructor(r) {
    super("Unable to hash value");
    this.value = r;
  }
}
var gr;
(function (r) {
  ((r[(r.Undefined = 0)] = "Undefined"),
    (r[(r.Null = 1)] = "Null"),
    (r[(r.Boolean = 2)] = "Boolean"),
    (r[(r.Number = 3)] = "Number"),
    (r[(r.String = 4)] = "String"),
    (r[(r.Object = 5)] = "Object"),
    (r[(r.Array = 6)] = "Array"),
    (r[(r.Date = 7)] = "Date"),
    (r[(r.Uint8Array = 8)] = "Uint8Array"),
    (r[(r.Symbol = 9)] = "Symbol"),
    (r[(r.BigInt = 10)] = "BigInt"));
})(gr || (gr = {}));
var ue = BigInt("14695981039346656037"),
  [Am, Um] = [BigInt("1099511628211"), BigInt("18446744073709551616")],
  Pm = Array.from({ length: 256 }).map((r, t) => BigInt(t)),
  ms = new Float64Array(1),
  cs = new DataView(ms.buffer),
  ds = new Uint8Array(ms.buffer);
function* Sm(r) {
  let t = r === 0 ? 1 : Math.ceil(Math.floor(Math.log2(r) + 1) / 8);
  for (let e = 0; e < t; e++) yield (r >> (8 * (t - 1 - e))) & 255;
}
function Cm(r) {
  er(gr.Array);
  for (let t of r) pe(t);
}
function Km(r) {
  (er(gr.Boolean), er(r ? 1 : 0));
}
function Lm(r) {
  (er(gr.BigInt), cs.setBigInt64(0, r));
  for (let t of ds) er(t);
}
function Gm(r) {
  (er(gr.Date), pe(r.getTime()));
}
function jm(r) {
  er(gr.Null);
}
function $m(r) {
  (er(gr.Number), cs.setFloat64(0, r));
  for (let t of ds) er(t);
}
function Em(r) {
  er(gr.Object);
  for (let t of globalThis.Object.getOwnPropertyNames(r).sort())
    (pe(t), pe(r[t]));
}
function Mm(r) {
  er(gr.String);
  for (let t = 0; t < r.length; t++) for (let e of Sm(r.charCodeAt(t))) er(e);
}
function km(r) {
  (er(gr.Symbol), pe(r.description));
}
function Vm(r) {
  er(gr.Uint8Array);
  for (let t = 0; t < r.length; t++) er(r[t]);
}
function Bm(r) {
  return er(gr.Undefined);
}
function pe(r) {
  if (Tr(r)) return Cm(r);
  if (fe(r)) return Km(r);
  if (me(r)) return Lm(r);
  if (Bt(r)) return Gm(r);
  if (Tt(r)) return jm(r);
  if (lr(r)) return $m(r);
  if (or(r)) return Em(r);
  if (zr(r)) return Mm(r);
  if (ce(r)) return km(r);
  if (Me(r)) return Vm(r);
  if (Ft(r)) return Bm(r);
  throw new fs(r);
}
function er(r) {
  ((ue = ue ^ Pm[r]), (ue = (ue * Am) % Um));
}
function ls(r) {
  return ((ue = BigInt("14695981039346656037")), pe(r), ue);
}
class Is extends K {
  constructor(r) {
    super("Unknown type");
    this.schema = r;
  }
}
function Dm(r) {
  return r[u] === "Any" || r[u] === "Unknown";
}
function d(r) {
  return r !== void 0;
}
function _m(r, t, e) {
  return !0;
}
function qm(r, t, e) {
  return !0;
}
function Xm(r, t, e) {
  if (!Tr(e)) return !1;
  if (d(r.minItems) && !(e.length >= r.minItems)) return !1;
  if (d(r.maxItems) && !(e.length <= r.maxItems)) return !1;
  for (let i of e) if (!z(r.items, t, i)) return !1;
  if (
    r.uniqueItems === !0 &&
    !(function () {
      let i = new Set();
      for (let p of e) {
        let f = ls(p);
        if (i.has(f)) return !1;
        else i.add(f);
      }
      return !0;
    })()
  )
    return !1;
  if (!(d(r.contains) || lr(r.minContains) || lr(r.maxContains))) return !0;
  let n = d(r.contains) ? r.contains : c(),
    o = e.reduce((i, p) => (z(n, t, p) ? i + 1 : i), 0);
  if (o === 0) return !1;
  if (lr(r.minContains) && o < r.minContains) return !1;
  if (lr(r.maxContains) && o > r.maxContains) return !1;
  return !0;
}
function zm(r, t, e) {
  return mo(e);
}
function Zm(r, t, e) {
  if (!me(e)) return !1;
  if (d(r.exclusiveMaximum) && !(e < r.exclusiveMaximum)) return !1;
  if (d(r.exclusiveMinimum) && !(e > r.exclusiveMinimum)) return !1;
  if (d(r.maximum) && !(e <= r.maximum)) return !1;
  if (d(r.minimum) && !(e >= r.minimum)) return !1;
  if (d(r.multipleOf) && e % r.multipleOf !== BigInt(0)) return !1;
  return !0;
}
function Hm(r, t, e) {
  return fe(e);
}
function Wm(r, t, e) {
  return z(r.returns, t, e.prototype);
}
function Ym(r, t, e) {
  if (!Bt(e)) return !1;
  if (
    d(r.exclusiveMaximumTimestamp) &&
    !(e.getTime() < r.exclusiveMaximumTimestamp)
  )
    return !1;
  if (
    d(r.exclusiveMinimumTimestamp) &&
    !(e.getTime() > r.exclusiveMinimumTimestamp)
  )
    return !1;
  if (d(r.maximumTimestamp) && !(e.getTime() <= r.maximumTimestamp)) return !1;
  if (d(r.minimumTimestamp) && !(e.getTime() >= r.minimumTimestamp)) return !1;
  if (d(r.multipleOfTimestamp) && e.getTime() % r.multipleOfTimestamp !== 0)
    return !1;
  return !0;
}
function Jm(r, t, e) {
  return ke(e);
}
function Qm(r, t, e) {
  let n = globalThis.Object.values(r.$defs),
    o = r.$defs[r.$ref];
  return z(o, [...t, ...n], e);
}
function vm(r, t, e) {
  if (!ho(e)) return !1;
  if (d(r.exclusiveMaximum) && !(e < r.exclusiveMaximum)) return !1;
  if (d(r.exclusiveMinimum) && !(e > r.exclusiveMinimum)) return !1;
  if (d(r.maximum) && !(e <= r.maximum)) return !1;
  if (d(r.minimum) && !(e >= r.minimum)) return !1;
  if (d(r.multipleOf) && e % r.multipleOf !== 0) return !1;
  return !0;
}
function rc(r, t, e) {
  let n = r.allOf.every((o) => z(o, t, e));
  if (r.unevaluatedProperties === !1) {
    let o = new RegExp(Mn(r)),
      i = Object.getOwnPropertyNames(e).every((p) => o.test(p));
    return n && i;
  } else if (ir(r.unevaluatedProperties)) {
    let o = new RegExp(Mn(r)),
      i = Object.getOwnPropertyNames(e).every(
        (p) => o.test(p) || z(r.unevaluatedProperties, t, e[p]),
      );
    return n && i;
  } else return n;
}
function tc(r, t, e) {
  return co(e);
}
function ec(r, t, e) {
  return e === r.const;
}
function nc(r, t, e) {
  return !1;
}
function oc(r, t, e) {
  return !z(r.not, t, e);
}
function ic(r, t, e) {
  return Tt(e);
}
function sc(r, t, e) {
  if (!Zr.IsNumberLike(e)) return !1;
  if (d(r.exclusiveMaximum) && !(e < r.exclusiveMaximum)) return !1;
  if (d(r.exclusiveMinimum) && !(e > r.exclusiveMinimum)) return !1;
  if (d(r.minimum) && !(e >= r.minimum)) return !1;
  if (d(r.maximum) && !(e <= r.maximum)) return !1;
  if (d(r.multipleOf) && e % r.multipleOf !== 0) return !1;
  return !0;
}
function ac(r, t, e) {
  if (!Zr.IsObjectLike(e)) return !1;
  if (
    d(r.minProperties) &&
    !(Object.getOwnPropertyNames(e).length >= r.minProperties)
  )
    return !1;
  if (
    d(r.maxProperties) &&
    !(Object.getOwnPropertyNames(e).length <= r.maxProperties)
  )
    return !1;
  let n = Object.getOwnPropertyNames(r.properties);
  for (let o of n) {
    let i = r.properties[o];
    if (r.required && r.required.includes(o)) {
      if (!z(i, t, e[o])) return !1;
      if ((Ae(i) || Dm(i)) && !(o in e)) return !1;
    } else if (Zr.IsExactOptionalProperty(e, o) && !z(i, t, e[o])) return !1;
  }
  if (r.additionalProperties === !1) {
    let o = Object.getOwnPropertyNames(e);
    if (r.required && r.required.length === n.length && o.length === n.length)
      return !0;
    else return o.every((i) => n.includes(i));
  } else if (typeof r.additionalProperties === "object")
    return Object.getOwnPropertyNames(e).every(
      (i) => n.includes(i) || z(r.additionalProperties, t, e[i]),
    );
  else return !0;
}
function uc(r, t, e) {
  return lo(e);
}
function pc(r, t, e) {
  if (!Zr.IsRecordLike(e)) return !1;
  if (
    d(r.minProperties) &&
    !(Object.getOwnPropertyNames(e).length >= r.minProperties)
  )
    return !1;
  if (
    d(r.maxProperties) &&
    !(Object.getOwnPropertyNames(e).length <= r.maxProperties)
  )
    return !1;
  let [n, o] = Object.entries(r.patternProperties)[0],
    i = new RegExp(n),
    p = Object.entries(e).every(([h, Q]) => (i.test(h) ? z(o, t, Q) : !0)),
    f =
      typeof r.additionalProperties === "object"
        ? Object.entries(e).every(([h, Q]) =>
            !i.test(h) ? z(r.additionalProperties, t, Q) : !0,
          )
        : !0,
    M =
      r.additionalProperties === !1
        ? Object.getOwnPropertyNames(e).every((h) => i.test(h))
        : !0;
  return p && f && M;
}
function fc(r, t, e) {
  return z(Pr(r, t), t, e);
}
function mc(r, t, e) {
  let n = new RegExp(r.source, r.flags);
  if (d(r.minLength)) {
    if (!(e.length >= r.minLength)) return !1;
  }
  if (d(r.maxLength)) {
    if (!(e.length <= r.maxLength)) return !1;
  }
  return n.test(e);
}
function cc(r, t, e) {
  if (!zr(e)) return !1;
  if (d(r.minLength)) {
    if (!(e.length >= r.minLength)) return !1;
  }
  if (d(r.maxLength)) {
    if (!(e.length <= r.maxLength)) return !1;
  }
  if (d(r.pattern)) {
    if (!new RegExp(r.pattern).test(e)) return !1;
  }
  if (d(r.format)) {
    if (!Ia(r.format)) return !1;
    return ba(r.format)(e);
  }
  return !0;
}
function dc(r, t, e) {
  return ce(e);
}
function lc(r, t, e) {
  return zr(e) && new RegExp(r.pattern).test(e);
}
function Ic(r, t, e) {
  return z(Pr(r, t), t, e);
}
function bc(r, t, e) {
  if (!Tr(e)) return !1;
  if (r.items === void 0 && e.length !== 0) return !1;
  if (e.length !== r.maxItems) return !1;
  if (!r.items) return !0;
  for (let n = 0; n < r.items.length; n++)
    if (!z(r.items[n], t, e[n])) return !1;
  return !0;
}
function xc(r, t, e) {
  return Ft(e);
}
function hc(r, t, e) {
  return r.anyOf.some((n) => z(n, t, e));
}
function yc(r, t, e) {
  if (!Me(e)) return !1;
  if (d(r.maxByteLength) && !(e.length <= r.maxByteLength)) return !1;
  if (d(r.minByteLength) && !(e.length >= r.minByteLength)) return !1;
  return !0;
}
function gc(r, t, e) {
  return !0;
}
function Oc(r, t, e) {
  return Zr.IsVoidLike(e);
}
function Fc(r, t, e) {
  if (!Sn(r[u])) return !1;
  return xa(r[u])(r, e);
}
function z(r, t, e) {
  let n = d(r.$id) ? ae(r, t) : t,
    o = r;
  switch (o[u]) {
    case "Any":
      return _m(o, n, e);
    case "Argument":
      return qm(o, n, e);
    case "Array":
      return Xm(o, n, e);
    case "AsyncIterator":
      return zm(o, n, e);
    case "BigInt":
      return Zm(o, n, e);
    case "Boolean":
      return Hm(o, n, e);
    case "Constructor":
      return Wm(o, n, e);
    case "Date":
      return Ym(o, n, e);
    case "Function":
      return Jm(o, n, e);
    case "Import":
      return Qm(o, n, e);
    case "Integer":
      return vm(o, n, e);
    case "Intersect":
      return rc(o, n, e);
    case "Iterator":
      return tc(o, n, e);
    case "Literal":
      return ec(o, n, e);
    case "Never":
      return nc(o, n, e);
    case "Not":
      return oc(o, n, e);
    case "Null":
      return ic(o, n, e);
    case "Number":
      return sc(o, n, e);
    case "Object":
      return ac(o, n, e);
    case "Promise":
      return uc(o, n, e);
    case "Record":
      return pc(o, n, e);
    case "Ref":
      return fc(o, n, e);
    case "RegExp":
      return mc(o, n, e);
    case "String":
      return cc(o, n, e);
    case "Symbol":
      return dc(o, n, e);
    case "TemplateLiteral":
      return lc(o, n, e);
    case "This":
      return Ic(o, n, e);
    case "Tuple":
      return bc(o, n, e);
    case "Undefined":
      return xc(o, n, e);
    case "Union":
      return hc(o, n, e);
    case "Uint8Array":
      return yc(o, n, e);
    case "Unknown":
      return gc(o, n, e);
    case "Void":
      return Oc(o, n, e);
    default:
      if (!Sn(o[u])) throw new Is(o);
      return Fc(o, n, e);
  }
}
function Z(...r) {
  return r.length === 3 ? z(r[0], r[1], r[2]) : z(r[0], [], r[1]);
}
function Tc(r) {
  let t = {};
  for (let e of Object.getOwnPropertyNames(r)) t[e] = sr(r[e]);
  for (let e of Object.getOwnPropertySymbols(r)) t[e] = sr(r[e]);
  return t;
}
function Rc(r) {
  return r.map((t) => sr(t));
}
function wc(r) {
  return r.slice();
}
function Nc(r) {
  return new Map(sr([...r.entries()]));
}
function Ac(r) {
  return new Set(sr([...r.entries()]));
}
function Uc(r) {
  return new Date(r.toISOString());
}
function Pc(r) {
  return r;
}
function sr(r) {
  if (Tr(r)) return Rc(r);
  if (Bt(r)) return Uc(r);
  if (xo(r)) return wc(r);
  if (Io(r)) return Nc(r);
  if (bo(r)) return Ac(r);
  if (or(r)) return Tc(r);
  if (yo(r)) return Pc(r);
  throw Error("ValueClone: Unable to clone value");
}
class Sr extends K {
  constructor(r, t) {
    super(t);
    this.schema = r;
  }
}
function g(r) {
  return ke(r) ? r() : sr(r);
}
function Sc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return {};
}
function Cc(r, t) {
  return {};
}
function Kc(r, t) {
  if (r.uniqueItems === !0 && !l(r, "default"))
    throw new Sr(
      r,
      "Array with the uniqueItems constraint requires a default value",
    );
  else if ("contains" in r && !l(r, "default"))
    throw new Sr(
      r,
      "Array with the contains constraint requires a default value",
    );
  else if ("default" in r) return g(r.default);
  else if (r.minItems !== void 0)
    return Array.from({ length: r.minItems }).map((e) => Or(r.items, t));
  else return [];
}
function Lc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return (async function* () {})();
}
function Gc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return BigInt(0);
}
function jc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return !1;
}
function $c(r, t) {
  if (l(r, "default")) return g(r.default);
  else {
    let e = Or(r.returns, t);
    if (typeof e === "object" && !Array.isArray(e))
      return class {
        constructor() {
          for (let [n, o] of Object.entries(e)) {
            let i = this;
            i[n] = o;
          }
        }
      };
    else return class {};
  }
}
function Ec(r, t) {
  if (l(r, "default")) return g(r.default);
  else if (r.minimumTimestamp !== void 0) return new Date(r.minimumTimestamp);
  else return new Date();
}
function Mc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return () => Or(r.returns, t);
}
function kc(r, t) {
  let e = globalThis.Object.values(r.$defs),
    n = r.$defs[r.$ref];
  return Or(n, [...t, ...e]);
}
function Vc(r, t) {
  if (l(r, "default")) return g(r.default);
  else if (r.minimum !== void 0) return r.minimum;
  else return 0;
}
function Bc(r, t) {
  if (l(r, "default")) return g(r.default);
  else {
    let e = r.allOf.reduce((n, o) => {
      let i = Or(o, t);
      return typeof i === "object" ? { ...n, ...i } : i;
    }, {});
    if (!Z(r, t, e))
      throw new Sr(
        r,
        "Intersect produced invalid value. Consider using a default value.",
      );
    return e;
  }
}
function Dc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return (function* () {})();
}
function _c(r, t) {
  if (l(r, "default")) return g(r.default);
  else return r.const;
}
function qc(r, t) {
  if (l(r, "default")) return g(r.default);
  else
    throw new Sr(
      r,
      "Never types cannot be created. Consider using a default value.",
    );
}
function Xc(r, t) {
  if (l(r, "default")) return g(r.default);
  else throw new Sr(r, "Not types must have a default value");
}
function zc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return null;
}
function Zc(r, t) {
  if (l(r, "default")) return g(r.default);
  else if (r.minimum !== void 0) return r.minimum;
  else return 0;
}
function Hc(r, t) {
  if (l(r, "default")) return g(r.default);
  else {
    let e = new Set(r.required),
      n = {};
    for (let [o, i] of Object.entries(r.properties)) {
      if (!e.has(o)) continue;
      n[o] = Or(i, t);
    }
    return n;
  }
}
function Wc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return Promise.resolve(Or(r.item, t));
}
function Yc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return {};
}
function Jc(r, t) {
  if (l(r, "default")) return g(r.default);
  else return Or(Pr(r, t), t);
}
function Qc(r, t) {
  if (l(r, "default")) return g(r.default);
  else
    throw new Sr(
      r,
      "RegExp types cannot be created. Consider using a default value.",
    );
}
function vc(r, t) {
  if (r.pattern !== void 0)
    if (!l(r, "default"))
      throw new Sr(
        r,
        "String types with patterns must specify a default value",
      );
    else return g(r.default);
  else if (r.format !== void 0)
    if (!l(r, "default"))
      throw new Sr(r, "String types with formats must specify a default value");
    else return g(r.default);
  else if (l(r, "default")) return g(r.default);
  else if (r.minLength !== void 0)
    return Array.from({ length: r.minLength })
      .map(() => " ")
      .join("");
  else return "";
}
function rd(r, t) {
  if (l(r, "default")) return g(r.default);
  else if ("value" in r) return Symbol.for(r.value);
  else return Symbol();
}
function td(r, t) {
  if (l(r, "default")) return g(r.default);
  if (!We(r))
    throw new Sr(
      r,
      "Can only create template literals that produce a finite variants. Consider using a default value.",
    );
  return Wt(r)[0];
}
function ed(r, t) {
  if (bs++ > fd)
    throw new Sr(
      r,
      "Cannot create recursive type as it appears possibly infinite. Consider using a default.",
    );
  if (l(r, "default")) return g(r.default);
  else return Or(Pr(r, t), t);
}
function nd(r, t) {
  if (l(r, "default")) return g(r.default);
  if (r.items === void 0) return [];
  else
    return Array.from({ length: r.minItems }).map((e, n) => Or(r.items[n], t));
}
function od(r, t) {
  if (l(r, "default")) return g(r.default);
  else return;
}
function id(r, t) {
  if (l(r, "default")) return g(r.default);
  else if (r.anyOf.length === 0)
    throw Error("ValueCreate.Union: Cannot create Union with zero variants");
  else return Or(r.anyOf[0], t);
}
function sd(r, t) {
  if (l(r, "default")) return g(r.default);
  else if (r.minByteLength !== void 0) return new Uint8Array(r.minByteLength);
  else return new Uint8Array(0);
}
function ad(r, t) {
  if (l(r, "default")) return g(r.default);
  else return {};
}
function ud(r, t) {
  if (l(r, "default")) return g(r.default);
  else return;
}
function pd(r, t) {
  if (l(r, "default")) return g(r.default);
  else throw Error("User defined types must specify a default value");
}
function Or(r, t) {
  let e = ae(r, t),
    n = r;
  switch (n[u]) {
    case "Any":
      return Sc(n, e);
    case "Argument":
      return Cc(n, e);
    case "Array":
      return Kc(n, e);
    case "AsyncIterator":
      return Lc(n, e);
    case "BigInt":
      return Gc(n, e);
    case "Boolean":
      return jc(n, e);
    case "Constructor":
      return $c(n, e);
    case "Date":
      return Ec(n, e);
    case "Function":
      return Mc(n, e);
    case "Import":
      return kc(n, e);
    case "Integer":
      return Vc(n, e);
    case "Intersect":
      return Bc(n, e);
    case "Iterator":
      return Dc(n, e);
    case "Literal":
      return _c(n, e);
    case "Never":
      return qc(n, e);
    case "Not":
      return Xc(n, e);
    case "Null":
      return zc(n, e);
    case "Number":
      return Zc(n, e);
    case "Object":
      return Hc(n, e);
    case "Promise":
      return Wc(n, e);
    case "Record":
      return Yc(n, e);
    case "Ref":
      return Jc(n, e);
    case "RegExp":
      return Qc(n, e);
    case "String":
      return vc(n, e);
    case "Symbol":
      return rd(n, e);
    case "TemplateLiteral":
      return td(n, e);
    case "This":
      return ed(n, e);
    case "Tuple":
      return nd(n, e);
    case "Undefined":
      return od(n, e);
    case "Union":
      return id(n, e);
    case "Uint8Array":
      return sd(n, e);
    case "Unknown":
      return ad(n, e);
    case "Void":
      return ud(n, e);
    default:
      if (!Sn(n[u])) throw new Sr(n, "Unknown type");
      return pd(n, e);
  }
}
var fd = 512,
  bs = 0;
function _r(...r) {
  return ((bs = 0), r.length === 2 ? Or(r[0], r[1]) : Or(r[0], []));
}
class Yn extends K {
  constructor(r, t) {
    super(t);
    this.schema = r;
  }
}
function xs(r, t, e) {
  if (r[u] === "Object" && typeof e === "object" && !Tt(e)) {
    let n = r,
      o = Object.getOwnPropertyNames(e);
    return Object.entries(n.properties).reduce((p, [f, M]) => {
      let h = M[u] === "Literal" && M.const === e[f] ? 100 : 0,
        Q = Z(M, t, e[f]) ? 10 : 0,
        Et = o.includes(f) ? 1 : 0;
      return p + (h + Q + Et);
    }, 0);
  } else if (r[u] === "Union") {
    let o = r.anyOf.map((i) => Pr(i, t)).map((i) => xs(i, t, e));
    return Math.max(...o);
  } else return Z(r, t, e) ? 1 : 0;
}
function md(r, t, e) {
  let n = r.anyOf.map((p) => Pr(p, t)),
    [o, i] = [n[0], 0];
  for (let p of n) {
    let f = xs(p, t, e);
    if (f > i) ((o = p), (i = f));
  }
  return o;
}
function cd(r, t, e) {
  if ("default" in r)
    return typeof e === "function" ? r.default : sr(r.default);
  else {
    let n = md(r, t, e);
    return Jn(n, t, e);
  }
}
function dd(r, t, e) {
  return Z(r, t, e) ? sr(e) : _r(r, t);
}
function ld(r, t, e) {
  return Z(r, t, e) ? e : _r(r, t);
}
function Id(r, t, e) {
  if (Z(r, t, e)) return sr(e);
  let n = Tr(e) ? sr(e) : _r(r, t),
    o =
      lr(r.minItems) && n.length < r.minItems
        ? [...n, ...Array.from({ length: r.minItems - n.length }, () => null)]
        : n,
    p = (
      lr(r.maxItems) && o.length > r.maxItems ? o.slice(0, r.maxItems) : o
    ).map((M) => qr(r.items, t, M));
  if (r.uniqueItems !== !0) return p;
  let f = [...new Set(p)];
  if (!Z(r, t, f))
    throw new Yn(
      r,
      "Array cast produced invalid data due to uniqueItems constraint",
    );
  return f;
}
function bd(r, t, e) {
  if (Z(r, t, e)) return _r(r, t);
  let n = new Set(r.returns.required || []),
    o = function () {};
  for (let [i, p] of Object.entries(r.returns.properties)) {
    if (!n.has(i) && e.prototype[i] === void 0) continue;
    o.prototype[i] = qr(p, t, e.prototype[i]);
  }
  return o;
}
function xd(r, t, e) {
  let n = globalThis.Object.values(r.$defs),
    o = r.$defs[r.$ref];
  return qr(o, [...t, ...n], e);
}
function hs(r, t) {
  if ((or(r) && !or(t)) || (!or(r) && or(t))) return r;
  if (!or(r) || !or(t)) return t;
  return globalThis.Object.getOwnPropertyNames(r).reduce((e, n) => {
    let o = n in t ? hs(r[n], t[n]) : r[n];
    return { ...e, [n]: o };
  }, {});
}
function hd(r, t, e) {
  if (Z(r, t, e)) return e;
  let n = _r(r, t),
    o = hs(n, e);
  return Z(r, t, o) ? o : n;
}
function yd(r, t, e) {
  throw new Yn(r, "Never types cannot be cast");
}
function gd(r, t, e) {
  if (Z(r, t, e)) return e;
  if (e === null || typeof e !== "object") return _r(r, t);
  let n = new Set(r.required || []),
    o = {};
  for (let [i, p] of Object.entries(r.properties)) {
    if (!n.has(i) && e[i] === void 0) continue;
    o[i] = qr(p, t, e[i]);
  }
  if (typeof r.additionalProperties === "object") {
    let i = Object.getOwnPropertyNames(r.properties);
    for (let p of Object.getOwnPropertyNames(e)) {
      if (i.includes(p)) continue;
      o[p] = qr(r.additionalProperties, t, e[p]);
    }
  }
  return o;
}
function Od(r, t, e) {
  if (Z(r, t, e)) return sr(e);
  if (
    e === null ||
    typeof e !== "object" ||
    Array.isArray(e) ||
    e instanceof Date
  )
    return _r(r, t);
  let n = Object.getOwnPropertyNames(r.patternProperties)[0],
    o = r.patternProperties[n],
    i = {};
  for (let [p, f] of Object.entries(e)) i[p] = qr(o, t, f);
  return i;
}
function Fd(r, t, e) {
  return qr(Pr(r, t), t, e);
}
function Td(r, t, e) {
  return qr(Pr(r, t), t, e);
}
function Rd(r, t, e) {
  if (Z(r, t, e)) return sr(e);
  if (!Tr(e)) return _r(r, t);
  if (r.items === void 0) return [];
  return r.items.map((n, o) => qr(n, t, e[o]));
}
function wd(r, t, e) {
  return Z(r, t, e) ? sr(e) : cd(r, t, e);
}
function qr(r, t, e) {
  let n = zr(r.$id) ? ae(r, t) : t,
    o = r;
  switch (r[u]) {
    case "Array":
      return Id(o, n, e);
    case "Constructor":
      return bd(o, n, e);
    case "Import":
      return xd(o, n, e);
    case "Intersect":
      return hd(o, n, e);
    case "Never":
      return yd(o, n, e);
    case "Object":
      return gd(o, n, e);
    case "Record":
      return Od(o, n, e);
    case "Ref":
      return Fd(o, n, e);
    case "This":
      return Td(o, n, e);
    case "Tuple":
      return Rd(o, n, e);
    case "Union":
      return wd(o, n, e);
    case "Date":
    case "Symbol":
    case "Uint8Array":
      return dd(r, t, e);
    default:
      return ld(o, n, e);
  }
}
function Jn(...r) {
  return r.length === 3 ? qr(r[0], r[1], r[2]) : qr(r[0], [], r[1]);
}
var Se = ["action", "knowledge", "social"],
  ys = 400,
  Qn = 100;
var In = 100,
  ln = (r) => Math.round(r / 10),
  bn = (r) => r.skills.reduce((t, e) => t + e.points, 0),
  xn = (r) => ln(bn(r)),
  gs = (r, t) => t.points + xn(r),
  vn = (r) => ln(xn(r)),
  ro = (r) => Math.max(0, vn(r) - r.spent),
  Os = (r) => 400 - Se.reduce((t, e) => t + bn(r.groups[e]), 0);
function Fs(r, t) {
  if (r === 1) return "criticalSuccess";
  if (r === 100) return "criticalFailure";
  if (r <= t) return r <= ln(t) ? "criticalSuccess" : "success";
  return r > 100 - ln(100 - t) ? "criticalFailure" : "failure";
}
var Ts = (r, t) => r === "failure" && !t;
function Rs(r, t) {
  let e = r.groups[t];
  if (ro(e) === 0) return r;
  return { ...r, groups: { ...r.groups, [t]: { ...e, spent: e.spent + 1 } } };
}
var ws = (r) => ({
    ...r,
    groups: {
      action: { ...r.groups.action, spent: 0 },
      knowledge: { ...r.groups.knowledge, spent: 0 },
      social: { ...r.groups.social, spent: 0 },
    },
  }),
  Ns = (r) => (r <= 0 ? "dead" : r < 10 ? "unconscious" : "fine");
import { jsxDEV as Ce } from "react/jsx-dev-runtime";
function Ke({ value: r, onChange: t, disabled: e, label: n, className: o }) {
  return Ce(
    "input",
    {
      type: "text",
      className: o,
      value: r,
      disabled: e,
      "aria-label": n,
      onChange: (i) => t(i.currentTarget.value),
    },
    void 0,
    !1,
    void 0,
    this,
  );
}
function to({ value: r, onChange: t, disabled: e, label: n }) {
  return Ce(
    "textarea",
    {
      value: r,
      disabled: e,
      "aria-label": n,
      onChange: (o) => t(o.currentTarget.value),
    },
    void 0,
    !1,
    void 0,
    this,
  );
}
function hn({
  value: r,
  onChange: t,
  disabled: e,
  label: n,
  className: o,
  max: i,
}) {
  return Ce(
    "input",
    {
      type: "number",
      inputMode: "numeric",
      className: o,
      min: 0,
      max: i,
      value: r,
      disabled: e,
      "aria-label": n,
      onChange: (p) => {
        let f = Math.trunc(Number(p.currentTarget.value));
        t(Number.isFinite(f) ? Math.min(i, Math.max(0, f)) : 0);
      },
    },
    void 0,
    !1,
    void 0,
    this,
  );
}
function $t() {
  return Ce(
    "svg",
    {
      className: "htbah-bolt",
      viewBox: "0 0 24 24",
      "aria-hidden": "true",
      focusable: "false",
      children: Ce(
        "path",
        {
          fill: "currentColor",
          d: "M13.5 1.5 3.5 13.5h7l-1.5 9 10.5-12.5h-7z",
        },
        void 0,
        !1,
        void 0,
        this,
      ),
    },
    void 0,
    !1,
    void 0,
    this,
  );
}
import { jsxDEV as Fr } from "react/jsx-dev-runtime";
var Ad = J.Object({
    kind: J.Literal("test"),
    target: J.Integer(),
    group: J.Union(Se.map((r) => J.Literal(r))),
    flash: J.Boolean(),
  }),
  Ud = (r) => String(r).padStart(2, "0");
function As({ roll: r, children: t, sheet: e }) {
  let n = Mt(),
    [o, i] = Nd(!1),
    p = r.data;
  if (!Z(Ad, p))
    return Fr(
      "div",
      {
        className: "htbah-chat",
        children: [
          Fr(
            "p",
            { className: "htbah-chat__label", children: r.label },
            void 0,
            !1,
            void 0,
            this,
          ),
          Fr(
            "p",
            { className: "htbah-chat__result", children: t },
            void 0,
            !1,
            void 0,
            this,
          ),
        ],
      },
      void 0,
      !0,
      void 0,
      this,
    );
  let f = Fs(r.total, p.target),
    M = e ? ro(e.data.groups[p.group]) : 0;
  return Fr(
    "div",
    {
      className: `htbah-chat htbah-chat--${p.group}`,
      children: [
        Fr(
          "p",
          {
            className: "htbah-chat__label",
            children: [
              r.label,
              p.flash &&
                Fr(
                  "span",
                  {
                    className: "htbah-chat__flash",
                    children: [
                      Fr($t, {}, void 0, !1, void 0, this),
                      n("flash.name"),
                    ],
                  },
                  void 0,
                  !0,
                  void 0,
                  this,
                ),
            ],
          },
          void 0,
          !0,
          void 0,
          this,
        ),
        Fr(
          "p",
          {
            className: "htbah-chat__result",
            children: [
              Fr("strong", { children: Ud(r.total) }, void 0, !1, void 0, this),
              Fr(
                "span",
                { children: n("chat.versus", { target: p.target }) },
                void 0,
                !1,
                void 0,
                this,
              ),
            ],
          },
          void 0,
          !0,
          void 0,
          this,
        ),
        Fr(
          "p",
          {
            className: `htbah-outcome htbah-outcome--${f}`,
            children: n(`outcome.${f}`),
          },
          void 0,
          !1,
          void 0,
          this,
        ),
        e &&
          Ts(f, p.flash) &&
          M > 0 &&
          Fr(
            "button",
            {
              type: "button",
              className: "htbah-chip htbah-chip--primary htbah-chat__reroll",
              disabled: o,
              onClick: () => {
                (i(!0), e.onChange((Q) => Rs(Q, p.group)));
                let h = { ...p, flash: !0 };
                e.roll({ formula: "1d100", label: r.label, data: h });
              },
              children: [
                Fr($t, {}, void 0, !1, void 0, this),
                n("flash.use", { left: M }),
              ],
            },
            void 0,
            !0,
            void 0,
            this,
          ),
      ],
    },
    void 0,
    !0,
    void 0,
    this,
  );
}
var vr = () => J.String({ default: "" }),
  Pd = (r, t) =>
    J.Array(r, {
      minItems: t,
      maxItems: t,
      default: Array.from({ length: t }, () => _r(r)),
    }),
  Sd = 12,
  Cd = J.Object({
    name: vr(),
    points: J.Integer({ minimum: 0, maximum: 100, default: 0 }),
  }),
  eo = J.Object({
    skills: Pd(Cd, Sd),
    spent: J.Integer({ minimum: 0, maximum: 20, default: 0 }),
  }),
  Kd = J.Object({
    name: vr(),
    gender: vr(),
    age: vr(),
    build: vr(),
    religion: vr(),
    profession: vr(),
    maritalStatus: vr(),
    lifePoints: J.Integer({ minimum: 0, maximum: 100, default: 100 }),
    groups: J.Object({ action: eo, knowledge: eo, social: eo }),
    inventory: vr(),
    notes: vr(),
  }),
  no = (r) => Jn(Kd, r ?? {});
function Us(r) {
  return { ...no({}), name: r };
}
var Ps = (r) => r.name;
import { jsxDEV as V } from "react/jsx-dev-runtime";
function Ss({ group: r, data: t, onChange: e, readOnly: n, startTest: o }) {
  let i = Mt(),
    p = t.groups[r],
    f = i(`groups.${r}`),
    M = xn(p),
    h = vn(p),
    Q = Math.min(p.spent, h),
    Et = (rt) =>
      e((ar) => ({ ...ar, groups: { ...ar.groups, [r]: rt(ar.groups[r]) } })),
    oo = (rt, ar) =>
      Et((nr) => ({
        ...nr,
        skills: nr.skills.map((Xr, Le) => (Le === rt ? { ...Xr, ...ar } : Xr)),
      }));
  return V(
    "section",
    {
      className: `htbah-group htbah-group--${r}`,
      "aria-labelledby": `htbah-group-${r}`,
      children: [
        V(
          "header",
          {
            className: "htbah-group__head",
            children: [
              V(
                "h2",
                { id: `htbah-group-${r}`, children: f },
                void 0,
                !1,
                void 0,
                this,
              ),
              V(
                "button",
                {
                  type: "button",
                  className: "htbah-talent",
                  disabled: n,
                  title: i("roll.talentTitle", { name: f, value: M }),
                  onClick: () =>
                    o({
                      label: i("roll.talent", { name: f }),
                      target: M,
                      group: r,
                    }),
                  children: [
                    V(
                      "small",
                      { children: i("groups.talent") },
                      void 0,
                      !1,
                      void 0,
                      this,
                    ),
                    V("b", { children: M }, void 0, !1, void 0, this),
                  ],
                },
                void 0,
                !0,
                void 0,
                this,
              ),
              V(
                "div",
                {
                  className: "htbah-group__meta",
                  children: [
                    V(
                      "div",
                      {
                        className: "htbah-flashes",
                        role: "group",
                        "aria-label": i("flash.pool", {
                          name: f,
                          left: h - Q,
                          max: h,
                        }),
                        children: [
                          V(
                            "small",
                            { children: i("flash.short") },
                            void 0,
                            !1,
                            void 0,
                            this,
                          ),
                          h === 0 &&
                            V(
                              "span",
                              {
                                className: "htbah-flashes__none",
                                children: "–",
                              },
                              void 0,
                              !1,
                              void 0,
                              this,
                            ),
                          Array.from({ length: h }, (rt, ar) => {
                            let nr = ar < h - Q;
                            return V(
                              "button",
                              {
                                type: "button",
                                className: `htbah-flash ${nr ? "" : "htbah-flash--spent"}`,
                                disabled: n,
                                title: i(nr ? "flash.spend" : "flash.restore"),
                                "aria-label": i(
                                  nr ? "flash.spend" : "flash.restore",
                                ),
                                onClick: () =>
                                  Et((Xr) => ({
                                    ...Xr,
                                    spent: Math.max(
                                      0,
                                      Math.min(Xr.spent, h) + (nr ? 1 : -1),
                                    ),
                                  })),
                                children: V($t, {}, void 0, !1, void 0, this),
                              },
                              ar,
                              !1,
                              void 0,
                              this,
                            );
                          }),
                        ],
                      },
                      void 0,
                      !0,
                      void 0,
                      this,
                    ),
                    V(
                      "small",
                      {
                        className: "htbah-group__points",
                        children: i("groups.points", { points: bn(p) }),
                      },
                      void 0,
                      !1,
                      void 0,
                      this,
                    ),
                  ],
                },
                void 0,
                !0,
                void 0,
                this,
              ),
            ],
          },
          void 0,
          !0,
          void 0,
          this,
        ),
        V(
          "div",
          {
            className: "htbah-skills__head",
            "aria-hidden": "true",
            children: [
              V(
                "span",
                { children: i("skills.name") },
                void 0,
                !1,
                void 0,
                this,
              ),
              V(
                "span",
                { children: i("skills.points") },
                void 0,
                !1,
                void 0,
                this,
              ),
              V(
                "span",
                { children: i("skills.value") },
                void 0,
                !1,
                void 0,
                this,
              ),
            ],
          },
          void 0,
          !0,
          void 0,
          this,
        ),
        V(
          "ol",
          {
            className: "htbah-skills",
            children: p.skills.map((rt, ar) => {
              let nr = rt.name.trim(),
                Xr = gs(p, rt),
                Le = Xr > In;
              return V(
                "li",
                {
                  className: `htbah-skill ${nr ? "" : "htbah-skill--empty"}`,
                  children: [
                    V(
                      Ke,
                      {
                        value: rt.name,
                        onChange: (yn) => oo(ar, { name: yn }),
                        disabled: n,
                        label: i("skills.nameLabel", { group: f, n: ar + 1 }),
                      },
                      void 0,
                      !1,
                      void 0,
                      this,
                    ),
                    V(
                      hn,
                      {
                        className: "htbah-points",
                        value: rt.points,
                        max: In,
                        onChange: (yn) => oo(ar, { points: yn }),
                        disabled: n,
                        label: i("skills.pointsLabel", {
                          name: nr || i("skills.row", { n: ar + 1 }),
                        }),
                      },
                      void 0,
                      !1,
                      void 0,
                      this,
                    ),
                    V(
                      "button",
                      {
                        type: "button",
                        className: `htbah-value ${Le ? "htbah-value--over" : ""}`,
                        disabled: n || !nr,
                        title: nr
                          ? `${i("roll.skillTitle", { name: nr, value: Xr })}${Le ? ` · ${i("skills.over", { max: In })}` : ""}`
                          : void 0,
                        onClick: () => o({ label: nr, target: Xr, group: r }),
                        children: nr ? Xr : "",
                      },
                      void 0,
                      !1,
                      void 0,
                      this,
                    ),
                  ],
                },
                ar,
                !0,
                void 0,
                this,
              );
            }),
          },
          void 0,
          !1,
          void 0,
          this,
        ),
      ],
    },
    void 0,
    !0,
    void 0,
    this,
  );
}
import { jsxDEV as m } from "react/jsx-dev-runtime";
var Ld = ["gender", "age", "build", "religion", "profession", "maritalStatus"];
function Cs({ data: r, onChange: t, roll: e, readOnly: n }) {
  let o = Mt();
  function i(h) {
    let Q = { kind: "test", ...h, flash: !1 };
    e({ formula: "1d100", label: h.label, data: Q });
  }
  let p = (h) => ({
      value: r[h],
      disabled: n,
      onChange: (Q) => t((Et) => ({ ...Et, [h]: Q })),
    }),
    f = Os(r),
    M = Ns(r.lifePoints);
  return m(
    "div",
    {
      className: "htbah-sheet",
      children: m(
        "article",
        {
          className: "htbah-page",
          children: [
            m(
              "header",
              {
                className: "htbah-banner",
                children: [
                  m(
                    "span",
                    {
                      className: "htbah-brand",
                      "aria-hidden": "true",
                      children: [
                        "How to be a ",
                        m("b", { children: "Hero" }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                  m(
                    "label",
                    {
                      className: "htbah-name",
                      children: [
                        m(
                          "span",
                          { children: o("personal.name") },
                          void 0,
                          !1,
                          void 0,
                          this,
                        ),
                        m(Ke, { ...p("name") }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                ],
              },
              void 0,
              !0,
              void 0,
              this,
            ),
            m(
              "div",
              {
                className: "htbah-top",
                children: [
                  m(
                    "section",
                    {
                      className: "htbah-card htbah-personal",
                      "aria-label": o("personal.title"),
                      children: Ld.map((h) =>
                        m(
                          "label",
                          {
                            className: "htbah-field",
                            children: [
                              m(
                                "span",
                                { children: o(`personal.${h}`) },
                                void 0,
                                !1,
                                void 0,
                                this,
                              ),
                              m(Ke, { ...p(h) }, void 0, !1, void 0, this),
                            ],
                          },
                          h,
                          !0,
                          void 0,
                          this,
                        ),
                      ),
                    },
                    void 0,
                    !1,
                    void 0,
                    this,
                  ),
                  m(
                    "section",
                    {
                      className: `htbah-card htbah-life htbah-life--${M}`,
                      children: [
                        m(
                          "label",
                          {
                            className: "htbah-life__value",
                            children: [
                              m(
                                "span",
                                { children: o("life.title") },
                                void 0,
                                !1,
                                void 0,
                                this,
                              ),
                              m(
                                "span",
                                {
                                  className: "htbah-life__number",
                                  children: [
                                    m(
                                      hn,
                                      {
                                        value: r.lifePoints,
                                        max: Qn,
                                        disabled: n,
                                        onChange: (h) =>
                                          t((Q) => ({ ...Q, lifePoints: h })),
                                      },
                                      void 0,
                                      !1,
                                      void 0,
                                      this,
                                    ),
                                    m(
                                      "small",
                                      { children: ["/ ", Qn] },
                                      void 0,
                                      !0,
                                      void 0,
                                      this,
                                    ),
                                  ],
                                },
                                void 0,
                                !0,
                                void 0,
                                this,
                              ),
                            ],
                          },
                          void 0,
                          !0,
                          void 0,
                          this,
                        ),
                        m(
                          "div",
                          {
                            className: "htbah-life__bar",
                            "aria-hidden": "true",
                            children: m(
                              "span",
                              { style: { width: `${r.lifePoints}%` } },
                              void 0,
                              !1,
                              void 0,
                              this,
                            ),
                          },
                          void 0,
                          !1,
                          void 0,
                          this,
                        ),
                        m(
                          "p",
                          {
                            className: "htbah-life__state",
                            children: o(`life.${M}`),
                          },
                          void 0,
                          !1,
                          void 0,
                          this,
                        ),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                ],
              },
              void 0,
              !0,
              void 0,
              this,
            ),
            m(
              "div",
              {
                className: "htbah-groups",
                children: Se.map((h) =>
                  m(
                    Ss,
                    {
                      group: h,
                      data: r,
                      onChange: t,
                      readOnly: n,
                      startTest: i,
                    },
                    h,
                    !1,
                    void 0,
                    this,
                  ),
                ),
              },
              void 0,
              !1,
              void 0,
              this,
            ),
            m(
              "div",
              {
                className: "htbah-halves",
                children: [
                  m(
                    "label",
                    {
                      className: "htbah-card htbah-note",
                      children: [
                        m(
                          "span",
                          {
                            className: "htbah-card__title",
                            children: o("notes.inventory"),
                          },
                          void 0,
                          !1,
                          void 0,
                          this,
                        ),
                        m(to, { ...p("inventory") }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                  m(
                    "label",
                    {
                      className: "htbah-card htbah-note",
                      children: [
                        m(
                          "span",
                          {
                            className: "htbah-card__title",
                            children: o("notes.notes"),
                          },
                          void 0,
                          !1,
                          void 0,
                          this,
                        ),
                        m(to, { ...p("notes") }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                ],
              },
              void 0,
              !0,
              void 0,
              this,
            ),
            m(
              "footer",
              {
                className: "htbah-footer",
                children: [
                  m(
                    "p",
                    {
                      children: [
                        o("points.total"),
                        " ",
                        m("b", { children: ys }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                  m(
                    "p",
                    {
                      className: f < 0 ? "htbah-footer--over" : void 0,
                      children: [
                        o("points.left"),
                        " ",
                        m("b", { children: f }, void 0, !1, void 0, this),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                  m(
                    "button",
                    {
                      type: "button",
                      className: "htbah-chip",
                      disabled: n,
                      title: o("flash.refreshTitle"),
                      onClick: () => t(ws),
                      children: [
                        m($t, {}, void 0, !1, void 0, this),
                        o("flash.refresh"),
                      ],
                    },
                    void 0,
                    !0,
                    void 0,
                    this,
                  ),
                ],
              },
              void 0,
              !0,
              void 0,
              this,
            ),
          ],
        },
        void 0,
        !0,
        void 0,
        this,
      ),
    },
    void 0,
    !1,
    void 0,
    this,
  );
}
var oN = io({
  parse: no,
  createData: Us,
  getName: Ps,
  Sheet: Cs,
  ChatRoll: As,
});
export { oN as default };
