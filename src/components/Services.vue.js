/// <reference types="C:/Users/nilop/projeto_web_vue/site_autofinance/node_modules/@vue/language-core/types/template-helpers.d.ts" />
/// <reference types="C:/Users/nilop/projeto_web_vue/site_autofinance/node_modules/@vue/language-core/types/props-fallback.d.ts" />
import { Wallet, ShieldCheck, Zap } from 'lucide-vue-next';
const services = [
    {
        title: 'Financiamento Tech',
        desc: 'Taxas exclusivas e aprovação via IA em minutos.',
        icon: Wallet
    },
    {
        title: 'Consultoria Premium',
        desc: 'Personal Shopper para encontrar o seu setup ideal.',
        icon: Zap
    },
    {
        title: 'Garantia Blindada',
        desc: 'Procedência 100% verificada e garantia estendida.',
        icon: ShieldCheck
    }
];
const __VLS_ctx = {
    ...{},
    ...{},
};
let __VLS_components;
let __VLS_intrinsics;
let __VLS_directives;
__VLS_asFunctionalElement1(__VLS_intrinsics.section, __VLS_intrinsics.section)({
    ...{ class: "bg-zinc-100 py-24 border-y-4 border-black" },
});
/** @type {__VLS_StyleScopedClasses['bg-zinc-100']} */ ;
/** @type {__VLS_StyleScopedClasses['py-24']} */ ;
/** @type {__VLS_StyleScopedClasses['border-y-4']} */ ;
/** @type {__VLS_StyleScopedClasses['border-black']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "max-w-7xl mx-auto px-4" },
});
/** @type {__VLS_StyleScopedClasses['max-w-7xl']} */ ;
/** @type {__VLS_StyleScopedClasses['mx-auto']} */ ;
/** @type {__VLS_StyleScopedClasses['px-4']} */ ;
__VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
    ...{ class: "grid grid-cols-1 md:grid-cols-3 gap-8" },
});
/** @type {__VLS_StyleScopedClasses['grid']} */ ;
/** @type {__VLS_StyleScopedClasses['grid-cols-1']} */ ;
/** @type {__VLS_StyleScopedClasses['md:grid-cols-3']} */ ;
/** @type {__VLS_StyleScopedClasses['gap-8']} */ ;
for (const [service] of __VLS_vFor((__VLS_ctx.services))) {
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        key: (service.title),
        ...{ class: "neo-brutal bg-white p-10 space-y-6 hover:-translate-y-3 hover:shadow-brutal-red hover:border-brand-red transition-all duration-300 group" },
    });
    /** @type {__VLS_StyleScopedClasses['neo-brutal']} */ ;
    /** @type {__VLS_StyleScopedClasses['bg-white']} */ ;
    /** @type {__VLS_StyleScopedClasses['p-10']} */ ;
    /** @type {__VLS_StyleScopedClasses['space-y-6']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:-translate-y-3']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:shadow-brutal-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    /** @type {__VLS_StyleScopedClasses['group']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.div, __VLS_intrinsics.div)({
        ...{ class: "bg-brand-red w-20 h-20 flex items-center justify-center border-4 border-black shadow-[6px_6px_0px_0px_rgba(0,0,0,1)] group-hover:bg-black transition-colors duration-300" },
    });
    /** @type {__VLS_StyleScopedClasses['bg-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['w-20']} */ ;
    /** @type {__VLS_StyleScopedClasses['h-20']} */ ;
    /** @type {__VLS_StyleScopedClasses['flex']} */ ;
    /** @type {__VLS_StyleScopedClasses['items-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['justify-center']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-4']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['shadow-[6px_6px_0px_0px_rgba(0,0,0,1)]']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:bg-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
    /** @type {__VLS_StyleScopedClasses['duration-300']} */ ;
    const __VLS_0 = (service.icon);
    // @ts-ignore
    const __VLS_1 = __VLS_asFunctionalComponent1(__VLS_0, new __VLS_0({
        size: (40),
        ...{ class: "text-white" },
    }));
    const __VLS_2 = __VLS_1({
        size: (40),
        ...{ class: "text-white" },
    }, ...__VLS_functionalComponentArgsRest(__VLS_1));
    /** @type {__VLS_StyleScopedClasses['text-white']} */ ;
    __VLS_asFunctionalElement1(__VLS_intrinsics.h3, __VLS_intrinsics.h3)({
        ...{ class: "heading-tech text-3xl text-black group-hover:text-brand-red transition-colors" },
    });
    /** @type {__VLS_StyleScopedClasses['heading-tech']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-3xl']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['group-hover:text-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-colors']} */ ;
    (service.title);
    __VLS_asFunctionalElement1(__VLS_intrinsics.p, __VLS_intrinsics.p)({
        ...{ class: "text-zinc-600 leading-relaxed font-medium" },
    });
    /** @type {__VLS_StyleScopedClasses['text-zinc-600']} */ ;
    /** @type {__VLS_StyleScopedClasses['leading-relaxed']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-medium']} */ ;
    (service.desc);
    __VLS_asFunctionalElement1(__VLS_intrinsics.a, __VLS_intrinsics.a)({
        href: "#",
        ...{ class: "inline-block text-brand-red font-black uppercase tracking-tighter border-b-2 border-transparent hover:border-brand-red transition-all" },
    });
    /** @type {__VLS_StyleScopedClasses['inline-block']} */ ;
    /** @type {__VLS_StyleScopedClasses['text-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['font-black']} */ ;
    /** @type {__VLS_StyleScopedClasses['uppercase']} */ ;
    /** @type {__VLS_StyleScopedClasses['tracking-tighter']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-b-2']} */ ;
    /** @type {__VLS_StyleScopedClasses['border-transparent']} */ ;
    /** @type {__VLS_StyleScopedClasses['hover:border-brand-red']} */ ;
    /** @type {__VLS_StyleScopedClasses['transition-all']} */ ;
    // @ts-ignore
    [services,];
}
// @ts-ignore
[];
const __VLS_export = (await import('vue')).defineComponent({});
export default {};
//# sourceMappingURL=Services.vue.js.map