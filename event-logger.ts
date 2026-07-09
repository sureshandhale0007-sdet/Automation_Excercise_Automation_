import type { Page } from '@playwright/test';
import { logger } from '../utils/logger';

interface DomEvent {
    type: 'click' | 'input' | 'change' | 'submit' | 'keydown' | 'keyup' | 'focus' | 'blur' | 'mouseenter' | 'mouseleave' | 'scroll' | 'resize' ;   
    tag: string;
    id?: string;
    name?: string;
    text?: string;
    target: string;
    value?: string;
    timestamp: number;
    scrolly?: number;
}

const ICON : Record <DomEvent['type'], string> = {
    click: '🖱️',
    input: '⌨️',
    change: '🔄',
    submit: '📤',
    keydown: '⌨️',
    keyup: '⌨️',
    focus: '👁️',
    blur: '👁️',
    mouseenter: 'mouseenter',
    mouseleave: 'mouseleave',
    scroll: '🖱️',
    resize: '📐',
    
};

function target(e: DomEvent): string {
    let t=e.tag;
    if (e.id) t += `#${e.id}`;
    if (e.name) t += `[name="${e.name}"]`;
    return t;
}

function format (e: DomEvent): string {
    switch (e.type) {
        case 'click':
            return `${ICON.click} CLICK => target: ${target(e)} ${e.text ?' "${e.text}"' :''}`;
        case 'input':   
            return `${ICON.input} INPUT => target: ${target(e)} ${e.value ?' "${e.value}"' :''}`;
        case 'change':
            return `${ICON.change} CHANGE => target: ${target(e)} ${e.value ?' "${e.value}"' :''}`;    
        case 'submit':
            return `${ICON.submit} SUBMIT=> target: ${target(e)}`;
        case 'keydown':
            return `${ICON.keydown} KEYDOWN => target: ${target(e)} ${e.value ?' "${e.value}"' :''}`; 
        case 'keyup':
            return `${ICON.keyup} KEYUP => target: ${target(e)} ${e.value ?' "${e.value}"' :''}`; 
        case 'focus':
            return `${ICON.focus} FOCUS => target: ${target(e)}`; 
        case 'blur':
            return `${ICON.blur} BLUR => target: ${target(e)}`;  
        case 'mouseenter' :     
            return  `${ICON.mouseenter} MOUSEENTER => target: ${target(e)}`; 
        case 'mouseleave' :
            return  `${ICON.mouseleave} MOU=> target: ${target(e)}`; 
        case 'scroll' :
            return  `${ICON.scroll} => target: ${e.scrolly}`;
        case 'resize' :
            return  `${ICON.resize} RESIZE => target: ${target(e)}`; 
    }
}

export async function attachEventLogger(page:Page): Promise<void> {
    if(process.env.EVENT_LOG === 'off') return;

									   
    await page.exposeFunction('logEvent',(e:DomEvent)=>logger.info (format(e)));

						
    page.on('framenavigated',(frame) => {
        if (frame == page.mainFrame()) {
            logger.info(`Navigated to: ${frame.url()}`);        
        } 
    });
    page.on('dialog', (d) => {
        logger.info(`Dialog opened: ${d.type()} - ${d.message()}` );
    });
    page.on('requestfailed',(req)=>{
        const reason = req.failure()?.errorText??'';
        if(!/aborted|ERR_BLOCKED/i.test(reason)) {
            logger.error(`Request failed: ${req.url()} - ${reason}`);
        }
    });
    page.on('pageerror',(err)=>{
        logger.error(`Page error: ${err.message}`);
    });

																			   
																	 
    await page.addInitScript(() => {
    const log = (detail: Record<string, unknown>) => {
        const sink = (window as unknown as { logEvent?: (d: unknown) => void }).logEvent;
        if (sink) sink(detail);
    };

    const describe = (node: EventTarget | null) => {
        const el = node as HTMLElement | null;
        if (!el || !el.tagName) return { tag: 'unknown' };
        const input = el as HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement;
        return {
            tag: el.tagName.toLowerCase(),
            id: el.id || undefined,
            name: input.name || undefined,
            text: (el.innerText || el.getAttribute('aria-label') || '').trim().slice(0, 40) || undefined,
            value: typeof input.value === 'string' ? input.value.slice(0, 60) : undefined
        };
    };

    document.addEventListener('click', (e) => log({ type: 'click', ...describe(e.target), timestamp: Date.now() }), true);
    document.addEventListener('input', (e) => log({ type: 'input', ...describe(e.target), value: (e.target as HTMLInputElement).value, timestamp: Date.now() }), true);
    document.addEventListener('change', (e) => log({ type: 'change', ...describe(e.target), value: (e.target as HTMLInputElement).value, timestamp: Date.now() }), true);
    document.addEventListener('submit', (e) => log({ type: 'submit', ...describe(e.target), timestamp: Date.now() }), true);

    document.addEventListener('keydown', (e) => log({ type: 'keydown', ...describe(e.target), value: (e as KeyboardEvent).key, timestamp: Date.now() }), true);
    document.addEventListener('keyup', (e) => log({ type: 'keyup', ...describe(e.target), value: (e as KeyboardEvent).key, timestamp: Date.now() }), true);
    document.addEventListener('focus', (e) => log({ type: 'focus', ...describe(e.target), timestamp: Date.now() }), true);
    document.addEventListener('blur', (e) => log({ type: 'blur', ...describe(e.target), timestamp: Date.now() }), true);
    document.addEventListener('mouseenter', (e) => log({ type: 'mouseenter', ...describe(e.target), timestamp: Date.now() }), true);
    document.addEventListener('mouseleave', (e) => log({ type: 'mouseleave', ...describe(e.target), timestamp: Date.now() }), true);
    window.addEventListener('resize', () => log({ type: 'resize', tag: 'window', timestamp: Date.now() }), true);
    let scrollTimer: ReturnType<typeof setTimeout>;
    document.addEventListener(
        'scroll',
        () => {
            clearTimeout(scrollTimer);
            scrollTimer = setTimeout(() =>
                log({ type: 'scroll', tag: 'window', scrolly: Math.round(window.scrollY), timestamp: Date.now() }), 150);
        },
        true
    );
    });
}