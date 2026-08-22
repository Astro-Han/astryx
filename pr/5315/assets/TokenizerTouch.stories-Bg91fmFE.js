import{i as e,s as t}from"./preload-helper-CT_b8DTk.js";import{t as n}from"./react-B7Te67-h.js";import{t as r}from"./jsx-runtime-DqZldVDK.js";import{o as i}from"./useTheme-CGU0S16R.js";import{t as a}from"./hooks-BdghygUQ.js";import{i as o,n as s,t as c}from"./Tokenizer-YijRIgg_.js";import{Ai as l,ji as u}from"./iframe-Cl08vskn.js";var d,f,p,m,h,g,_,v,y,b,x,S,C,w;e((()=>{d=t(n()),c(),a(),l(),f=r(),p=[{id:`react`,label:`React`},{id:`typescript`,label:`TypeScript`},{id:`stylex`,label:`StyleX`},{id:`node`,label:`Node`},{id:`graphql`,label:`GraphQL`},{id:`rust`,label:`Rust`},{id:`go`,label:`Go`},{id:`python`,label:`Python`},{id:`swift`,label:`Swift`},{id:`kotlin`,label:`Kotlin`},{id:`figma`,label:`Figma`},{id:`docker`,label:`Docker`}],m={search:e=>p.filter(t=>t.label.toLowerCase().includes(e.toLowerCase())),bootstrap:()=>p},h={title:`Core/Tokenizer/Touch surface`,component:s,tags:[`autodocs`],parameters:{docs:{description:{component:"`Tokenizer` fits the pointer it is used with. With a mouse it is the field documented under Core/Tokenizer: chips that wrap around an inline text input, with suggestions in a popover. Where the primary pointer is a finger (`pointer: coarse`) the same component renders a surface built for one — chips on a single sideways-scrolling line so the form never reflows, and an Add button that opens a pinned-tall sheet whose search field sits above the keyboard.\n\nSame props, same values, no new import: two surfaces of one component.\n\n**Reviewing on a desktop browser:** the first story shows you the pointer surface, because that is the right answer for a mouse. Every other story renders `TokenizerTouchSurface`, which is the touch half with the pointer test skipped."}}},decorators:[e=>(0,f.jsx)(`div`,{className:`xqujd4m x193iq5w x78zum5 xdt5ytf xou54vl`,children:(0,f.jsx)(e,{})})]},g={parameters:{docs:{description:{story:`On this desktop browser you are seeing the pointer surface. Open the same story on a phone, or in a device-emulated tab that reports a coarse pointer, and the same markup becomes a scrolling chip row with an Add button. Nothing at the call site changes.`}}},render:()=>{let[e,t]=(0,d.useState)([p[0],p[1]]),n=i(`(pointer: coarse)`);return(0,f.jsxs)(f.Fragment,{children:[(0,f.jsx)(u,{status:n?`success`:`info`,title:n?`Coarse pointer: the touch surface`:`Fine pointer: the pointer surface`}),(0,f.jsx)(s,{label:`Skills`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,width:`100%`})]})}},_={name:`Touch: default`,parameters:{docs:{description:{story:`Three chips and the Add button. Tap Add to open the suggestion sheet; tapping a row adds that token and leaves the sheet up for the next one.`}}},render:()=>{let[e,t]=(0,d.useState)([p[0],p[1],p[2]]);return(0,f.jsx)(o,{label:`Skills`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,width:`100%`})}},v={name:`Touch: more tokens than fit`,parameters:{docs:{description:{story:`The chips scroll sideways within the field. The field stays exactly one line tall however many there are, so adding and removing never reflows the form below it, and Add stays put at the trailing edge rather than scrolling away with the chips.`}}},render:()=>{let[e,t]=(0,d.useState)(p.slice(0,8));return(0,f.jsx)(o,{label:`Skills`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,hasClear:!0,width:`100%`})}},y={name:`Touch: nothing selected`,parameters:{docs:{description:{story:`With no tokens the placeholder holds the line. It doubles as the sheet's search placeholder, so write it as a search hint.`}}},render:()=>{let[e,t]=(0,d.useState)([]);return(0,f.jsx)(o,{label:`Skills`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,width:`100%`})}},b={name:`Touch: free-text tags`,parameters:{docs:{description:{story:"With `hasCreate`, typing something the source does not have puts a Create row at the end of the list. The keyboard’s return key commits it too."}}},render:()=>{let[e,t]=(0,d.useState)([]);return(0,f.jsx)(o,{label:`Tags`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search or add a tag`,hasCreate:!0,width:`100%`})}},x={name:`Touch: capped at maxEntries`,parameters:{docs:{description:{story:`Add is disabled once the cap is reached, and the token that reaches it closes the sheet: there is nothing left to offer.`}}},render:()=>{let[e,t]=(0,d.useState)([p[0]]);return(0,f.jsx)(o,{label:`Skills`,description:`Up to 3`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,maxEntries:3,width:`100%`})}},S={name:`Touch: validation status`,parameters:{docs:{description:{story:`Status, description, and required treatment come from the same Field wrapper the pointer surface uses, so they look and behave identically on both.`}}},render:()=>{let[e,t]=(0,d.useState)([]);return(0,f.jsx)(o,{label:`Skills`,searchSource:m,value:e,onChange:e=>t(e),placeholder:`Search skills`,isRequired:!0,status:{type:`error`,message:`Pick at least one skill`},width:`100%`})}},C={name:`Touch: disabled, with a reason`,parameters:{docs:{description:{story:"With `disabledMessage` the Add button stays focusable under `aria-disabled` so the reason is reachable by keyboard and by tap, while the sheet stays shut."}}},render:()=>(0,f.jsx)(o,{label:`Skills`,searchSource:m,value:[p[0],p[1]],onChange:()=>{},placeholder:`Search skills`,isDisabled:!0,disabledMessage:`Ask an admin to unlock this field`,width:`100%`})},g.parameters={...g.parameters,docs:{...g.parameters?.docs,source:{originalSource:`{
  parameters: {
    docs: {
      description: {
        story: 'On this desktop browser you are seeing the pointer surface. Open ' + 'the same story on a phone, or in a device-emulated tab that ' + 'reports a coarse pointer, and the same markup becomes a scrolling ' + 'chip row with an Add button. Nothing at the call site changes.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([skills[0], skills[1]]);
    // Report the surface actually on screen, rather than assuming a desktop.
    const isTouch = useMediaQuery('(pointer: coarse)');
    return <>
        <Banner status={isTouch ? 'success' : 'info'} title={isTouch ? 'Coarse pointer: the touch surface' : 'Fine pointer: the pointer surface'} />
        <Tokenizer label="Skills" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" width="100%" />
      </>;
  }
}`,...g.parameters?.docs?.source}}},_.parameters={..._.parameters,docs:{..._.parameters?.docs,source:{originalSource:`{
  name: 'Touch: default',
  parameters: {
    docs: {
      description: {
        story: 'Three chips and the Add button. Tap Add to open the suggestion ' + 'sheet; tapping a row adds that token and leaves the sheet up for ' + 'the next one.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([skills[0], skills[1], skills[2]]);
    return <TokenizerTouchSurface label="Skills" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" width="100%" />;
  }
}`,..._.parameters?.docs?.source}}},v.parameters={...v.parameters,docs:{...v.parameters?.docs,source:{originalSource:`{
  name: 'Touch: more tokens than fit',
  parameters: {
    docs: {
      description: {
        story: 'The chips scroll sideways within the field. The field stays ' + 'exactly one line tall however many there are, so adding and ' + 'removing never reflows the form below it, and Add stays put at ' + 'the trailing edge rather than scrolling away with the chips.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>(skills.slice(0, 8));
    return <TokenizerTouchSurface label="Skills" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" hasClear width="100%" />;
  }
}`,...v.parameters?.docs?.source}}},y.parameters={...y.parameters,docs:{...y.parameters?.docs,source:{originalSource:`{
  name: 'Touch: nothing selected',
  parameters: {
    docs: {
      description: {
        story: 'With no tokens the placeholder holds the line. It doubles as the ' + "sheet's search placeholder, so write it as a search hint."
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([]);
    return <TokenizerTouchSurface label="Skills" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" width="100%" />;
  }
}`,...y.parameters?.docs?.source}}},b.parameters={...b.parameters,docs:{...b.parameters?.docs,source:{originalSource:`{
  name: 'Touch: free-text tags',
  parameters: {
    docs: {
      description: {
        story: 'With \`hasCreate\`, typing something the source does not have puts ' + 'a Create row at the end of the list. The keyboard\\u2019s return ' + 'key commits it too.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([]);
    return <TokenizerTouchSurface label="Tags" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search or add a tag" hasCreate width="100%" />;
  }
}`,...b.parameters?.docs?.source}}},x.parameters={...x.parameters,docs:{...x.parameters?.docs,source:{originalSource:`{
  name: 'Touch: capped at maxEntries',
  parameters: {
    docs: {
      description: {
        story: 'Add is disabled once the cap is reached, and the token that ' + 'reaches it closes the sheet: there is nothing left to offer.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([skills[0]]);
    return <TokenizerTouchSurface label="Skills" description="Up to 3" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" maxEntries={3} width="100%" />;
  }
}`,...x.parameters?.docs?.source}}},S.parameters={...S.parameters,docs:{...S.parameters?.docs,source:{originalSource:`{
  name: 'Touch: validation status',
  parameters: {
    docs: {
      description: {
        story: 'Status, description, and required treatment come from the same ' + 'Field wrapper the pointer surface uses, so they look and behave ' + 'identically on both.'
      }
    }
  },
  render: () => {
    const [value, setValue] = useState<SearchableItem[]>([]);
    return <TokenizerTouchSurface label="Skills" searchSource={skillSource} value={value} onChange={items => setValue(items)} placeholder="Search skills" isRequired status={{
      type: 'error',
      message: 'Pick at least one skill'
    }} width="100%" />;
  }
}`,...S.parameters?.docs?.source}}},C.parameters={...C.parameters,docs:{...C.parameters?.docs,source:{originalSource:`{
  name: 'Touch: disabled, with a reason',
  parameters: {
    docs: {
      description: {
        story: 'With \`disabledMessage\` the Add button stays focusable under ' + '\`aria-disabled\` so the reason is reachable by keyboard and by ' + 'tap, while the sheet stays shut.'
      }
    }
  },
  render: () => <TokenizerTouchSurface label="Skills" searchSource={skillSource} value={[skills[0], skills[1]]} onChange={() => {}} placeholder="Search skills" isDisabled disabledMessage="Ask an admin to unlock this field" width="100%" />
}`,...C.parameters?.docs?.source}}},w=[`Default`,`TouchDefault`,`TouchManyTokens`,`TouchEmpty`,`TouchCreatable`,`TouchBounded`,`TouchStatus`,`TouchDisabled`]}))();export{g as Default,x as TouchBounded,b as TouchCreatable,_ as TouchDefault,C as TouchDisabled,y as TouchEmpty,v as TouchManyTokens,S as TouchStatus,w as __namedExportsOrder,h as default};