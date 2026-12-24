/* SDS v1.1.0 (a9cd6d6) · all · lit bundled */
var z=globalThis,O=z.ShadowRoot&&(z.ShadyCSS===void 0||z.ShadyCSS.nativeShadow)&&"adoptedStyleSheets"in Document.prototype&&"replace"in CSSStyleSheet.prototype,Q=Symbol(),pe=new WeakMap,P=class{constructor(e,t,s){if(this._$cssResult$=!0,s!==Q)throw Error("CSSResult is not constructable. Use `unsafeCSS` or `css` instead.");this.cssText=e,this.t=t}get styleSheet(){let e=this.o,t=this.t;if(O&&e===void 0){let s=t!==void 0&&t.length===1;s&&(e=pe.get(t)),e===void 0&&((this.o=e=new CSSStyleSheet).replaceSync(this.cssText),s&&pe.set(t,e))}return e}toString(){return this.cssText}},ue=a=>new P(typeof a=="string"?a:a+"",void 0,Q),h=(a,...e)=>{let t=a.length===1?a[0]:e.reduce((s,r,o)=>s+(n=>{if(n._$cssResult$===!0)return n.cssText;if(typeof n=="number")return n;throw Error("Value passed to 'css' function must be a 'css' function result: "+n+". Use 'unsafeCSS' to pass non-literal values, but take care to ensure page security.")})(r)+a[o+1],a[0]);return new P(t,a,Q)},fe=(a,e)=>{if(O)a.adoptedStyleSheets=e.map(t=>t instanceof CSSStyleSheet?t:t.styleSheet);else for(let t of e){let s=document.createElement("style"),r=z.litNonce;r!==void 0&&s.setAttribute("nonce",r),s.textContent=t.cssText,a.appendChild(s)}},ee=O?a=>a:a=>a instanceof CSSStyleSheet?(e=>{let t="";for(let s of e.cssRules)t+=s.cssText;return ue(t)})(a):a;var{is:Te,defineProperty:Re,getOwnPropertyDescriptor:Ne,getOwnPropertyNames:He,getOwnPropertySymbols:Le,getPrototypeOf:Ue}=Object,M=globalThis,be=M.trustedTypes,Be=be?be.emptyScript:"",ze=M.reactiveElementPolyfillSupport,T=(a,e)=>a,te={toAttribute(a,e){switch(e){case Boolean:a=a?Be:null;break;case Object:case Array:a=a==null?a:JSON.stringify(a)}return a},fromAttribute(a,e){let t=a;switch(e){case Boolean:t=a!==null;break;case Number:t=a===null?null:Number(a);break;case Object:case Array:try{t=JSON.parse(a)}catch{t=null}}return t}},ve=(a,e)=>!Te(a,e),me={attribute:!0,type:String,converter:te,reflect:!1,useDefault:!1,hasChanged:ve};Symbol.metadata??=Symbol("metadata"),M.litPropertyMetadata??=new WeakMap;var x=class extends HTMLElement{static addInitializer(e){this._$Ei(),(this.l??=[]).push(e)}static get observedAttributes(){return this.finalize(),this._$Eh&&[...this._$Eh.keys()]}static createProperty(e,t=me){if(t.state&&(t.attribute=!1),this._$Ei(),this.prototype.hasOwnProperty(e)&&((t=Object.create(t)).wrapped=!0),this.elementProperties.set(e,t),!t.noAccessor){let s=Symbol(),r=this.getPropertyDescriptor(e,s,t);r!==void 0&&Re(this.prototype,e,r)}}static getPropertyDescriptor(e,t,s){let{get:r,set:o}=Ne(this.prototype,e)??{get(){return this[t]},set(n){this[t]=n}};return{get:r,set(n){let b=r?.call(this);o?.call(this,n),this.requestUpdate(e,b,s)},configurable:!0,enumerable:!0}}static getPropertyOptions(e){return this.elementProperties.get(e)??me}static _$Ei(){if(this.hasOwnProperty(T("elementProperties")))return;let e=Ue(this);e.finalize(),e.l!==void 0&&(this.l=[...e.l]),this.elementProperties=new Map(e.elementProperties)}static finalize(){if(this.hasOwnProperty(T("finalized")))return;if(this.finalized=!0,this._$Ei(),this.hasOwnProperty(T("properties"))){let t=this.properties,s=[...He(t),...Le(t)];for(let r of s)this.createProperty(r,t[r])}let e=this[Symbol.metadata];if(e!==null){let t=litPropertyMetadata.get(e);if(t!==void 0)for(let[s,r]of t)this.elementProperties.set(s,r)}this._$Eh=new Map;for(let[t,s]of this.elementProperties){let r=this._$Eu(t,s);r!==void 0&&this._$Eh.set(r,t)}this.elementStyles=this.finalizeStyles(this.styles)}static finalizeStyles(e){let t=[];if(Array.isArray(e)){let s=new Set(e.flat(1/0).reverse());for(let r of s)t.unshift(ee(r))}else e!==void 0&&t.push(ee(e));return t}static _$Eu(e,t){let s=t.attribute;return s===!1?void 0:typeof s=="string"?s:typeof e=="string"?e.toLowerCase():void 0}constructor(){super(),this._$Ep=void 0,this.isUpdatePending=!1,this.hasUpdated=!1,this._$Em=null,this._$Ev()}_$Ev(){this._$ES=new Promise(e=>this.enableUpdating=e),this._$AL=new Map,this._$E_(),this.requestUpdate(),this.constructor.l?.forEach(e=>e(this))}addController(e){(this._$EO??=new Set).add(e),this.renderRoot!==void 0&&this.isConnected&&e.hostConnected?.()}removeController(e){this._$EO?.delete(e)}_$E_(){let e=new Map,t=this.constructor.elementProperties;for(let s of t.keys())this.hasOwnProperty(s)&&(e.set(s,this[s]),delete this[s]);e.size>0&&(this._$Ep=e)}createRenderRoot(){let e=this.shadowRoot??this.attachShadow(this.constructor.shadowRootOptions);return fe(e,this.constructor.elementStyles),e}connectedCallback(){this.renderRoot??=this.createRenderRoot(),this.enableUpdating(!0),this._$EO?.forEach(e=>e.hostConnected?.())}enableUpdating(e){}disconnectedCallback(){this._$EO?.forEach(e=>e.hostDisconnected?.())}attributeChangedCallback(e,t,s){this._$AK(e,s)}_$ET(e,t){let s=this.constructor.elementProperties.get(e),r=this.constructor._$Eu(e,s);if(r!==void 0&&s.reflect===!0){let o=(s.converter?.toAttribute!==void 0?s.converter:te).toAttribute(t,s.type);this._$Em=e,o==null?this.removeAttribute(r):this.setAttribute(r,o),this._$Em=null}}_$AK(e,t){let s=this.constructor,r=s._$Eh.get(e);if(r!==void 0&&this._$Em!==r){let o=s.getPropertyOptions(r),n=typeof o.converter=="function"?{fromAttribute:o.converter}:o.converter?.fromAttribute!==void 0?o.converter:te;this._$Em=r;let b=n.fromAttribute(t,o.type);this[r]=b??this._$Ej?.get(r)??b,this._$Em=null}}requestUpdate(e,t,s,r=!1,o){if(e!==void 0){let n=this.constructor;if(r===!1&&(o=this[e]),s??=n.getPropertyOptions(e),!((s.hasChanged??ve)(o,t)||s.useDefault&&s.reflect&&o===this._$Ej?.get(e)&&!this.hasAttribute(n._$Eu(e,s))))return;this.C(e,t,s)}this.isUpdatePending===!1&&(this._$ES=this._$EP())}C(e,t,{useDefault:s,reflect:r,wrapped:o},n){s&&!(this._$Ej??=new Map).has(e)&&(this._$Ej.set(e,n??t??this[e]),o!==!0||n!==void 0)||(this._$AL.has(e)||(this.hasUpdated||s||(t=void 0),this._$AL.set(e,t)),r===!0&&this._$Em!==e&&(this._$Eq??=new Set).add(e))}async _$EP(){this.isUpdatePending=!0;try{await this._$ES}catch(t){Promise.reject(t)}let e=this.scheduleUpdate();return e!=null&&await e,!this.isUpdatePending}scheduleUpdate(){return this.performUpdate()}performUpdate(){if(!this.isUpdatePending)return;if(!this.hasUpdated){if(this.renderRoot??=this.createRenderRoot(),this._$Ep){for(let[r,o]of this._$Ep)this[r]=o;this._$Ep=void 0}let s=this.constructor.elementProperties;if(s.size>0)for(let[r,o]of s){let{wrapped:n}=o,b=this[r];n!==!0||this._$AL.has(r)||b===void 0||this.C(r,void 0,o,b)}}let e=!1,t=this._$AL;try{e=this.shouldUpdate(t),e?(this.willUpdate(t),this._$EO?.forEach(s=>s.hostUpdate?.()),this.update(t)):this._$EM()}catch(s){throw e=!1,this._$EM(),s}e&&this._$AE(t)}willUpdate(e){}_$AE(e){this._$EO?.forEach(t=>t.hostUpdated?.()),this.hasUpdated||(this.hasUpdated=!0,this.firstUpdated(e)),this.updated(e)}_$EM(){this._$AL=new Map,this.isUpdatePending=!1}get updateComplete(){return this.getUpdateComplete()}getUpdateComplete(){return this._$ES}shouldUpdate(e){return!0}update(e){this._$Eq&&=this._$Eq.forEach(t=>this._$ET(t,this[t])),this._$EM()}updated(e){}firstUpdated(e){}};x.elementStyles=[],x.shadowRootOptions={mode:"open"},x[T("elementProperties")]=new Map,x[T("finalized")]=new Map,ze?.({ReactiveElement:x}),(M.reactiveElementVersions??=[]).push("2.1.2");var de=globalThis,ge=a=>a,D=de.trustedTypes,xe=D?D.createPolicy("lit-html",{createHTML:a=>a}):void 0,ke="$lit$",$=`lit$${Math.random().toFixed(9).slice(2)}$`,Ae="?"+$,Oe=`<${Ae}>`,w=document,N=()=>w.createComment(""),H=a=>a===null||typeof a!="object"&&typeof a!="function",le=Array.isArray,Me=a=>le(a)||typeof a?.[Symbol.iterator]=="function",se=`[ 	
\f\r]`,R=/<(?:(!--|\/[^a-zA-Z])|(\/?[a-zA-Z][^>\s]*)|(\/?$))/g,ye=/-->/g,$e=/>/g,_=RegExp(`>|${se}(?:([^\\s"'>=/]+)(${se}*=${se}*(?:[^ 	
\f\r"'\`<>=]|("|')|))|$)`,"g"),_e=/'/g,Se=/"/g,Ee=/^(?:script|style|textarea|title)$/i,ce=a=>(e,...t)=>({_$litType$:a,strings:e,values:t}),d=ce(1),Ge=ce(2),Xe=ce(3),k=Symbol.for("lit-noChange"),i=Symbol.for("lit-nothing"),we=new WeakMap,S=w.createTreeWalker(w,129);function Ce(a,e){if(!le(a)||!a.hasOwnProperty("raw"))throw Error("invalid template strings array");return xe!==void 0?xe.createHTML(e):e}var De=(a,e)=>{let t=a.length-1,s=[],r,o=e===2?"<svg>":e===3?"<math>":"",n=R;for(let b=0;b<t;b++){let l=a[b],m,v,p=-1,g=0;for(;g<l.length&&(n.lastIndex=g,v=n.exec(l),v!==null);)g=n.lastIndex,n===R?v[1]==="!--"?n=ye:v[1]!==void 0?n=$e:v[2]!==void 0?(Ee.test(v[2])&&(r=RegExp("</"+v[2],"g")),n=_):v[3]!==void 0&&(n=_):n===_?v[0]===">"?(n=r??R,p=-1):v[1]===void 0?p=-2:(p=n.lastIndex-v[2].length,m=v[1],n=v[3]===void 0?_:v[3]==='"'?Se:_e):n===Se||n===_e?n=_:n===ye||n===$e?n=R:(n=_,r=void 0);let y=n===_&&a[b+1].startsWith("/>")?" ":"";o+=n===R?l+Oe:p>=0?(s.push(m),l.slice(0,p)+ke+l.slice(p)+$+y):l+$+(p===-2?b:y)}return[Ce(a,o+(a[t]||"<?>")+(e===2?"</svg>":e===3?"</math>":"")),s]},L=class a{constructor({strings:e,_$litType$:t},s){let r;this.parts=[];let o=0,n=0,b=e.length-1,l=this.parts,[m,v]=De(e,t);if(this.el=a.createElement(m,s),S.currentNode=this.el.content,t===2||t===3){let p=this.el.content.firstChild;p.replaceWith(...p.childNodes)}for(;(r=S.nextNode())!==null&&l.length<b;){if(r.nodeType===1){if(r.hasAttributes())for(let p of r.getAttributeNames())if(p.endsWith(ke)){let g=v[n++],y=r.getAttribute(p).split($),B=/([.?@])?(.*)/.exec(g);l.push({type:1,index:o,name:B[2],strings:y,ctor:B[1]==="."?ae:B[1]==="?"?oe:B[1]==="@"?ie:C}),r.removeAttribute(p)}else p.startsWith($)&&(l.push({type:6,index:o}),r.removeAttribute(p));if(Ee.test(r.tagName)){let p=r.textContent.split($),g=p.length-1;if(g>0){r.textContent=D?D.emptyScript:"";for(let y=0;y<g;y++)r.append(p[y],N()),S.nextNode(),l.push({type:2,index:++o});r.append(p[g],N())}}}else if(r.nodeType===8)if(r.data===Ae)l.push({type:2,index:o});else{let p=-1;for(;(p=r.data.indexOf($,p+1))!==-1;)l.push({type:7,index:o}),p+=$.length-1}o++}}static createElement(e,t){let s=w.createElement("template");return s.innerHTML=e,s}};function E(a,e,t=a,s){if(e===k)return e;let r=s!==void 0?t._$Co?.[s]:t._$Cl,o=H(e)?void 0:e._$litDirective$;return r?.constructor!==o&&(r?._$AO?.(!1),o===void 0?r=void 0:(r=new o(a),r._$AT(a,t,s)),s!==void 0?(t._$Co??=[])[s]=r:t._$Cl=r),r!==void 0&&(e=E(a,r._$AS(a,e.values),r,s)),e}var re=class{constructor(e,t){this._$AV=[],this._$AN=void 0,this._$AD=e,this._$AM=t}get parentNode(){return this._$AM.parentNode}get _$AU(){return this._$AM._$AU}u(e){let{el:{content:t},parts:s}=this._$AD,r=(e?.creationScope??w).importNode(t,!0);S.currentNode=r;let o=S.nextNode(),n=0,b=0,l=s[0];for(;l!==void 0;){if(n===l.index){let m;l.type===2?m=new U(o,o.nextSibling,this,e):l.type===1?m=new l.ctor(o,l.name,l.strings,this,e):l.type===6&&(m=new ne(o,this,e)),this._$AV.push(m),l=s[++b]}n!==l?.index&&(o=S.nextNode(),n++)}return S.currentNode=w,r}p(e){let t=0;for(let s of this._$AV)s!==void 0&&(s.strings!==void 0?(s._$AI(e,s,t),t+=s.strings.length-2):s._$AI(e[t])),t++}},U=class a{get _$AU(){return this._$AM?._$AU??this._$Cv}constructor(e,t,s,r){this.type=2,this._$AH=i,this._$AN=void 0,this._$AA=e,this._$AB=t,this._$AM=s,this.options=r,this._$Cv=r?.isConnected??!0}get parentNode(){let e=this._$AA.parentNode,t=this._$AM;return t!==void 0&&e?.nodeType===11&&(e=t.parentNode),e}get startNode(){return this._$AA}get endNode(){return this._$AB}_$AI(e,t=this){e=E(this,e,t),H(e)?e===i||e==null||e===""?(this._$AH!==i&&this._$AR(),this._$AH=i):e!==this._$AH&&e!==k&&this._(e):e._$litType$!==void 0?this.$(e):e.nodeType!==void 0?this.T(e):Me(e)?this.k(e):this._(e)}O(e){return this._$AA.parentNode.insertBefore(e,this._$AB)}T(e){this._$AH!==e&&(this._$AR(),this._$AH=this.O(e))}_(e){this._$AH!==i&&H(this._$AH)?this._$AA.nextSibling.data=e:this.T(w.createTextNode(e)),this._$AH=e}$(e){let{values:t,_$litType$:s}=e,r=typeof s=="number"?this._$AC(e):(s.el===void 0&&(s.el=L.createElement(Ce(s.h,s.h[0]),this.options)),s);if(this._$AH?._$AD===r)this._$AH.p(t);else{let o=new re(r,this),n=o.u(this.options);o.p(t),this.T(n),this._$AH=o}}_$AC(e){let t=we.get(e.strings);return t===void 0&&we.set(e.strings,t=new L(e)),t}k(e){le(this._$AH)||(this._$AH=[],this._$AR());let t=this._$AH,s,r=0;for(let o of e)r===t.length?t.push(s=new a(this.O(N()),this.O(N()),this,this.options)):s=t[r],s._$AI(o),r++;r<t.length&&(this._$AR(s&&s._$AB.nextSibling,r),t.length=r)}_$AR(e=this._$AA.nextSibling,t){for(this._$AP?.(!1,!0,t);e!==this._$AB;){let s=ge(e).nextSibling;ge(e).remove(),e=s}}setConnected(e){this._$AM===void 0&&(this._$Cv=e,this._$AP?.(e))}},C=class{get tagName(){return this.element.tagName}get _$AU(){return this._$AM._$AU}constructor(e,t,s,r,o){this.type=1,this._$AH=i,this._$AN=void 0,this.element=e,this.name=t,this._$AM=r,this.options=o,s.length>2||s[0]!==""||s[1]!==""?(this._$AH=Array(s.length-1).fill(new String),this.strings=s):this._$AH=i}_$AI(e,t=this,s,r){let o=this.strings,n=!1;if(o===void 0)e=E(this,e,t,0),n=!H(e)||e!==this._$AH&&e!==k,n&&(this._$AH=e);else{let b=e,l,m;for(e=o[0],l=0;l<o.length-1;l++)m=E(this,b[s+l],t,l),m===k&&(m=this._$AH[l]),n||=!H(m)||m!==this._$AH[l],m===i?e=i:e!==i&&(e+=(m??"")+o[l+1]),this._$AH[l]=m}n&&!r&&this.j(e)}j(e){e===i?this.element.removeAttribute(this.name):this.element.setAttribute(this.name,e??"")}},ae=class extends C{constructor(){super(...arguments),this.type=3}j(e){this.element[this.name]=e===i?void 0:e}},oe=class extends C{constructor(){super(...arguments),this.type=4}j(e){this.element.toggleAttribute(this.name,!!e&&e!==i)}},ie=class extends C{constructor(e,t,s,r,o){super(e,t,s,r,o),this.type=5}_$AI(e,t=this){if((e=E(this,e,t,0)??i)===k)return;let s=this._$AH,r=e===i&&s!==i||e.capture!==s.capture||e.once!==s.once||e.passive!==s.passive,o=e!==i&&(s===i||r);r&&this.element.removeEventListener(this.name,this,s),o&&this.element.addEventListener(this.name,this,e),this._$AH=e}handleEvent(e){typeof this._$AH=="function"?this._$AH.call(this.options?.host??this.element,e):this._$AH.handleEvent(e)}},ne=class{constructor(e,t,s){this.element=e,this.type=6,this._$AN=void 0,this._$AM=t,this.options=s}get _$AU(){return this._$AM._$AU}_$AI(e){E(this,e)}};var Ie=de.litHtmlPolyfillSupport;Ie?.(L,U),(de.litHtmlVersions??=[]).push("3.3.3");var Pe=(a,e,t)=>{let s=t?.renderBefore??e,r=s._$litPart$;if(r===void 0){let o=t?.renderBefore??null;s._$litPart$=r=new U(e.insertBefore(N(),o),o,void 0,t??{})}return r._$AI(a),r};var he=globalThis,c=class extends x{constructor(){super(...arguments),this.renderOptions={host:this},this._$Do=void 0}createRenderRoot(){let e=super.createRenderRoot();return this.renderOptions.renderBefore??=e.firstChild,e}update(e){let t=this.render();this.hasUpdated||(this.renderOptions.isConnected=this.isConnected),super.update(e),this._$Do=Pe(t,this.renderRoot,this.renderOptions)}connectedCallback(){super.connectedCallback(),this._$Do?.setConnected(!0)}disconnectedCallback(){super.disconnectedCallback(),this._$Do?.setConnected(!1)}render(){return k}};c._$litElement$=!0,c.finalized=!0,he.litElementHydrateSupport?.({LitElement:c});var je=he.litElementPolyfillSupport;je?.({LitElement:c});(he.litElementVersions??=[]).push("4.2.2");var u=h`
  :host {
    box-sizing: border-box;
    font-family: var(--sds-font-sans, system-ui, sans-serif);
    color: var(--sds-text, #131d27);
  }

  :host([hidden]) {
    display: none !important;
  }

  *,
  *::before,
  *::after {
    box-sizing: border-box;
  }

  :focus-visible {
    outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
    outline-offset: var(--sds-focus-offset, 2px);
  }
`,A=h`
  .led {
    display: inline-block;
    width: 7px;
    height: 7px;
    border-radius: 999px;
    flex-shrink: 0;
    background: var(--sds-text-muted, #4a5d70);
  }
  .led[data-tone='ok'] {
    background: var(--sds-ok, #137a55);
  }
  .led[data-tone='warn'] {
    background: var(--sds-warn, #a86008);
  }
  .led[data-tone='err'] {
    background: var(--sds-err, #be2633);
  }
  .led[data-tone='accent'] {
    background: var(--sds-accent, #0f5ea8);
  }
`;function f(a,e){typeof customElements<"u"&&!customElements.get(a)&&customElements.define(a,e)}var I=class extends c{static properties={brand:{type:String},href:{type:String},statusLabel:{type:String,attribute:"status-label"},statusTone:{type:String,attribute:"status-tone"},flat:{type:Boolean,reflect:!0}};static styles=[u,A,h`
      :host {
        display: block;
      }

      nav {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem) var(--sds-space-4, 1rem);
        padding: var(--sds-space-2, 0.5rem) var(--sds-space-3, 0.75rem);
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-panel, 2px 2px 0 rgba(43, 59, 77, 0.24));
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
      }

      :host([flat]) nav {
        box-shadow: none;
      }

      .left,
      .right {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sds-space-2, 0.5rem) var(--sds-space-3, 0.75rem);
        min-width: 0;
      }

      .brand {
        font-weight: 700;
        color: var(--sds-text, #131d27);
        text-decoration: none;
        letter-spacing: -0.01em;
      }

      a.brand:hover {
        color: var(--sds-accent, #0f5ea8);
        text-decoration: underline;
        text-underline-offset: 3px;
      }

      .sep {
        color: var(--sds-border-strong, #6b7f94);
        user-select: none;
      }

      .links {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        gap: var(--sds-space-3, 0.75rem);
      }

      ::slotted(a) {
        color: var(--sds-link, #0f5ea8);
        text-decoration: underline;
        text-underline-offset: 3px;
        text-decoration-thickness: 1px;
      }

      ::slotted(a:hover) {
        text-decoration-thickness: 2px;
      }

      ::slotted(a[aria-current='page']) {
        color: var(--sds-text, #131d27);
        font-weight: 700;
        text-decoration: none;
        background: var(--sds-surface-subtle, #e5ecf2);
        padding: 1px 6px;
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
      }

      .status {
        display: inline-flex;
        align-items: center;
        gap: 6px;
        padding: 2px 7px;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        color: var(--sds-text-muted, #4a5d70);
      }
    `];constructor(){super(),this.brand="sds",this.href="/",this.statusLabel="",this.statusTone="ok",this.flat=!1}render(){let e=this.href?d`<a class="brand" part="brand" href=${this.href}><slot name="brand">${this.brand}</slot></a>`:d`<span class="brand" part="brand"><slot name="brand">${this.brand}</slot></span>`;return d`
      <nav part="bar" aria-label="Primary">
        <div class="left">
          ${e}
          <span class="sep" aria-hidden="true">/</span>
          <div class="links" part="links">
            <slot></slot>
          </div>
        </div>
        <div class="right" part="actions">
          ${this.statusLabel?d`
                <span class="status" part="status">
                  <span class="led" data-tone=${this.statusTone} aria-hidden="true"></span>
                  <span>${this.statusLabel}</span>
                </span>
              `:i}
          <slot name="actions"></slot>
        </div>
      </nav>
    `}};f("sds-nav",I);var j=class extends c{static properties={heading:{type:String},meta:{type:String},status:{type:String},flat:{type:Boolean,reflect:!0},padding:{type:String,reflect:!0},_hasHeaderSlot:{type:Boolean,state:!0},_hasHeaderActions:{type:Boolean,state:!0},_hasFooterSlot:{type:Boolean,state:!0}};static styles=[u,A,h`
      :host {
        display: block;
      }

      .panel {
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-panel, 2px 2px 0 rgba(43, 59, 77, 0.24));
        overflow: hidden;
      }

      :host([flat]) .panel {
        box-shadow: none;
      }

      .header {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.45rem 0.7rem;
        background: var(--sds-surface-header, #dde6ee);
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: var(--sds-leading-tight, 1.25);
        letter-spacing: 0.01em;
      }

      .header[hidden] {
        display: none;
      }

      .header-left,
      .header-right {
        display: flex;
        align-items: center;
        gap: var(--sds-space-2, 0.5rem);
        min-width: 0;
      }

      .title {
        font-weight: 600;
        color: var(--sds-text, #131d27);
      }

      .meta {
        color: var(--sds-text-muted, #4a5d70);
        font-variant-numeric: tabular-nums;
      }

      .body {
        padding: var(--sds-panel-pad, var(--sds-space-4, 1rem));
      }

      :host([padding='none']) .body {
        padding: 0;
      }

      :host([padding='sm']) .body {
        padding: var(--sds-space-3, 0.75rem);
      }

      :host([padding='lg']) .body {
        padding: var(--sds-space-6, 1.5rem);
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.55rem 0.75rem;
        background: var(--sds-surface-subtle, #e5ecf2);
        border-top: 1px solid var(--sds-border, #b3c2d1);
      }

      .footer[hidden] {
        display: none;
      }
    `];constructor(){super(),this.heading="",this.meta="",this.status="",this.flat=!1,this.padding="md",this._hasHeaderSlot=!1,this._hasHeaderActions=!1,this._hasFooterSlot=!1}_onSlotChange(e,t){let s=e.target;this[t]=s.assignedNodes({flatten:!0}).some(r=>r.nodeType===Node.ELEMENT_NODE||r.textContent&&r.textContent.trim().length>0)}render(){let e=!!(this.heading||this.meta||this.status||this._hasHeaderSlot||this._hasHeaderActions);return d`
      <section class="panel" part="panel">
        <header class="header" part="header" ?hidden=${!e}>
          <div class="header-left">
            ${this.status?d`<span class="led" data-tone=${this.status} aria-hidden="true"></span>`:i}
            ${this.heading?d`<span class="title">${this.heading}</span>`:i}
            <slot name="header" @slotchange=${t=>this._onSlotChange(t,"_hasHeaderSlot")}></slot>
          </div>
          <div class="header-right">
            ${this.meta?d`<span class="meta">${this.meta}</span>`:i}
            <slot name="header-actions" @slotchange=${t=>this._onSlotChange(t,"_hasHeaderActions")}></slot>
          </div>
        </header>

        <div class="body" part="body">
          <slot></slot>
        </div>

        <footer class="footer" part="footer" ?hidden=${!this._hasFooterSlot}>
          <slot name="footer" @slotchange=${t=>this._onSlotChange(t,"_hasFooterSlot")}></slot>
        </footer>
      </section>
    `}};f("sds-panel",j);var q=class extends c{static formAssociated=!0;static properties={variant:{type:String,reflect:!0},size:{type:String,reflect:!0},type:{type:String},disabled:{type:Boolean,reflect:!0},loading:{type:Boolean,reflect:!0},href:{type:String},target:{type:String},rel:{type:String}};static styles=[u,h`
      :host {
        display: inline-block;
      }

      .control {
        display: inline-flex;
        align-items: center;
        justify-content: center;
        gap: 0.4rem;
        padding: var(--sds-control-py, 0.375rem) var(--sds-control-px, 0.75rem);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 500;
        line-height: 1.25;
        text-decoration: none;
        white-space: nowrap;
        user-select: none;
        cursor: pointer;
        color: var(--sds-text, #131d27);
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-control, 2px 2px 0 var(--sds-border-strong, #6b7f94));
        transition:
          transform var(--sds-duration-press, 60ms) var(--sds-ease, ease),
          box-shadow var(--sds-duration-press, 60ms) var(--sds-ease, ease),
          background-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease),
          border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      :host([size='sm']) .control {
        padding: 0.22rem 0.55rem;
        font-size: var(--sds-text-xs, 0.75rem);
      }

      .control:hover:not(:disabled):not([aria-disabled='true']) {
        border-color: var(--sds-accent, #0f5ea8);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .control:active:not(:disabled):not([aria-disabled='true']) {
        box-shadow: var(--sds-shadow-control-active, 0px 0px 0 transparent);
        transform: translate(var(--sds-press-x, 2px), var(--sds-press-y, 2px));
      }

      /* Primary variant */
      :host([variant='primary']) .control {
        background: var(--sds-accent, #0f5ea8);
        color: var(--sds-accent-fg, #f8fafc);
        border-color: var(--sds-accent-hover, #0b4b88);
        box-shadow: var(--sds-shadow-control-primary, 2px 2px 0 var(--sds-shadow-color, #2b3b4d));
      }

      :host([variant='primary']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-accent-hover, #0b4b88);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      /* Danger variant */
      :host([variant='danger']) .control {
        background: var(--sds-err-subtle, #fbe3e5);
        color: var(--sds-err, #be2633);
        border-color: var(--sds-err, #be2633);
        box-shadow: 2px 2px 0 var(--sds-err, #be2633);
      }

      :host([variant='danger']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-err, #be2633);
        color: var(--sds-accent-fg, #f8fafc);
      }

      /* Ghost variant */
      :host([variant='ghost']) .control {
        background: transparent;
        border-color: transparent;
        box-shadow: none;
        color: var(--sds-text-muted, #4a5d70);
      }

      :host([variant='ghost']) .control:hover:not(:disabled):not([aria-disabled='true']) {
        background: var(--sds-surface-subtle, #e5ecf2);
        border-color: var(--sds-border, #b3c2d1);
        color: var(--sds-text, #131d27);
      }

      :host([variant='ghost']) .control:active:not(:disabled):not([aria-disabled='true']) {
        transform: translateY(1px);
      }

      /* Disabled / Loading */
      .control:disabled,
      .control[aria-disabled='true'] {
        opacity: 0.52;
        cursor: not-allowed;
        box-shadow: none;
      }

      .spinner {
        display: inline-block;
        width: 0.65rem;
        height: 0.65rem;
        border: 1.5px solid currentColor;
        border-right-color: transparent;
        border-radius: 999px;
        animation: sds-spin 650ms linear infinite;
      }

      @keyframes sds-spin {
        to {
          transform: rotate(360deg);
        }
      }

      @media (prefers-reduced-motion: reduce) {
        .spinner {
          animation: none;
        }
      }
    `];constructor(){super(),this.variant="default",this.size="md",this.type="button",this.disabled=!1,this.loading=!1,this.href="",this.target="",this.rel="",this._internals=typeof this.attachInternals=="function"?this.attachInternals():null}_handleClick(e){if(this.disabled||this.loading){e.preventDefault(),e.stopImmediatePropagation();return}!this.href&&this._internals&&this._internals.form&&(this.type==="submit"?this._internals.form.requestSubmit():this.type==="reset"&&this._internals.form.reset())}render(){let e=this.disabled||this.loading,t=d`
      ${this.loading?d`<span class="spinner" aria-hidden="true"></span>`:d`<slot name="prefix"></slot>`}
      <slot></slot>
      <slot name="suffix"></slot>
    `;if(this.href){let s=this.rel||(this.target==="_blank"?"noopener noreferrer":void 0);return d`
        <a
          class="control"
          part="control"
          href=${e?i:this.href}
          target=${this.target||i}
          rel=${s||i}
          aria-disabled=${e?"true":i}
          aria-busy=${this.loading?"true":i}
          tabindex=${e?"-1":i}
          @click=${this._handleClick}
        >
          ${t}
        </a>
      `}return d`
      <button
        class="control"
        part="control"
        type=${this.type}
        ?disabled=${e}
        aria-busy=${this.loading?"true":i}
        @click=${this._handleClick}
      >
        ${t}
      </button>
    `}};f("sds-button",q);var V=class extends c{static properties={tone:{type:String,reflect:!0},dot:{type:Boolean,reflect:!0},bracketed:{type:Boolean,reflect:!0}};static styles=[u,A,h`
      :host {
        display: inline-block;
        vertical-align: middle;
      }

      .badge {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.1rem 0.45rem;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1.35;
        font-variant-numeric: tabular-nums;
        color: var(--sds-text-muted, #4a5d70);
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        white-space: nowrap;
      }

      :host([tone='accent']) .badge {
        color: var(--sds-accent, #0f5ea8);
        background: var(--sds-accent-subtle, #e0eefb);
        border-color: color-mix(in srgb, var(--sds-accent, #0f5ea8) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='ok']) .badge {
        color: var(--sds-ok, #137a55);
        background: var(--sds-ok-subtle, #dff3eb);
        border-color: color-mix(in srgb, var(--sds-ok, #137a55) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='warn']) .badge {
        color: var(--sds-warn, #a86008);
        background: var(--sds-warn-subtle, #fbf0dc);
        border-color: color-mix(in srgb, var(--sds-warn, #a86008) 45%, var(--sds-border, #b3c2d1));
      }

      :host([tone='err']) .badge {
        color: var(--sds-err, #be2633);
        background: var(--sds-err-subtle, #fbe3e5);
        border-color: color-mix(in srgb, var(--sds-err, #be2633) 45%, var(--sds-border, #b3c2d1));
      }

      :host([bracketed]) .badge {
        background: transparent;
        border-color: transparent;
        padding: 0 0.1rem;
      }

      .bracket {
        color: var(--sds-border-strong, #6b7f94);
        user-select: none;
      }
    `];constructor(){super(),this.tone="neutral",this.dot=!1,this.bracketed=!1}render(){let e=this.tone==="neutral"?"idle":this.tone;return d`
      <span class="badge" part="badge">
        ${this.bracketed?d`<span class="bracket" aria-hidden="true">[</span>`:i}
        ${this.dot?d`<span class="led" data-tone=${e} aria-hidden="true"></span>`:i}
        <slot></slot>
        ${this.bracketed?d`<span class="bracket" aria-hidden="true">]</span>`:i}
      </span>
    `}};f("sds-badge",V);var F=class extends c{static properties={label:{type:String},value:{type:String},delta:{type:String},tone:{type:String,reflect:!0}};static styles=[u,h`
      :host {
        display: block;
      }

      .stat {
        padding: 0.55rem 0.7rem;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-radius: var(--sds-radius, 2px);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-variant-numeric: tabular-nums;
      }

      .label {
        font-size: var(--sds-text-xs, 0.75rem);
        text-transform: uppercase;
        letter-spacing: 0.05em;
        color: var(--sds-text-muted, #4a5d70);
      }

      .value {
        margin-top: 0.2rem;
        font-size: var(--sds-text-lg, 1.125rem);
        font-weight: 600;
        line-height: 1.2;
        color: var(--sds-text, #131d27);
      }

      :host([tone='accent']) .value {
        color: var(--sds-accent, #0f5ea8);
      }

      :host([tone='ok']) .value {
        color: var(--sds-ok, #137a55);
      }

      :host([tone='warn']) .value {
        color: var(--sds-warn, #a86008);
      }

      :host([tone='err']) .value {
        color: var(--sds-err, #be2633);
      }

      .delta {
        margin-top: 0.2rem;
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
      }
    `];constructor(){super(),this.label="",this.value="",this.delta="",this.tone="default"}render(){return d`
      <div class="stat" part="stat">
        ${this.label?d`<div class="label" part="label">${this.label}</div>`:i}
        <div class="value" part="value">${this.value||d`<slot></slot>`}</div>
        ${this.delta?d`<div class="delta" part="delta">${this.delta}</div>`:i}
      </div>
    `}};f("sds-stat",F);var qe=0,W=class extends c{static formAssociated=!0;static properties={name:{type:String},value:{type:String},type:{type:String},label:{type:String},placeholder:{type:String},prefix:{type:String},hint:{type:String},error:{type:String},clearable:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0},readonly:{type:Boolean,reflect:!0},required:{type:Boolean,reflect:!0}};static styles=[u,h`
      :host {
        display: block;
      }

      .field {
        display: flex;
        flex-direction: column;
        gap: 0.3rem;
      }

      label {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 600;
        color: var(--sds-text, #131d27);
      }

      .req {
        color: var(--sds-err, #be2633);
        margin-left: 2px;
      }

      .control {
        display: flex;
        align-items: center;
        background: var(--sds-surface, #f8fafc);
        border: var(--sds-border-width, 1px) solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-inset, inset 0 1px 2px rgba(43, 59, 77, 0.12));
        transition: border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      .control:focus-within {
        border-color: var(--sds-accent, #0f5ea8);
        outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
        outline-offset: 1px;
      }

      .control[data-invalid='true'] {
        border-color: var(--sds-err, #be2633);
      }

      :host([disabled]) .control {
        opacity: 0.55;
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .prefix {
        padding: 0 0.5rem;
        align-self: stretch;
        display: inline-flex;
        align-items: center;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
        background: var(--sds-surface-subtle, #e5ecf2);
        border-right: 1px solid var(--sds-border, #b3c2d1);
        user-select: none;
      }

      input {
        flex: 1 1 auto;
        min-width: 0;
        width: 100%;
        border: 0;
        background: transparent;
        color: var(--sds-text, #131d27);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1.4;
        padding: var(--sds-control-py, 0.375rem) 0.55rem;
        outline: none;
      }

      input::placeholder {
        color: var(--sds-text-muted, #4a5d70);
        opacity: 0.75;
      }

      .clear-btn {
        border: 0;
        background: transparent;
        color: var(--sds-text-muted, #4a5d70);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: 1;
        padding: 0.2rem 0.45rem;
        cursor: pointer;
      }

      .clear-btn:hover {
        color: var(--sds-text, #131d27);
      }

      .message {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
      }

      .message[data-error='true'] {
        color: var(--sds-err, #be2633);
      }
    `];constructor(){super(),this._id=`sds-input-${++qe}`,this._initialValue="",this.name="",this.value="",this.type="text",this.label="",this.placeholder="",this.prefix="",this.hint="",this.error="",this.clearable=!1,this.disabled=!1,this.readonly=!1,this.required=!1,this._internals=typeof this.attachInternals=="function"?this.attachInternals():null}connectedCallback(){super.connectedCallback(),this._initialValue=this.value}updated(e){e.has("value")&&this._internals&&this._internals.setFormValue(this.value)}formResetCallback(){this.value=this._initialValue}focus(){let e=this.renderRoot.querySelector("input");e&&e.focus()}_onInput(e){let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent("sds-input",{detail:{value:this.value},bubbles:!0,composed:!0}))}_onChange(e){let t=e.target;this.value=t.value,this.dispatchEvent(new CustomEvent("sds-change",{detail:{value:this.value},bubbles:!0,composed:!0}))}_clear(){this.value="",this.dispatchEvent(new CustomEvent("sds-input",{detail:{value:""},bubbles:!0,composed:!0})),this.dispatchEvent(new CustomEvent("sds-change",{detail:{value:""},bubbles:!0,composed:!0})),this.focus()}render(){let e=`${this._id}-msg`,t=!!(this.error||this.hint);return d`
      <div class="field" part="field">
        ${this.label?d`
              <label part="label" for=${this._id}>
                ${this.label}${this.required?d`<span class="req" aria-hidden="true">*</span>`:i}
              </label>
            `:i}

        <div class="control" part="control" data-invalid=${this.error?"true":"false"}>
          ${this.prefix?d`<span class="prefix" aria-hidden="true">${this.prefix}</span>`:i}
          <input
            part="input"
            id=${this._id}
            name=${this.name||i}
            type=${this.type}
            .value=${this.value}
            placeholder=${this.placeholder||i}
            ?disabled=${this.disabled}
            ?readonly=${this.readonly}
            ?required=${this.required}
            aria-invalid=${this.error?"true":i}
            aria-describedby=${t?e:i}
            @input=${this._onInput}
            @change=${this._onChange}
          />
          ${this.clearable&&this.value&&!this.disabled&&!this.readonly?d`
                <button
                  type="button"
                  class="clear-btn"
                  aria-label="Clear input"
                  @click=${this._clear}
                >
                  ×
                </button>
              `:i}
        </div>

        ${t?d`
              <div id=${e} class="message" part="message" data-error=${this.error?"true":"false"}>
                ${this.error||this.hint}
              </div>
            `:i}
      </div>
    `}};f("sds-input",W);var Ve=0,K=class extends c{static formAssociated=!0;static properties={checked:{type:Boolean,reflect:!0},variant:{type:String,reflect:!0},name:{type:String},value:{type:String},label:{type:String},hint:{type:String},disabled:{type:Boolean,reflect:!0}};static styles=[u,h`
      :host {
        display: inline-block;
      }

      .wrapper {
        display: inline-flex;
        align-items: flex-start;
        gap: 0.55rem;
        cursor: pointer;
        user-select: none;
      }

      :host([disabled]) .wrapper {
        opacity: 0.52;
        cursor: not-allowed;
      }

      .native {
        position: absolute;
        opacity: 0;
        width: 1px;
        height: 1px;
        margin: 0;
      }

      /* Switch track */
      .track {
        position: relative;
        flex-shrink: 0;
        margin-top: 1px;
        width: 34px;
        height: 18px;
        background: var(--sds-surface-subtle, #e5ecf2);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: var(--sds-shadow-inset, inset 0 1px 2px rgba(43, 59, 77, 0.12));
        transition: background-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease),
          border-color var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      .thumb {
        position: absolute;
        top: 2px;
        left: 2px;
        width: 12px;
        height: 12px;
        background: var(--sds-surface, #f8fafc);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: 1px;
        transition: transform var(--sds-duration-fast, 120ms) var(--sds-ease, ease);
      }

      :host([checked]) .track {
        background: var(--sds-accent, #0f5ea8);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      :host([checked]) .thumb {
        transform: translateX(16px);
        background: var(--sds-accent-fg, #f8fafc);
        border-color: var(--sds-accent-hover, #0b4b88);
      }

      /* Checkbox variant */
      :host([variant='checkbox']) .track {
        width: 16px;
        height: 16px;
        display: inline-flex;
        align-items: center;
        justify-content: center;
        background: var(--sds-surface, #f8fafc);
        box-shadow: 1px 1px 0 var(--sds-border-strong, #6b7f94);
      }

      :host([variant='checkbox'][checked]) .track {
        background: var(--sds-accent, #0f5ea8);
        border-color: var(--sds-accent-hover, #0b4b88);
        color: var(--sds-accent-fg, #f8fafc);
      }

      .check-mark {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: 11px;
        font-weight: 700;
        line-height: 1;
      }

      .native:focus-visible + .track {
        outline: var(--sds-focus-outline, 2px dotted var(--sds-accent, #0f5ea8));
        outline-offset: var(--sds-focus-offset, 2px);
      }

      .text {
        display: flex;
        flex-direction: column;
        gap: 0.1rem;
      }

      .label {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text, #131d27);
        line-height: 1.45;
      }

      .hint {
        font-size: var(--sds-text-xs, 0.75rem);
        color: var(--sds-text-muted, #4a5d70);
        line-height: 1.35;
      }
    `];constructor(){super(),this._id=`sds-switch-${++Ve}`,this._initialChecked=!1,this.checked=!1,this.variant="switch",this.name="",this.value="on",this.label="",this.hint="",this.disabled=!1,this._internals=typeof this.attachInternals=="function"?this.attachInternals():null}connectedCallback(){super.connectedCallback(),this._initialChecked=this.checked}updated(e){(e.has("checked")||e.has("value"))&&this._internals&&this._internals.setFormValue(this.checked?this.value:null)}formResetCallback(){this.checked=this._initialChecked}_onChange(e){let t=e.target;this.checked=t.checked,this.dispatchEvent(new CustomEvent("sds-change",{detail:{checked:this.checked},bubbles:!0,composed:!0}))}render(){let e=this.variant!=="checkbox";return d`
      <label class="wrapper" part="wrapper" for=${this._id}>
        <input
          id=${this._id}
          class="native"
          type="checkbox"
          role=${e?"switch":i}
          name=${this.name||i}
          .checked=${this.checked}
          ?disabled=${this.disabled}
          @change=${this._onChange}
        />
        <span class="track" part="track" aria-hidden="true">
          ${e?d`<span class="thumb"></span>`:this.checked?d`<span class="check-mark">✓</span>`:i}
        </span>
        <span class="text" part="text">
          <span class="label">${this.label||d`<slot></slot>`}</span>
          ${this.hint?d`<span class="hint">${this.hint}</span>`:i}
        </span>
      </label>
    `}};f("sds-switch",K);var J=class extends c{static properties={name:{type:String,reflect:!0},selected:{type:Boolean,reflect:!0},disabled:{type:Boolean,reflect:!0}};static styles=[u,h`
      :host {
        display: inline-block;
      }

      button {
        display: inline-flex;
        align-items: center;
        gap: 0.35rem;
        padding: 0.45rem 0.75rem;
        margin-bottom: -1px;
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 500;
        color: var(--sds-text-muted, #4a5d70);
        background: transparent;
        border: 1px solid transparent;
        border-bottom: 1px solid transparent;
        border-radius: var(--sds-radius, 2px) var(--sds-radius, 2px) 0 0;
        cursor: pointer;
        white-space: nowrap;
      }

      button:hover:not(:disabled) {
        color: var(--sds-text, #131d27);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      :host([selected]) button {
        color: var(--sds-text, #131d27);
        font-weight: 600;
        background: var(--sds-surface, #f8fafc);
        border-color: var(--sds-border, #b3c2d1);
        border-bottom-color: var(--sds-surface, #f8fafc);
        box-shadow: inset 0 2px 0 var(--sds-accent, #0f5ea8);
      }

      button:disabled {
        opacity: 0.45;
        cursor: not-allowed;
      }
    `];constructor(){super(),this.name="",this.selected=!1,this.disabled=!1}focusTab(){let e=this.renderRoot.querySelector("button");e&&e.focus()}_onClick(){this.disabled||this.dispatchEvent(new CustomEvent("sds-tab-select",{detail:{name:this.name},bubbles:!0,composed:!0}))}render(){return d`
      <button
        part="tab"
        type="button"
        role="tab"
        aria-selected=${this.selected?"true":"false"}
        tabindex=${this.selected?"0":"-1"}
        ?disabled=${this.disabled}
        @click=${this._onClick}
      >
        <slot></slot>
      </button>
    `}},G=class extends c{static properties={name:{type:String,reflect:!0},active:{type:Boolean,reflect:!0}};static styles=[u,h`
      :host {
        display: block;
      }

      :host(:not([active])) {
        display: none;
      }
    `];constructor(){super(),this.name="",this.active=!1}render(){return d`<div role="tabpanel"><slot></slot></div>`}},X=class extends c{static properties={active:{type:String,reflect:!0}};static styles=[u,h`
      :host {
        display: block;
      }

      .tablist {
        display: flex;
        flex-wrap: nowrap;
        overflow-x: auto;
        gap: 0.25rem;
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        padding: 0 0.25rem;
      }

      .panels {
        padding-top: var(--sds-space-4, 1rem);
      }
    `];constructor(){super(),this.active=""}_getTabs(){let e=this.renderRoot.querySelector('slot[name="tab"]');return e?e.assignedElements({flatten:!0}).filter(t=>t.tagName.toLowerCase()==="sds-tab"):[]}_getPanels(){let e=this.renderRoot.querySelector("slot:not([name])");return e?e.assignedElements({flatten:!0}).filter(t=>t.tagName.toLowerCase()==="sds-tab-panel"):[]}_sync(){let e=this._getTabs(),t=this._getPanels();if(!e.length)return;let r=e.find(o=>o.name===this.active&&!o.disabled)||e.find(o=>!o.disabled)||e[0];r&&this.active!==r.name&&(this.active=r.name);for(let o of e)o.selected=o.name===this.active;for(let o of t)o.active=o.name===this.active}updated(e){e.has("active")&&this._sync()}_selectTab(e){this.active!==e&&(this.active=e,this._sync(),this.dispatchEvent(new CustomEvent("sds-tab-change",{detail:{name:e},bubbles:!0,composed:!0})))}_onTabSelect(e){e.stopPropagation(),this._selectTab(e.detail.name)}_onKeyDown(e){let t=this._getTabs().filter(o=>!o.disabled);if(!t.length)return;let s=t.findIndex(o=>o.name===this.active),r=-1;if(e.key==="ArrowRight"?r=(s+1)%t.length:e.key==="ArrowLeft"?r=(s-1+t.length)%t.length:e.key==="Home"?r=0:e.key==="End"&&(r=t.length-1),r>=0){e.preventDefault();let o=t[r];this._selectTab(o.name),o.focusTab()}}render(){return d`
      <div
        class="tablist"
        part="tablist"
        role="tablist"
        @sds-tab-select=${this._onTabSelect}
        @keydown=${this._onKeyDown}
      >
        <slot name="tab" @slotchange=${this._sync}></slot>
      </div>
      <div class="panels" part="panels">
        <slot @slotchange=${this._sync}></slot>
      </div>
    `}};f("sds-tab",J);f("sds-tab-panel",G);f("sds-tabs",X);var Y=class extends c{static properties={tone:{type:String,reflect:!0},heading:{type:String},dismissible:{type:Boolean,reflect:!0}};static styles=[u,h`
      :host {
        display: block;
      }

      .callout {
        display: flex;
        align-items: flex-start;
        justify-content: space-between;
        gap: var(--sds-space-3, 0.75rem);
        padding: 0.65rem 0.85rem;
        background: var(--sds-accent-subtle, #e0eefb);
        border: 1px solid var(--sds-border, #b3c2d1);
        border-left: 3px solid var(--sds-accent, #0f5ea8);
        border-radius: var(--sds-radius, 2px);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: var(--sds-leading-snug, 1.4);
      }

      :host([tone='ok']) .callout {
        background: var(--sds-ok-subtle, #dff3eb);
        border-left-color: var(--sds-ok, #137a55);
      }

      :host([tone='warn']) .callout {
        background: var(--sds-warn-subtle, #fbf0dc);
        border-left-color: var(--sds-warn, #a86008);
      }

      :host([tone='err']) .callout {
        background: var(--sds-err-subtle, #fbe3e5);
        border-left-color: var(--sds-err, #be2633);
      }

      .content {
        min-width: 0;
        flex: 1 1 auto;
      }

      .heading {
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        font-weight: 700;
        text-transform: uppercase;
        letter-spacing: 0.04em;
        margin-bottom: 0.2rem;
        color: var(--sds-text, #131d27);
      }

      .body {
        color: var(--sds-text, #131d27);
      }

      .dismiss {
        border: 1px solid transparent;
        background: transparent;
        color: var(--sds-text-muted, #4a5d70);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-sm, 0.875rem);
        line-height: 1;
        padding: 0.15rem 0.35rem;
        border-radius: var(--sds-radius, 2px);
        cursor: pointer;
        flex-shrink: 0;
      }

      .dismiss:hover {
        color: var(--sds-text, #131d27);
        border-color: var(--sds-border, #b3c2d1);
        background: var(--sds-surface, #f8fafc);
      }
    `];constructor(){super(),this.tone="info",this.heading="",this.dismissible=!1}_dismiss(){this.hidden=!0,this.dispatchEvent(new CustomEvent("sds-dismiss",{bubbles:!0,composed:!0}))}render(){let e=this.tone==="err"||this.tone==="warn"?"alert":"status";return d`
      <div class="callout" part="callout" role=${e}>
        <div class="content">
          ${this.heading?d`<div class="heading" part="heading">${this.heading}</div>`:i}
          <div class="body"><slot></slot></div>
        </div>
        ${this.dismissible?d`
              <button
                type="button"
                class="dismiss"
                part="dismiss"
                aria-label="Dismiss notice"
                @click=${this._dismiss}
              >
                ×
              </button>
            `:i}
      </div>
    `}};f("sds-callout",Y);var Z=class extends c{static properties={open:{type:Boolean,reflect:!0},heading:{type:String},meta:{type:String},staticBackdrop:{type:Boolean,attribute:"static-backdrop"},_hasFooter:{type:Boolean,state:!0}};static styles=[u,h`
      dialog {
        width: min(520px, calc(100vw - 2rem));
        max-height: calc(100vh - 2rem);
        padding: 0;
        margin: auto;
        color: var(--sds-text, #131d27);
        background: var(--sds-surface, #f8fafc);
        border: 1px solid var(--sds-border-strong, #6b7f94);
        border-radius: var(--sds-radius, 2px);
        box-shadow: 4px 4px 0 color-mix(in srgb, var(--sds-shadow-color, #2b3b4d) 45%, transparent);
        overflow: hidden;
      }

      dialog::backdrop {
        background: color-mix(in srgb, var(--sds-glacier-950, #0e1319) 55%, transparent);
        backdrop-filter: blur(1px);
      }

      .header {
        display: flex;
        align-items: center;
        justify-content: space-between;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.5rem 0.75rem;
        background: var(--sds-surface-header, #dde6ee);
        border-bottom: 1px solid var(--sds-border, #b3c2d1);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
      }

      .title-wrap {
        display: flex;
        align-items: center;
        gap: 0.5rem;
        min-width: 0;
      }

      .title {
        font-weight: 700;
        color: var(--sds-text, #131d27);
      }

      .meta {
        color: var(--sds-text-muted, #4a5d70);
      }

      .close-btn {
        border: 1px solid var(--sds-border-strong, #6b7f94);
        background: var(--sds-surface, #f8fafc);
        color: var(--sds-text, #131d27);
        font-family: var(--sds-font-mono, ui-monospace, monospace);
        font-size: var(--sds-text-xs, 0.75rem);
        line-height: 1;
        padding: 0.2rem 0.45rem;
        border-radius: var(--sds-radius, 2px);
        cursor: pointer;
      }

      .close-btn:hover {
        border-color: var(--sds-accent, #0f5ea8);
        background: var(--sds-surface-subtle, #e5ecf2);
      }

      .body {
        padding: var(--sds-space-4, 1rem);
        overflow-y: auto;
        max-height: calc(100vh - 10rem);
      }

      .footer {
        display: flex;
        flex-wrap: wrap;
        align-items: center;
        justify-content: flex-end;
        gap: var(--sds-space-2, 0.5rem);
        padding: 0.6rem 0.75rem;
        background: var(--sds-surface-subtle, #e5ecf2);
        border-top: 1px solid var(--sds-border, #b3c2d1);
      }

      .footer[hidden] {
        display: none;
      }
    `];constructor(){super(),this.open=!1,this.heading="",this.meta="",this.staticBackdrop=!1,this._hasFooter=!1,this._closeReason="programmatic"}show(){this.open=!0}close(e="programmatic"){this._closeReason=e,this.open=!1}updated(e){if(!e.has("open"))return;let t=this.renderRoot.querySelector("dialog");t&&(this.open&&!t.open?t.showModal():!this.open&&t.open&&t.close(this._closeReason))}_onCancel(e){e.preventDefault(),this.close("escape")}_onNativeClose(){this.open&&(this.open=!1);let e=this._closeReason||"close";this._closeReason="programmatic",this.dispatchEvent(new CustomEvent("sds-close",{detail:{reason:e},bubbles:!0,composed:!0}))}_onDialogClick(e){if(this.staticBackdrop)return;let t=e.currentTarget;e.target===t&&this.close("backdrop")}_onFooterSlot(e){let t=e.target;this._hasFooter=t.assignedNodes({flatten:!0}).some(s=>s.nodeType===Node.ELEMENT_NODE||s.textContent&&s.textContent.trim().length>0)}render(){return d`
      <dialog
        part="dialog"
        aria-label=${this.heading||"Dialog"}
        @cancel=${this._onCancel}
        @close=${this._onNativeClose}
        @click=${this._onDialogClick}
      >
        <header class="header" part="header">
          <div class="title-wrap">
            ${this.heading?d`<span class="title">${this.heading}</span>`:i}
            ${this.meta?d`<span class="meta">${this.meta}</span>`:i}
          </div>
          <button
            type="button"
            class="close-btn"
            aria-label="Close dialog"
            @click=${()=>this.close("button")}
          >
            [×]
          </button>
        </header>

        <div class="body" part="body">
          <slot></slot>
        </div>

        <footer class="footer" part="footer" ?hidden=${!this._hasFooter}>
          <slot name="footer" @slotchange=${this._onFooterSlot}></slot>
        </footer>
      </dialog>
    `}};f("sds-dialog",Z);var Qt="1.1.0";export{Qt as SDS_VERSION,V as SdsBadge,q as SdsButton,Y as SdsCallout,Z as SdsDialog,W as SdsInput,I as SdsNav,j as SdsPanel,F as SdsStat,K as SdsSwitch,J as SdsTab,G as SdsTabPanel,X as SdsTabs,f as defineElement,A as sdsLedStyles,u as sdsSharedStyles};
