import{t as e}from"./jsx-runtime-2UHhqg_S.js";import{f as t,p as n}from"./index-Cpqk1FzF.js";var r=e();function i({label:e,value:n,icon:i,color:a=`admin-primary`,delta:o}){return(0,r.jsx)(t.div,{initial:{opacity:0,y:12},animate:{opacity:1,y:0},transition:{duration:.25},className:`
        bg-admin-surface
        rounded-2xl
        border
        border-admin-border
        p-5
        shadow-admin-sm
        hover:shadow-admin-md
        transition-shadow
        duration-200
      `,children:(0,r.jsxs)(`div`,{className:`flex items-start justify-between`,children:[(0,r.jsxs)(`div`,{children:[(0,r.jsx)(`p`,{className:`font-sans text-[11px] uppercase tracking-wider text-admin-text-light`,children:e}),(0,r.jsx)(`p`,{className:`font-serif text-[32px] leading-none mt-1 text-admin-text`,children:n??`—`}),o!==void 0&&(0,r.jsxs)(`p`,{className:`
                mt-1.5
                text-[11px]
                font-sans
                ${o>=0?`text-admin-success`:`text-admin-danger`}
              `,children:[o>=0?`↑`:`↓`,` `,Math.abs(o),`% this month`]})]}),i&&(0,r.jsx)(`div`,{className:`
              w-10
              h-10
              rounded-xl
              flex
              items-center
              justify-center
              bg-${a}/10
              text-${a}
            `,children:i})]})})}var a={new:`bg-blue-50 text-blue-700 border-blue-200`,pending:`bg-amber-50 text-amber-700 border-amber-200`,confirmed:`bg-emerald-50 text-emerald-700 border-emerald-200`,cancelled:`bg-red-50 text-red-700 border-red-200`,completed:`bg-purple-50 text-purple-700 border-purple-200`,draft:`bg-gray-50 text-gray-600 border-gray-200`,sent:`bg-sky-50 text-sky-700 border-sky-200`,paid:`bg-emerald-50 text-emerald-700 border-emerald-200`};function o({status:e}){return(0,r.jsx)(`span`,{className:`
        inline-flex
        items-center
        px-2
        py-0.5
        rounded-full
        border
        text-[10px]
        font-medium
        capitalize
        ${a[e?.toLowerCase()]||`bg-gray-50 text-gray-600 border-gray-200`}
      `,children:e})}function s({message:e=`No records found`,action:t}){return(0,r.jsxs)(`div`,{className:`flex flex-col items-center justify-center py-16 text-center`,children:[(0,r.jsx)(`div`,{className:`
          w-12
          h-12
          rounded-full
          bg-admin-bg
          flex
          items-center
          justify-center
          mb-4
          text-admin-border
        `,children:(0,r.jsxs)(`svg`,{width:`24`,height:`24`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`1.5`,children:[(0,r.jsx)(`circle`,{cx:`12`,cy:`12`,r:`10`}),(0,r.jsx)(`path`,{d:`M12 8v4M12 16h.01`})]})}),(0,r.jsx)(`p`,{className:`text-[13px] font-sans text-admin-text-light`,children:e}),t&&(0,r.jsx)(`div`,{className:`mt-4`,children:t})]})}function c({cols:e=5}){return(0,r.jsx)(`tr`,{className:`animate-pulse`,children:Array.from({length:e}).map((e,t)=>(0,r.jsx)(`td`,{className:`px-4 py-3`,children:(0,r.jsx)(`div`,{className:`h-3 rounded bg-admin-border w-3/4`})},t))})}function l({count:e=6,cols:t=5}){return(0,r.jsx)(r.Fragment,{children:Array.from({length:e}).map((e,n)=>(0,r.jsx)(c,{cols:t},n))})}function u({open:e,onClose:i,title:a,children:o,size:s=`md`}){return(0,r.jsx)(n,{children:e&&(0,r.jsxs)(r.Fragment,{children:[(0,r.jsx)(t.div,{initial:{opacity:0},animate:{opacity:1},exit:{opacity:0},transition:{duration:.2,ease:`easeOut`},onClick:i,"aria-hidden":`true`,className:`fixed inset-0 z-50 bg-black/50 backdrop-blur-[3px]`},`modal-overlay`),(0,r.jsx)(`div`,{className:`fixed inset-0 z-50 flex items-center justify-center p-4`,onClick:i,children:(0,r.jsxs)(t.div,{initial:{opacity:0,scale:.96,y:12},animate:{opacity:1,scale:1,y:0},exit:{opacity:0,scale:.95,y:8},transition:{duration:.22,ease:[.16,1,.3,1]},role:`dialog`,"aria-modal":`true`,"aria-labelledby":`modal-title`,onClick:e=>e.stopPropagation(),className:`
                relative
                w-full
                ${{sm:`max-w-sm`,md:`max-w-lg`,lg:`max-w-2xl`,xl:`max-w-3xl`}[s]}
                max-h-[90vh]
                bg-admin-surface
                rounded-2xl
                border
                border-admin-border
                shadow-2xl
                flex
                flex-col
                overflow-hidden
              `,children:[(0,r.jsxs)(`div`,{className:`
                flex
                items-center
                justify-between
                px-6
                py-4
                border-b
                border-admin-border
              `,children:[(0,r.jsx)(`h2`,{id:`modal-title`,className:`
                  font-serif
                  text-[22px]
                  text-admin-text
                `,children:a}),(0,r.jsx)(`button`,{type:`button`,onClick:i,"aria-label":`Close dialog`,className:`
                  p-2
                  rounded-lg
                  text-admin-text-light
                  hover:text-admin-text
                  hover:bg-admin-bg
                  transition-colors
                `,children:(0,r.jsx)(`svg`,{width:`18`,height:`18`,viewBox:`0 0 24 24`,fill:`none`,stroke:`currentColor`,strokeWidth:`2`,strokeLinecap:`round`,children:(0,r.jsx)(`path`,{d:`M18 6L6 18M6 6l12 12`})})})]}),(0,r.jsx)(`div`,{className:`flex-1 overflow-y-auto p-6`,children:o})]},`modal-dialog`)},`modal-wrapper`)]})})}function d({children:e,variant:t=`primary`,size:n=`md`,className:i=``,...a}){return(0,r.jsx)(`button`,{className:`
        
    inline-flex
    items-center
    justify-center
    gap-2
    rounded-xl
    font-medium
    transition-all
    duration-150
    disabled:opacity-50
    disabled:cursor-not-allowed
  
        ${{primary:`bg-admin-primary text-white hover:bg-admin-primary-hover`,outline:`border border-admin-border text-admin-text-mid hover:border-admin-primary hover:text-admin-primary`,danger:`bg-admin-danger text-white hover:opacity-90`,ghost:`text-admin-text-mid hover:bg-admin-bg`}[t]}
        ${{sm:`px-3 py-1.5 text-[11px]`,md:`px-4 py-2 text-[12px]`,lg:`px-5 py-2.5 text-[13px]`}[n]}
        ${i}
      `,...a,children:e})}function f({title:e,subtitle:t,actions:n}){return(0,r.jsxs)(`div`,{className:`flex items-start justify-between mb-6`,children:[(0,r.jsxs)(`div`,{children:[(0,r.jsx)(`h1`,{className:`font-serif text-[30px] text-admin-text`,children:e}),t&&(0,r.jsx)(`p`,{className:`mt-1 text-[13px] text-admin-text-light`,children:t})]}),n&&(0,r.jsx)(`div`,{className:`flex items-center gap-2`,children:n})]})}function p({label:e,error:t,className:n=``,...i}){return(0,r.jsxs)(`div`,{className:n,children:[e&&(0,r.jsx)(`label`,{className:`
            block
            mb-1.5
            text-[11px]
            uppercase
            tracking-wider
            font-medium
            text-admin-text-mid
          `,children:e}),(0,r.jsx)(`input`,{className:`
          w-full
          rounded-xl
          border
          border-admin-border
          bg-admin-surface
          px-3
          py-2
          text-[13px]
          text-admin-text
          placeholder:text-admin-text-light
          focus:outline-none
          focus:border-admin-primary
          focus:ring-1
          focus:ring-admin-primary/20
          transition-colors
        `,...i}),t&&(0,r.jsx)(`p`,{className:`mt-1 text-[11px] text-admin-danger`,children:t})]})}export{u as a,i as c,s as i,p as n,f as o,o as r,l as s,d as t};